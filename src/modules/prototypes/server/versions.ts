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
// writer from `tooling/manifest/versions.ts` (see `operations`). Refusals
// answer with a status and a sentence; the deployed site has no handler.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import type { ModuleServerHandler } from '../../../../tooling/modules/contract.ts'
import {
  fileAccess,
  FileServiceError,
} from '../../../../tooling/files/source.ts'
import { identityFileTypes } from '../../../../tooling/identity/file-types.ts'
import { PROTOTYPES_FOLDER } from '../../../../tooling/manifest/build.ts'
import {
  formatVersionsFile,
  parseVersionsFile,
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
        !existsSync(listing)
      )
        throw fail(400, 'This view has no versions.')
      if (!operation) {
        const made = viewVersions(options).create(path.dirname(file))
        return {
          versions: JSON.parse(
            readFileSync(listing, 'utf8'),
          ) as Partial<VersionsFile>,
          created: { id: made.id, name: made.name },
        }
      }
      const { value, problems } = parseVersionsFile(
        readFileSync(listing, 'utf8'),
      )
      if (problems.length)
        throw new FileServiceError(
          409,
          'invalid',
          `${access.display(listing)} can’t be read: ${problems.join(' ')}`,
        )
      // Read and written in one synchronous step, so two requests can't
      // interleave on the dev server.
      const text = formatVersionsFile(operation(value, request, version))
      writeFileSync(listing, text)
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
