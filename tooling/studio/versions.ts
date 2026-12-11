// `yarn studio versions <view> [next|make]`: a versioned view's versions
// with their statuses and directions and the Next direction, and, with
// `next`, the next version made from the picked one (else the newest).
// `make` turns a plain view into a versioned one, as Make versioned in the
// file tree does, through the same service (`tooling/files/tree.ts`'s
// `version`). Changing anything previews first and needs --yes, and
// whoever may change the prototype. The dev server's New version makes a
// version through the same function (`tooling/files/view-versions.ts`).
import { existsSync, readFileSync, realpathSync } from 'node:fs'
import path from 'node:path'
import { identityHint } from '../contributors/identity.ts'
import { fileAccess, FileServiceError, ordinaryFile } from '../files/source.ts'
import {
  referenceAdapters,
  viewVersions,
  type VersionFile,
} from '../files/view-versions.ts'
import { versionableView } from '../files/versions.ts'
import { identityFileTypes } from '../identity/file-types.ts'
import {
  nextVersionNumber,
  openedVersion,
  versionFileName,
  versionName,
  VERSIONS_FILE,
  type VersionStatus,
} from '../manifest/versions.ts'
import { loadRegistry } from '../modules/registry.ts'
import { NOTHING_CHANGED, Refusal, say, type Flags } from './output.ts'
import { session } from './permissions.ts'
import { realFolder } from './status.ts'

const USAGE =
  'Usage: yarn studio versions src/prototypes/<contributor>/<prototype>/<view> [next|make] [--yes] [--json]'

const PROTOTYPE_PATH =
  /^src\/prototypes\/([a-z0-9][a-z0-9-]*)\/([^/]+)\/(?:[^/]+\/)*[^/]+$/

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
  if (ordinaryFile(path.join(root, relative)))
    relative = path.posix.dirname(relative)
  const match = PROTOTYPE_PATH.exec(relative)
  const absolute = match && realFolder(root, relative)
  const prototype =
    match && path.join(root, 'src/prototypes', match[1]!, match[2]!)
  if (
    !match ||
    !absolute ||
    !prototype ||
    !realFolder(root, path.relative(root, prototype)) ||
    !ordinaryFile(path.join(prototype, 'meta.json')) ||
    !ordinaryFile(path.join(absolute, VERSIONS_FILE))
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

/** The plain view file a path names, for `make`. */
function plainView(root: string, target: string) {
  const relative = path
    .relative(root, path.resolve(root, target))
    .split(path.sep)
    .join('/')
  const match = PROTOTYPE_PATH.exec(relative)
  const prototype =
    match && path.join(root, 'src/prototypes', match[1]!, match[2]!)
  if (
    !match ||
    !prototype ||
    !realFolder(root, path.relative(root, prototype)) ||
    !realFolder(root, path.posix.dirname(relative)) ||
    !ordinaryFile(path.join(prototype, 'meta.json')) ||
    !ordinaryFile(path.join(root, relative))
  )
    throw new Refusal(
      `Give a view's file to make it versioned, without symbolic links. ${USAGE}`,
    )
  return {
    relative,
    file: path.join(root, relative),
    contributor: match[1]!,
    prototype,
  }
}

export async function versions(root: string, args: string[], flags: Flags) {
  const [target, action, ...rest] = args
  if (
    !target ||
    rest.length ||
    (action !== undefined && action !== 'next' && action !== 'make')
  )
    throw new Refusal(USAGE)
  if (action === 'make') return makeVersioned(root, target, flags)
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

/**
 * `make`: the plain view becomes `<view>/v01.vue` beside a `versions.json`,
 * keeping its permanent ID, through the file tree's own conversion, which
 * repairs the links to it and in it.
 */
async function makeVersioned(root: string, target: string, flags: Flags) {
  const { relative, file, contributor, prototype } = plainView(root, target)
  const meta = JSON.parse(
    readFileSync(path.join(prototype, 'meta.json'), 'utf8'),
  ) as Record<string, unknown>
  const { modules } = await loadRegistry(root)
  const { key, identity } = session(root, flags)
  const options = {
    root,
    fileTypes: await identityFileTypes(modules),
    // Loaded only to convert: they bring the Vue compiler.
    references: flags.yes ? await referenceAdapters(modules) : [],
    identify: () => ({
      key,
      email: identity.email,
      hint: identity.email ? identityHint(identity) : undefined,
    }),
  }
  const access = fileAccess(options)
  const name = path.basename(file, path.extname(file))
  const folder = path.posix.join(path.posix.dirname(relative), name)
  const first = `${folder}/${versionFileName(1)}`
  try {
    const refusal = access.refusalFor(contributor, meta)
    if (refusal) throw new Refusal(refusal.message)
    const id = versionableView(
      prototype,
      realpathSync(file),
      access.typeOf(file),
    )
    if (existsSync(path.join(root, folder)))
      throw new Refusal(
        `Something named “${name}” already exists beside ${relative}, so it can’t become ${first}.`,
      )
    if (!flags.yes) {
      if (flags.json) {
        say(
          JSON.stringify(
            { path: relative, id, folder, version: first },
            null,
            2,
          ),
        )
        return
      }
      say(
        `Make ${name} versioned: ${relative} becomes ${first} beside ${folder}/${VERSIONS_FILE}, keeping its permanent ID ${id}, so its address, comments and named states stay. Links to it and in it are repaired.`,
      )
      say(NOTHING_CHANGED)
      return
    }
    const { createFileTree } = await import('../files/tree.ts')
    const made = await createFileTree(options).version({
      prototype: meta.studioId,
      path: path.posix.relative(
        path.relative(root, prototype).split(path.sep).join('/'),
        relative,
      ),
    })
    const address = `/prototypes/${meta.studioId}/artifacts/${id}`
    if (flags.json) {
      say(
        JSON.stringify(
          { folder, id, version: first, relinked: made.relinked, address },
          null,
          2,
        ),
      )
      return
    }
    say(
      `Made ${name} versioned: ${first} (${id}) beside ${folder}/${VERSIONS_FILE}${made.relinked ? `, with ${made.relinked} ${made.relinked === 1 ? 'link' : 'links'} repaired` : ''}.`,
    )
    say(
      `Its address stays ${address}. Make the next version with yarn studio versions ${folder} next.`,
    )
  } catch (error) {
    if (error instanceof FileServiceError) throw new Refusal(error.message)
    throw error
  }
}
