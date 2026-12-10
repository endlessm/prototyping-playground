// A versioned view's versions as files, for the Prototypes module's
// dev-server handler and `yarn studio versions`, so both agree: reading the
// view folder, and making the next version. The next version copies the
// picked version (else the newest) to the next number with fresh permanent
// IDs, as Duplicate gives a copy, keeping its named states; the Next
// direction becomes the direction from the version it came from. Who may do
// it is the callers' check.
import {
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { newStudioId } from '../contributors/studio-ids.ts'
import { identityLock } from '../identity/assign.ts'
import { auditIdentities, identitiesInUse } from '../identity/audit.ts'
import { posix, PROTOTYPES_FOLDER } from '../manifest/build.ts'
import {
  addVersion,
  formatVersionsFile,
  nextVersionNumber,
  openedVersion,
  parseVersionsFile,
  resolveVersions,
  versionFileName,
  versionName,
  VERSIONS_FILE,
  versionNumber,
  type VersionsFile,
  type ViewVersion,
} from '../manifest/versions.ts'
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
    if (!ordinaryFile(listing)) throw refuse(400, 'This view has no versions.')
    const { value: file, problems } = parseVersionsFile(
      readFileSync(listing, 'utf8'),
    )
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
        writeFileSync(
          next.view.listing,
          formatVersionsFile(addVersion(next.view.file, id, next.from.id)),
        )
      } catch (error) {
        rmSync(next.file, { force: true })
        throw error
      }
      return { ...next, id }
    } finally {
      release()
    }
  }

  return { read, plan, create, display }
}

const readdirFiles = (folder: string) =>
  readdirSync(folder).filter((name) => ordinaryFile(path.join(folder, name)))
