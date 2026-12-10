// `yarn studio versions <view> [next]`: a versioned view's versions with
// their statuses and directions and the Next direction, and, with `next`,
// the next version made from the picked one (else the newest). Making one
// previews first and needs --yes, and whoever may change the prototype.
// The dev server's New version does the same through the same function
// (`tooling/files/view-versions.ts`).
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { identityHint } from '../contributors/identity.ts'
import { fileAccess, FileServiceError } from '../files/source.ts'
import {
  referenceAdapters,
  viewVersions,
  type VersionFile,
} from '../files/view-versions.ts'
import { identityFileTypes } from '../identity/file-types.ts'
import {
  nextVersionNumber,
  openedVersion,
  versionName,
  VERSIONS_FILE,
  type VersionStatus,
} from '../manifest/versions.ts'
import { loadRegistry } from '../modules/registry.ts'
import { NOTHING_CHANGED, Refusal, say, type Flags } from './output.ts'
import { session } from './permissions.ts'
import { realFolder } from './status.ts'

const USAGE =
  'Usage: yarn studio versions src/prototypes/<contributor>/<prototype>/<view> [next] [--yes] [--json]'

const LABELS: Record<VersionStatus, string> = {
  running: 'In the running',
  picked: 'Picked',
  rejected: 'Rejected',
}
const WIDTH = Math.max(...Object.values(LABELS).map(({ length }) => length))

/** Text over several lines, its later lines indented under the first. */
const indented = (text: string, indent: number) =>
  text.split(/\r?\n/).join(`\n${' '.repeat(indent)}`)

/** The view folder a path names: the folder, or a file inside it. */
function viewFolder(root: string, target: string) {
  let relative = path
    .relative(root, path.resolve(root, target.replace(/[\\/]+$/, '')))
    .split(path.sep)
    .join('/')
  const base = path.posix.basename(relative)
  if (base === VERSIONS_FILE || path.posix.extname(base))
    relative = path.posix.dirname(relative)
  const match =
    /^src\/prototypes\/([a-z0-9][a-z0-9-]*)\/([^/]+)\/(?:[^/]+\/)*[^/]+$/.exec(
      relative,
    )
  const absolute = match && realFolder(root, relative)
  const prototype =
    match && path.join(root, 'src/prototypes', match[1]!, match[2]!)
  if (
    !match ||
    !absolute ||
    !prototype ||
    !realFolder(root, path.relative(root, prototype)) ||
    !readable(path.join(prototype, 'meta.json')) ||
    !readable(path.join(absolute, VERSIONS_FILE))
  )
    throw new Refusal(
      `Give a versioned view's folder (it holds ${VERSIONS_FILE}) or one of its versions, without symbolic links. ${USAGE}`,
    )
  return {
    relative,
    folder: path.join(root, relative),
    contributor: match[1]!,
    prototype,
  }
}

function readable(file: string) {
  try {
    readFileSync(file)
    return true
  } catch {
    return false
  }
}

export async function versions(root: string, args: string[], flags: Flags) {
  const [target, action, ...rest] = args
  if (!target || rest.length || (action !== undefined && action !== 'next'))
    throw new Refusal(USAGE)
  const { relative, folder, contributor, prototype } = viewFolder(root, target)
  const meta = JSON.parse(
    readFileSync(path.join(prototype, 'meta.json'), 'utf8'),
  ) as Record<string, unknown>
  const { modules } = await loadRegistry(root)
  const { key, identity } = session(root, flags)
  const options = {
    root,
    fileTypes: await identityFileTypes(modules),
    // Loaded only to make a version: they bring the Vue compiler.
    references: action && flags.yes ? await referenceAdapters(modules) : [],
    identify: () => ({
      key,
      email: identity.email,
      hint: identity.email ? identityHint(identity) : undefined,
    }),
  }
  const service = viewVersions(options)
  const name = path.basename(folder)
  const address = (id: string) => `/prototypes/${meta.studioId}/artifacts/${id}`
  const describe = ({ id, name, status }: VersionFile) => ({ id, name, status })

  try {
    if (action === undefined) {
      const view = service.read(folder)
      const opens = openedVersion(view.versions)
      const nextName = versionName(nextVersionNumber(view.versions))
      if (flags.json) {
        say(
          JSON.stringify(
            {
              view: name,
              folder: relative,
              prototype: meta.studioId ?? null,
              opens: opens ?? null,
              versions: view.versions.map(({ file, ...version }) => ({
                ...version,
                path: service.display(file),
              })),
              next: { name: nextName, direction: view.file.next ?? null },
            },
            null,
            2,
          ),
        )
        return
      }
      const count = view.versions.length
      say(
        `${name} has ${count} ${count === 1 ? 'version' : 'versions'} in ${relative}, oldest first:`,
      )
      for (const version of view.versions) {
        say(
          `  ${version.name}  ${LABELS[version.status].padEnd(WIDTH)}  ${version.id}${version.id === opens ? '  (its address opens this one)' : ''}`,
        )
        if (version.direction)
          say(`       Direction: ${indented(version.direction, 18)}`)
      }
      const next = view.file.next
      say(
        `Next (${nextName}): ${next ? indented(next, 2) : 'no direction yet.'}`,
      )
      return
    }

    const refusal = fileAccess(options).refusalFor(contributor, meta)
    if (refusal) throw new Refusal(refusal.message)

    if (!flags.yes) {
      const plan = service.plan(folder)
      if (flags.json) {
        say(
          JSON.stringify(
            {
              folder: relative,
              name: plan.name,
              path: service.display(plan.file),
              from: describe(plan.from),
              direction: plan.direction ?? null,
            },
            null,
            2,
          ),
        )
        return
      }
      say(
        `Make ${plan.name} in ${relative}: a copy of ${plan.from.name} (${plan.from.status === 'picked' ? 'picked' : 'the newest'}) with new permanent IDs, keeping its named states.`,
      )
      if (plan.direction) {
        say(
          `The Next direction becomes the direction from ${plan.from.name}, and Next clears:`,
        )
        say(`  ${indented(plan.direction, 2)}`)
      } else say('No Next direction is written yet.')
      say(NOTHING_CHANGED)
      return
    }

    const made = service.create(folder)
    if (flags.json) {
      say(
        JSON.stringify(
          {
            folder: relative,
            id: made.id,
            name: made.name,
            path: service.display(made.file),
            from: describe(made.from),
            direction: made.direction ?? null,
            address: address(made.id),
          },
          null,
          2,
        ),
      )
      return
    }
    say(
      `Made ${made.name} (${made.id}) in ${service.display(made.file)}, a copy of ${made.from.name}.`,
    )
    if (made.direction)
      say(`Direction from ${made.from.name}: ${indented(made.direction, 2)}`)
    say(`Open it at ${address(made.id)}. A running studio updates by itself.`)
  } catch (error) {
    if (error instanceof FileServiceError) throw new Refusal(error.message)
    throw error
  }
}
