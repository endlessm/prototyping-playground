// A versioned view's `versions.json` on the local dev server, at
// `<base>_studio/modules/prototypes/versions`, for whoever may change the
// prototype:
//
//   POST { action: "status", prototype, version, status }
//        sets the version's status: "running", "picked" (the view's
//        previous pick goes back to the running) or "rejected"
//        → { versions: <the file as written> }
//   POST { action: "direction", prototype, version, text }
//        sets what the version after it should change; empty text removes it
//   POST { action: "next", prototype, version, text }
//        sets the Next direction, for the version not made yet
//   POST { action: "new-version", prototype, version }
//        makes the next version from the picked one (else the newest), as
//        `yarn studio versions <view> next` does
//        → { versions, created: { id, name } }
//
// `version` is a version's permanent ID; it also names the view, so actions
// about the whole view take any of its versions. Each action is a pure
// writer from `tooling/manifest/versions.ts` (see `operations`), applied by
// `viewVersions(options).change` inside the studio's versions lock, so a
// command making a version at the same time never undoes it, and keeping
// the file's other fields and lines. A `versions.json` that is a link, or
// isn't an ordinary file inside the prototype, is refused. Refusals answer
// with a status and a sentence; the deployed site has no handler.
import { readFileSync } from 'node:fs'
import path from 'node:path'
import type { ModuleServerHandler } from '../../../../tooling/modules/contract.ts'
import {
  fileAccess,
  FileServiceError,
  ordinaryFile,
} from '../../../../tooling/files/source.ts'
import { identityFileTypes } from '../../../../tooling/identity/file-types.ts'
import { PROTOTYPES_FOLDER } from '../../../../tooling/manifest/build.ts'
import {
  setDirection,
  setNext,
  setStatus,
  VERSION_STATUSES,
  VERSIONS_FILE,
  versionNumber,
  type VersionsFile,
  type VersionStatus,
} from '../../../../tooling/manifest/versions.ts'
import { loadRegistry } from '../../../../tooling/modules/registry.ts'
import {
  referenceAdapters,
  viewVersions,
  type ViewVersionsOptions,
} from '../../../../tooling/files/view-versions.ts'

const fail = (status: number, message: string) =>
  new FileServiceError(status, 'invalid', message)

type Request = Record<string, unknown>

/** What an action changes, from the file as read and the version named. */
type Operation = (
  file: VersionsFile,
  request: Request,
  version: string,
) => VersionsFile

function statusOf(value: unknown): VersionStatus {
  if (!VERSION_STATUSES.includes(value as VersionStatus))
    throw fail(400, 'Choose running, picked or rejected.')
  return value as VersionStatus
}

function textOf(value: unknown): string {
  if (typeof value !== 'string') throw fail(400, 'Write the direction as text.')
  return value
}

const operations: Record<string, Operation> = {
  status: (file, request, version) =>
    setStatus(file, version, statusOf(request.status)),
  direction: (file, request, version) =>
    setDirection(file, version, textOf(request.text)),
  next: (file, request) => setNext(file, textOf(request.text)),
}

/** Makes a version rather than changing `versions.json` alone. */
const NEW_VERSION = 'new-version'

/** The versions handler's work, without the dev server around it. */
export function createVersionWrites(options: ViewVersionsOptions) {
  const access = fileAccess(options)
  return {
    apply(request: Request) {
      const action = String(request.action)
      const operation = Object.hasOwn(operations, action)
        ? operations[action]!
        : undefined
      if (!operation && action !== NEW_VERSION)
        throw fail(400, 'Unknown action.')
      const found = access.prototypeOf(String(request.prototype ?? ''))
      const refusal = access.refusalFor(found.contributor, found.meta)
      if (refusal)
        throw new FileServiceError(403, refusal.code, refusal.message)
      const version = String(request.version ?? '')
      const { file, type } = access.artifactOf(found.dir, version)
      const listing = path.join(path.dirname(file), VERSIONS_FILE)
      if (
        type.id !== 'view' ||
        versionNumber(path.basename(file)) === null ||
        !ordinaryFile(listing)
      )
        throw fail(400, 'This view has no versions.')
      const service = viewVersions(options)
      if (!operation) {
        const made = service.create(path.dirname(file))
        return {
          versions: JSON.parse(
            readFileSync(listing, 'utf8'),
          ) as Partial<VersionsFile>,
          created: { id: made.id, name: made.name },
        }
      }
      // Checked again, and read, inside the lock.
      const text = service.change(listing, found.dir, (value) =>
        operation(value, request, version),
      )
      return { versions: JSON.parse(text) as Partial<VersionsFile> }
    },
  }
}

export default (async ({ root, contributorsFolder, method, body }) => {
  if (method !== 'POST') throw fail(405, 'Use POST.')
  const configFile = process.env.STUDIO_CONFIG || undefined
  const registry = await loadRegistry(root, {
    modulesFolder: process.env.STUDIO_MODULES || undefined,
    configFile,
  })
  return createVersionWrites({
    root,
    prototypesFolder: process.env.STUDIO_PROTOTYPES || PROTOTYPES_FOLDER,
    contributorsFolder: path.relative(root, contributorsFolder),
    configFile,
    // Every file type, turned off or not, so a version is found by its ID.
    fileTypes: await identityFileTypes(registry.modules),
    references: await referenceAdapters(registry.modules),
  }).apply((body ?? {}) as Request)
}) satisfies ModuleServerHandler
