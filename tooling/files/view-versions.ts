// A versioned view's versions as files, for the Prototypes module's
// dev-server handler and `yarn studio versions`, so both agree: reading the
// view folder, and making the next version. The next version copies the
// picked version (else the newest) to the next number with fresh permanent
// IDs, as Duplicate gives a copy, keeping its named states; the Next
// direction becomes the direction from the version it came from. Who may do
// it is the callers' check.
//
// Every change to a `versions.json` (the handler's, a new version, a
// conversion, a deleted version) reads the file inside the studio's versions
// lock (`withVersionsLock`), so a dev server and a command never write one
// from a stale read, and edits only the fields it changes, keeping the rest
// of the file as it was (`editVersionsText`).
import {
  existsSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { newStudioId } from '../contributors/studio-ids.ts'
import { identityLock, versionsLock } from '../identity/assign.ts'
import { auditIdentities, identitiesInUse } from '../identity/audit.ts'
import { posix, PROTOTYPES_FOLDER } from '../manifest/build.ts'
import {
  addVersion,
  nextVersionNumber,
  openedVersion,
  parseVersionsFile,
  removeVersion,
  resolveVersions,
  versionFileName,
  versionName,
  VERSIONS_FILE,
  versionNumber,
  versionsFields,
  type VersionsFile,
  type ViewVersion,
} from '../manifest/versions.ts'
import { parseConfig } from '../settings/config-file.ts'
import type { InstalledModule } from '../modules/registry.ts'
import { withFreshIds, type ReferenceAdapter } from './references.ts'
import {
  FileServiceError,
  ordinaryFile,
  type FileServiceOptions,
} from './source.ts'

export interface ViewVersionsOptions extends FileServiceOptions {
  /** Kinds of source that rewrite a copy's IDs their own way. */
  references?: ReferenceAdapter[]
}

/** A version with its file. */
export interface VersionFile extends ViewVersion {
  file: string
}

/** A versioned view's folder as read. */
export interface VersionedView {
  folder: string
  listing: string
  /** `versions.json`'s text as read. */
  text: string
  file: VersionsFile
  /** Oldest first, as the studio orders them. */
  versions: VersionFile[]
}

/** The next version, before it is made. */
export interface NextVersionPlan {
  view: VersionedView
  from: VersionFile
  number: number
  name: string
  file: string
  /** What becomes the direction from `from`. */
  direction?: string
}

const refuse = (status: number, message: string) =>
  new FileServiceError(status, 'invalid', message)

const noVersions = () => refuse(400, 'This view has no versions.')

/**
 * Runs `change` holding the studio's versions lock. A caller that also
 * assigns identities takes the identity lock before calling this.
 */
export function withVersionsLock<T>(root: string, change: () => T): T {
  let release: () => void
  try {
    release = versionsLock(root)
  } catch (error) {
    throw new FileServiceError(
      409,
      'busy',
      `Another change to this view’s versions is being saved. Try again. (${(error as Error).message})`,
    )
  }
  try {
    return change()
  } finally {
    release()
  }
}

/** Whether `file` is really inside `folder`, links followed. */
function contains(folder: string, file: string) {
  try {
    return realpathSync(file).startsWith(realpathSync(folder) + path.sep)
  } catch {
    return false
  }
}

const FIELDS = ['order', 'status', 'direction', 'next'] as const

/**
 * `versions.json`'s text after a change from `before` to `after`: only the
 * fields that changed are rewritten, in the file's own indentation, and a
 * field emptied goes; other fields and lines stay as they were.
 */
export function editVersionsText(
  source: string,
  before: VersionsFile,
  after: VersionsFile,
  name: string,
) {
  const was = versionsFields(before)
  const now = versionsFields(after)
  let text = source
  for (const key of FIELDS)
    if (JSON.stringify(was[key]) !== JSON.stringify(now[key]))
      text = setField(text, key, now[key], name)
  return text
}

/** The JSON object's field `key` set to `value`, or removed when undefined. */
function setField(source: string, key: string, value: unknown, name: string) {
  const { tree } = parseConfig(source, name)
  const entries = [...tree.children!.entries()]
  const index = entries.findIndex(([other]) => other === key)
  const newline = source.includes('\r\n') ? '\r\n' : '\n'
  // The indentation before a field, or null when it shares its line.
  const indentAt = (at: number) => {
    const before = source.slice(source.lastIndexOf('\n', at - 1) + 1, at)
    return /^[ \t]*$/.test(before) ? before : null
  }
  const serialize = (indent: string | null) =>
    indent
      ? JSON.stringify(value, null, indent).replaceAll('\n', newline + indent)
      : JSON.stringify(value)

  if (value === undefined) {
    if (index === -1) return source
    if (entries.length === 1)
      return `${source.slice(0, tree.start)}{}${source.slice(tree.end)}`
    const target = entries[index]![1]
    const following = entries[index + 1]?.[1]
    const previous = entries[index - 1]?.[1]
    const start = following ? target.keyStart! : previous!.end
    const end = following ? following.keyStart! : target.end
    return source.slice(0, start) + source.slice(end)
  }
  if (index !== -1) {
    const node = entries[index]![1]
    return (
      source.slice(0, node.start) +
      serialize(indentAt(node.keyStart!)) +
      source.slice(node.end)
    )
  }
  const last = entries.at(-1)?.[1]
  if (!last) {
    const indent = '  '
    return `${source.slice(0, tree.start)}{${newline}${indent}${JSON.stringify(key)}: ${serialize(indent)}${newline}}${source.slice(tree.end)}`
  }
  const indent = indentAt(last.keyStart!)
  const field = `${JSON.stringify(key)}: ${serialize(indent)}`
  return `${source.slice(0, last.end)},${indent === null ? ' ' : newline + indent}${field}${source.slice(last.end)}`
}

/** Every module's reference adapters, turned off or not, as the dev server loads them. */
export async function referenceAdapters(modules: InstalledModule[]) {
  const lists = await Promise.all(
    modules.flatMap(({ spec, dir }) =>
      spec.references
        ? [
            import(pathToFileURL(path.join(dir, spec.references)).href).then(
              (module) => (module.references ?? []) as ReferenceAdapter[],
            ),
          ]
        : [],
    ),
  )
  return lists.flat()
}

export function viewVersions(options: ViewVersionsOptions) {
  const { root } = options
  const display = (file: string) => posix(path.relative(root, file))
  const typeOf = (file: string) => {
    const extension = path.extname(file).toLowerCase()
    return options.fileTypes.find((type) => type.extensions.includes(extension))
  }

  /**
   * The versioned view in `folder`: its `versions.json` and the versions
   * its files hold. Refuses a folder without one, and a file with problems,
   * naming it.
   */
  function read(folder: string): VersionedView {
    const listing = path.join(folder, VERSIONS_FILE)
    if (!ordinaryFile(listing)) throw noVersions()
    const text = readFileSync(listing, 'utf8')
    const { value: file, problems } = parseVersionsFile(text)
    const found: { id: string; number: number; file: string }[] = []
    for (const name of readdirFiles(folder)) {
      const number = versionNumber(name)
      const type = typeOf(name)
      if (number === null || !type) continue
      const versionFile = path.join(folder, name)
      try {
        const id = type.identity.read(readFileSync(versionFile, 'utf8'))
        if (id) found.push({ id, number, file: versionFile })
      } catch {
        // An unreadable identity: the studio's audit names it.
      }
    }
    const resolved = resolveVersions(file, found)
    const all = [...problems, ...resolved.problems]
    if (all.length)
      throw new FileServiceError(
        409,
        'invalid',
        `${display(listing)} can’t be read: ${all.join(' ')}`,
      )
    const fileOf = new Map(found.map((entry) => [entry.id, entry.file]))
    return {
      folder,
      listing,
      text,
      file,
      versions: resolved.versions.map((version) => ({
        ...version,
        file: fileOf.get(version.id)!,
      })),
    }
  }

  /** What making the next version would do. */
  function plan(folder: string): NextVersionPlan {
    const view = read(folder)
    const opened = openedVersion(view.versions)
    const from = view.versions.find(({ id }) => id === opened)
    if (!from) throw refuse(400, 'This view has no versions to copy yet.')
    const number = nextVersionNumber(view.versions)
    return {
      view,
      from,
      number,
      name: versionName(number),
      file: path.join(folder, versionFileName(number)),
      ...(view.file.next ? { direction: view.file.next } : {}),
    }
  }

  /**
   * Makes the next version: the copy is written whole, with its new IDs,
   * before `versions.json` lists it, so nothing ever sees two files with
   * one ID; if listing it fails, the copy goes.
   */
  function create(folder: string) {
    const release = identityLock(root)
    try {
      return withVersionsLock(root, () => make(folder))
    } finally {
      release()
    }
  }

  /** `create`'s work, holding both locks. */
  function make(folder: string) {
    const next = plan(folder)
    const type = typeOf(next.from.file)!
    const source = readFileSync(next.from.file, 'utf8')
    const used = identitiesInUse(
      auditIdentities(root, options.fileTypes, {
        prototypesFolder: options.prototypesFolder ?? PROTOTYPES_FOLDER,
        contributorsFolder: options.contributorsFolder ?? 'contributors',
      }),
    )
    const ids = new Map<string, string>()
    for (const old of [
      next.from.id,
      ...(type.identity.children?.read(source) ?? []).map(
        ({ studioId }) => studioId,
      ),
    ]) {
      if (!old || ids.has(old)) continue
      const fresh = newStudioId(used)
      used.add(fresh)
      ids.set(old, fresh)
    }
    const id = ids.get(next.from.id)!
    if (existsSync(next.file))
      throw new FileServiceError(
        409,
        'exists',
        `${display(next.file)} already exists.`,
      )
    writeFileSync(
      next.file,
      withFreshIds(
        source,
        posix(path.relative(folder, next.file)),
        ids,
        options.references ?? [],
      ),
      { flag: 'wx' },
    )
    try {
      const { view } = next
      writeFileSync(
        view.listing,
        editVersionsText(
          view.text,
          view.file,
          addVersion(
            view.file,
            id,
            next.from.id,
            view.versions.map((version) => version.id),
          ),
          display(view.listing),
        ),
      )
    } catch (error) {
      rmSync(next.file, { force: true })
      throw error
    }
    return { ...next, id }
  }

  /**
   * Changes the `versions.json` beside a version, inside the prototype
   * `within`, reading it inside the versions lock. Refuses a file that is a
   * link or isn't ordinary, or lies outside the prototype, and one with
   * problems, naming it. Returns the text written.
   */
  function change(
    listing: string,
    within: string,
    edit: (file: VersionsFile) => VersionsFile,
  ) {
    return withVersionsLock(root, () => {
      if (!ordinaryFile(listing) || !contains(within, listing))
        throw noVersions()
      const text = readFileSync(listing, 'utf8')
      const { value, problems } = parseVersionsFile(text)
      if (problems.length)
        throw new FileServiceError(
          409,
          'invalid',
          `${display(listing)} can’t be read: ${problems.join(' ')}`,
        )
      const after = editVersionsText(text, value, edit(value), display(listing))
      if (after !== text) writeFileSync(listing, after)
      return after
    })
  }

  /**
   * Before the file tree deletes `file`: when it is a version, what to
   * forget afterwards (`forget`), or null for any other file. Refuses a
   * view's only version: deleting the view means deleting its folder.
   */
  function deletion(file: string) {
    const folder = path.dirname(file)
    const listing = path.join(folder, VERSIONS_FILE)
    const type = typeOf(file)
    if (
      versionNumber(path.basename(file)) === null ||
      type?.id !== 'view' ||
      !ordinaryFile(file) ||
      !ordinaryFile(listing)
    )
      return null
    let id: string | null
    try {
      id = type.identity.read(readFileSync(file, 'utf8'))
    } catch {
      id = null
    }
    if (!id) return null
    const others = readdirFiles(folder).filter(
      (name) =>
        name !== path.basename(file) &&
        versionNumber(name) !== null &&
        typeOf(name)?.id === 'view',
    )
    if (!others.length)
      throw refuse(
        400,
        `${versionName(versionNumber(path.basename(file))!)} is this view’s only version. Delete the view’s folder to delete the view.`,
      )
    // A file the edit can't read is refused before anything is deleted.
    const text = readFileSync(listing, 'utf8')
    const { value } = parseVersionsFile(text)
    editVersionsText(text, value, removeVersion(value, id), display(listing))
    return { listing, id }
  }

  /** After a version is deleted: its ID leaves `versions.json`; the rest stays. */
  function forget({ listing, id }: { listing: string; id: string }) {
    withVersionsLock(root, () => {
      if (!ordinaryFile(listing)) return
      const text = readFileSync(listing, 'utf8')
      const { value } = parseVersionsFile(text)
      const after = editVersionsText(
        text,
        value,
        removeVersion(value, id),
        display(listing),
      )
      if (after !== text) writeFileSync(listing, after)
    })
  }

  return { read, plan, create, change, deletion, forget, display }
}

const readdirFiles = (folder: string) =>
  readdirSync(folder).filter((name) => ordinaryFile(path.join(folder, name)))
