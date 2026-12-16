// The manifest the studio reads: prototypes, their artifacts in their
// tree's order (the first opens with the prototype), the installed systems, and the contributors' names for bylines. Each prototype's artifact list is kept
// apart, so the main manifest stays small and a list loads when its
// prototype opens. Problems are reported as sentences naming the file.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { isResourceId } from '../identity/resource-id.ts'
import { byOrder, compare, parseOrder } from './order.ts'
import { artifactTitle } from './titles.ts'
import type {
  FidelityAdapter,
  FileCheck,
  IdentityAdapter,
} from '../modules/contract.ts'
import { PLAIN_TEXT } from '../modules/registry.ts'
import type { InstalledSystem } from '../systems/registry.ts'
import { systemVersion, thumbnailStatus } from '../thumbnails/fingerprint.ts'
import { thumbnailVersion } from '../thumbnails/record.ts'
import {
  readVersionMarker,
  type VersionMarker,
} from '../systems/app-versions.ts'
import { versionStageId } from '../systems/preview-ids.ts'
import {
  openedVersion,
  parseVersionsFile,
  resolveVersions,
  versionNumber,
  VERSIONS_FILE,
  type ViewVersion,
} from './versions.ts'

export const PROTOTYPES_FOLDER = 'src/prototypes'

export interface ManifestPrototype {
  id: string
  title: string
  /** The contributor folder it lives in. */
  contributor: string
  /** Repository-relative, with forward slashes. */
  folder: string
  /** The owner's permanent contributor ID. */
  owner: string | null
  created: string | null
  /** The assigned system's permanent ID, or null for no system. */
  systemId: string | null
  /** Archived prototypes are left out of the deployed site. */
  status: 'active' | 'archived'
  /** A container made entirely of Lab component versions, not a gallery prototype. */
  labOnly?: true
  /**
   * A copy waiting for an agent to rebuild it with another system (null for
   * none); it keeps its current system until then.
   */
  rebuild?: ManifestRebuild
  /**
   * Its system was deleted: it keeps its files and assignment, can't render
   * its views, and stays out of the deployed site until an agent rebuilds
   * it with another system.
   */
  systemMissing?: { label: string }
  /**
   * Its picture (`.thumbnail.jpg`), when it has one: where to load it and
   * whether its files changed since it was taken.
   */
  thumbnail?: ManifestThumbnail
}

export interface ManifestThumbnail {
  url: string
  stale: boolean
}

/** Where the deployed site keeps prototypes' pictures, under its base. */
export const THUMBNAILS_ROUTE = '_thumbnails/'

export interface ManifestRebuild {
  targetSystemId: string | null
  /** The prototype it was copied from. */
  sourcePrototypeId: string
}

function rebuildOf(value: unknown): ManifestRebuild | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return
  const { targetSystemId, sourcePrototypeId } = value as Record<string, unknown>
  if (!isResourceId(sourcePrototypeId)) return
  if (targetSystemId !== null && !isResourceId(targetSystemId)) return
  return { targetSystemId, sourcePrototypeId }
}

/** What a byline shows of a contributor, and nothing more. */
export interface ManifestContributor {
  /** The permanent contributor ID prototypes name as their owner. */
  id: string
  /** The folder their prototypes live in. */
  key: string
  name: string
  /** A GitHub account, for the profile photo. */
  github?: string
  /** An image inside `public/`, such as `images/sam.jpg`. */
  avatar?: string
}

export interface ManifestSystem {
  id: string
  /** The folder name. */
  key: string
  label: string
  status: 'active' | 'archived'
  colorModes: ('light' | 'dark')[]
}

export interface Manifest {
  prototypes: ManifestPrototype[]
  systems: ManifestSystem[]
  /** The system new prototypes start with. */
  defaultSystem: string | null
  contributors: ManifestContributor[]
  /**
   * Every version of an app component (the Lab's New version), across
   * prototypes; left out when there is none.
   */
  labVersions?: ManifestLabVersion[]
}

/** A version of an app component: a view holding a `@lab-version` marker. */
export interface ManifestLabVersion extends VersionMarker {
  /** The view's permanent ID. */
  id: string
  /** Its prototype's permanent ID. */
  prototype: string
  /** The preview document's ID for its stage in the Lab's Playground. */
  stage: string
}

export interface ManifestArtifact {
  id: string
  title: string
  /** Inside the prototype, without the extension: `flows/Sign in`. */
  path: string
  /** Repository-relative, with forward slashes. */
  file: string
  /** The file type's ID. */
  type: string
  /** A view's named states, in declaration order. */
  states?: ManifestState[]
  /**
   * While named states are turned off: the permanent IDs of the states the
   * view still declares, so their old addresses open the view itself.
   */
  hiddenStates?: string[]
  /** Drawn in grayscale with a handwritten font. */
  lofi?: true
  /** A view that is a version of an app component: what its marker names. */
  labVersion?: VersionMarker
  /**
   * A version of a versioned view (a folder with `versions.json`): the
   * view, shared by all its versions. The tree lists the view once.
   */
  versionOf?: ManifestVersionedView
  /**
   * Set when the artifact can't open: its type belongs to a module that is
   * turned off. Its source can still be opened locally.
   */
  unavailable?: ArtifactUnavailable
  /**
   * In the deployed site, where the file's text is, relative to the main
   * manifest, for a type whose page reads it. Locally the file service
   * reads it.
   */
  text?: string
}

/**
 * A view with versions: a folder holding `v01.vue`, `v02.vue`, … and
 * `versions.json` (`./versions.ts`). It has no permanent ID of its own;
 * each version keeps its own.
 */
export interface ManifestVersionedView {
  /** The folder, inside the prototype: `flows/Card`. */
  path: string
  title: string
  /** Its `versions.json`, repository-relative. */
  file: string
  /** The version the view opens: the picked one, else the newest. */
  opens: string
  /** The direction for the version not made yet. */
  next?: string
  /** In order, oldest first. */
  versions: ViewVersion[]
}

/** A turned-off file type, by its label and its module's. */
export interface ArtifactUnavailable {
  type: string
  module: string
}

/** A named state of a view: a child artifact with its own identity. */
export interface ManifestState {
  id: string
  title: string
}

export interface FileTypeReader {
  id: string
  extensions: string[]
  identity: IdentityAdapter
  /** The problems of one file's source, as sentences. */
  check?: FileCheck
  fidelity?: FidelityAdapter
  /** Set for a type whose module is turned off. */
  off?: ArtifactUnavailable
}

export interface ManifestOptions {
  root: string
  prototypesFolder?: string
  systems: InstalledSystem[]
  fileTypes: FileTypeReader[]
  defaultSystem?: string | null
  /** Contributor profiles by key; only their bylines are listed. */
  contributors?: Record<
    string,
    { studioId: string; name: string; github?: string; avatar?: string }
  >
  /**
   * Lists each prototype's picture, at the address this gives for its ID
   * and the picture's version. Left out, no pictures are listed.
   */
  thumbnailUrl?: (prototypeId: string, version: string) => string
  /**
   * Lists views' named states (`namedStatesOn`). Left out, they are off:
   * views list none and their declarations are neither read nor checked.
   */
  namedStates?: boolean
}

export interface BuiltManifest {
  manifest: Manifest
  /** Each prototype's artifacts, by prototype ID. */
  artifacts: Record<string, ManifestArtifact[]>
  problems: string[]
}

export const posix = (file: string) => file.split(path.sep).join('/')
export { compare }
// Leading underscores mark a prototype's helpers; dot files are hidden.
export const listed = (name: string) =>
  !name.startsWith('_') && !name.startsWith('.') && name !== 'node_modules'

export function directories(dir: string) {
  return existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && listed(entry.name))
        .map((entry) => entry.name)
        .sort(compare)
    : []
}

/** Files under `dir` in file-tree order: folders first, then files. */
export function treeFiles(dir: string, prefix = '', helpers = false): string[] {
  const entries = readdirSync(dir, { withFileTypes: true }).filter(
    (entry) => listed(entry.name) || (helpers && entry.name.startsWith('_')),
  )
  const folders = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort(compare)
  const files = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort(compare)
  return [
    ...folders.flatMap((name) =>
      treeFiles(path.join(dir, name), `${prefix}${name}/`, helpers),
    ),
    ...files.map((name) => `${prefix}${name}`),
  ]
}

/** The order saved in a prototype's meta.json, or none. */
export function readOrder(dir: string): string[] {
  try {
    return (
      parseOrder(
        JSON.parse(readFileSync(path.join(dir, 'meta.json'), 'utf8')).order,
      ) ?? []
    )
  } catch {
    return []
  }
}

/**
 * A prototype's files in its tree's order (`./order.ts`): at each level
 * the arranged entries, then files, then folders.
 */
export function arrangedFiles(
  dir: string,
  order: readonly string[] = readOrder(dir),
  prefix = '',
): string[] {
  const entries = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => listed(entry.name))
    .filter((entry) => entry.isDirectory() || entry.isFile())
    .map((entry) => ({
      name: entry.name,
      path: `${prefix}${entry.name}`,
      dir: entry.isDirectory(),
    }))
  return byOrder(entries, order).flatMap((entry) =>
    entry.dir
      ? arrangedFiles(path.join(dir, entry.name), order, `${entry.path}/`)
      : [entry.path],
  )
}

function readMeta(file: string, where: string, problems: string[]) {
  let meta: Record<string, unknown>
  try {
    meta = JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    problems.push(`${where} is not valid JSON.`)
    return null
  }
  const found: string[] = []
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) {
    problems.push(
      `${where}: metadata must be an object. Restore the prototype metadata fields.`,
    )
    return null
  }
  if (!isResourceId(meta.studioId))
    found.push(
      `${where}: "studioId" must be 16 lowercase letters and digits (Crockford base32).`,
    )
  if (typeof meta.title !== 'string' || !PLAIN_TEXT.test(meta.title))
    found.push(`${where}: "title" must be plain text.`)
  problems.push(...found)
  return meta
}

/**
 * Whether views' named states are on: `"namedStates": true` in the studio's
 * configuration turns them on, and they are off without it. The browser
 * scenarios set STUDIO_NAMED_STATES to `on` or `off` to choose for
 * themselves.
 */
export function namedStatesOn(
  config: { namedStates?: unknown },
  override = process.env.STUDIO_NAMED_STATES,
) {
  if (override === 'on') return true
  if (override === 'off') return false
  return config.namedStates === true
}

// A file that declares children, even broken ones, keeps its list.
function hasStates(source: string, type: FileTypeReader) {
  try {
    return type.identity.children!.read(source).length > 0
  } catch {
    return true
  }
}

/**
 * A versioned view from its `versions.json` and its version files, or none
 * when the file has problems (then its versions list as plain views).
 */
function versionedView(
  dir: string,
  folder: string,
  where: string,
  found: { artifact: ManifestArtifact; number: number }[],
  problems: string[],
): ManifestVersionedView | undefined {
  const before = problems.length
  const report = (problem: string) => problems.push(`${where}: ${problem}`)
  const numbers = new Map<number, string>()
  for (const { artifact, number } of found) {
    const other = numbers.get(number)
    if (other)
      report(
        `${other} and ${artifact.file} are both version ${number}; give each version its own number.`,
      )
    numbers.set(number, artifact.file)
  }
  const { value, problems: read } = parseVersionsFile(
    readFileSync(path.join(dir, folder, VERSIONS_FILE), 'utf8'),
  )
  read.forEach(report)
  const { versions, problems: resolved } = resolveVersions(
    value,
    found.map(({ artifact, number }) => ({ id: artifact.id, number })),
  )
  resolved.forEach(report)
  const opens = openedVersion(versions)
  if (problems.length > before || !opens) return undefined
  return {
    path: folder,
    title: artifactTitle(path.posix.basename(folder)),
    file: where,
    opens,
    ...(value.next ? { next: value.next } : {}),
    versions,
  }
}

export function buildManifest(options: ManifestOptions): BuiltManifest {
  const { root, systems, fileTypes } = options
  const folder = options.prototypesFolder ?? PROTOTYPES_FOLDER
  const base = path.resolve(root, folder)
  const problems: string[] = []
  const systemIds = new Set(systems.map((system) => system.id))
  const types = new Map(
    fileTypes.flatMap((type) =>
      type.extensions.map((extension) => [extension.toLowerCase(), type]),
    ),
  )
  const prototypes: ManifestPrototype[] = []
  const artifacts: Record<string, ManifestArtifact[]> = {}
  const owners = new Map<string, string>()
  const labVersions: ManifestLabVersion[] = []

  for (const contributor of directories(base))
    for (const name of directories(path.join(base, contributor))) {
      const dir = path.join(base, contributor, name)
      const relative = `${posix(folder)}/${contributor}/${name}`
      const metaFile = path.join(dir, 'meta.json')
      if (!existsSync(metaFile)) continue
      const where = `${relative}/meta.json`
      const before = problems.length
      const meta = readMeta(metaFile, where, problems)
      if (!meta || problems.length > before) continue
      if (!('systemId' in meta) || meta.systemId === undefined) {
        problems.push(
          `${where}: "systemId" is missing; name the prototype’s system, or null for no system.`,
        )
        continue
      }
      // A deleted system's prototypes wait for a rebuild (`systemMissing`).
      const missing = meta.systemMissing as
        { systemId?: unknown; label?: unknown } | undefined
      const orphaned =
        meta.systemId !== null &&
        !systemIds.has(meta.systemId as string) &&
        missing?.systemId === meta.systemId &&
        typeof missing?.label === 'string'
      if (
        meta.systemId !== null &&
        !systemIds.has(meta.systemId as string) &&
        !orphaned
      ) {
        problems.push(
          `${where}: the system ${String(meta.systemId)} is not installed; choose an installed system or null for no system.`,
        )
        continue
      }
      const id = meta.studioId as string
      const owner = owners.get(id)
      if (owner) {
        problems.push(
          `${where}: the permanent identity ${id} is already used by ${owner}.`,
        )
        continue
      }
      owners.set(id, relative)
      const systemId = (meta.systemId as string | null) ?? null
      const thumbnail =
        options.thumbnailUrl &&
        thumbnailStatus(
          dir,
          systemId,
          systemVersion(systems.find((system) => system.id === systemId)),
        )
      const prototype: ManifestPrototype = {
        id,
        title: meta.title as string,
        contributor,
        folder: relative,
        owner:
          typeof meta.ownerContributorId === 'string'
            ? meta.ownerContributorId
            : null,
        created: typeof meta.created === 'string' ? meta.created : null,
        systemId,
        status: meta.status === 'archived' ? 'archived' : 'active',
        ...(rebuildOf(meta.rebuild) && { rebuild: rebuildOf(meta.rebuild) }),
        ...(orphaned && { systemMissing: { label: String(missing!.label) } }),
        ...(thumbnail?.record && {
          thumbnail: {
            url: options.thumbnailUrl!(id, thumbnailVersion(thumbnail.record)),
            stale: thumbnail.state === 'stale',
          },
        }),
      }
      prototypes.push(prototype)
      artifacts[id] = []
      const files = arrangedFiles(dir, parseOrder(meta.order) ?? [])
      // Versioned views, by folder, with their version files as found.
      const versioned = new Map<
        string,
        { artifact: ManifestArtifact; number: number }[]
      >(
        files
          .filter(
            (file) =>
              file.includes('/') && path.posix.basename(file) === VERSIONS_FILE,
          )
          .map((file) => [path.posix.dirname(file), []]),
      )
      const holderOf = (file: string) =>
        [...versioned.keys()].find((folder) => file.startsWith(`${folder}/`))
      for (const file of files) {
        const extension = path.extname(file).toLowerCase()
        const type = types.get(extension)
        if (!type) continue
        const where = `${relative}/${file}`
        const holder = holderOf(file)
        const number =
          holder !== undefined &&
          type.id === 'view' &&
          path.posix.dirname(file) === holder
            ? versionNumber(path.posix.basename(file))
            : null
        if (holder !== undefined && number === null) {
          problems.push(
            `${where}: a versioned view holds only its version files, v01.vue, v02.vue and so on, beside ${VERSIONS_FILE}.`,
          )
          continue
        }
        let artifactId: string | null
        let source: string
        try {
          source = readFileSync(path.join(dir, file), 'utf8')
          artifactId = type.identity.read(source)
        } catch (error) {
          const message = (error as Error).message
          problems.push(
            `${where}: ${message[0]!.toLowerCase()}${message.slice(1)}`,
          )
          continue
        }
        if (!artifactId) {
          problems.push(
            `${where}: the permanent identity is missing; it belongs in ${type.identity.where ?? 'a leading <!-- @studio-id … --> comment'}.`,
          )
          continue
        }
        const owner = owners.get(artifactId)
        if (owner) {
          problems.push(
            `${where}: the permanent identity ${artifactId} is already used by ${owner}.`,
          )
          continue
        }
        owners.set(artifactId, where)
        const inside = file.slice(0, -extension.length)
        const artifact: ManifestArtifact = {
          id: artifactId,
          title: artifactTitle(path.posix.basename(inside)),
          path: inside,
          file: where,
          type: type.id,
          ...(type.off ? { unavailable: type.off } : {}),
        }
        for (const problem of type.check?.(source, {
          prototypeId: id,
          namedStates: !!options.namedStates,
        }) ?? [])
          problems.push(`${where}: ${problem}`)
        if (type.identity.children && !options.namedStates) {
          // Turned off, a declaration is left as it is: only its IDs are
          // kept, so links to a state still reach the view.
          let hidden: string[]
          try {
            hidden = type.identity.children
              .read(source)
              .flatMap(({ studioId }) => (studioId ? [studioId] : []))
          } catch {
            hidden = []
          }
          if (hidden.length) artifact.hiddenStates = hidden
        } else if (type.identity.children) {
          artifact.states = []
          try {
            for (const { key, studioId } of type.identity.children.read(
              source,
            )) {
              const named = `${where}: state ${JSON.stringify(key)}`
              if (!studioId) {
                problems.push(`${named} has no permanent identity yet.`)
                continue
              }
              const owner = owners.get(studioId)
              if (owner) {
                problems.push(
                  `${named}: the permanent identity ${studioId} is already used by ${owner}.`,
                )
                continue
              }
              owners.set(studioId, `${where} (state ${JSON.stringify(key)})`)
              artifact.states.push({ id: studioId, title: key })
            }
          } catch (error) {
            const message = (error as Error).message
            problems.push(
              `${where}: ${message[0]!.toLowerCase()}${message.slice(1)}`,
            )
          }
          if (!artifact.states.length && !hasStates(source, type))
            delete artifact.states
        }
        if (type.fidelity?.isLofi(source)) artifact.lofi = true
        const version = type.id === 'view' ? readVersionMarker(source) : null
        if (version) {
          artifact.labVersion = version
          labVersions.push({
            id: artifactId,
            prototype: id,
            stage: versionStageId(artifactId),
            ...version,
          })
        }
        artifacts[id].push(artifact)
        if (holder !== undefined && number !== null)
          versioned.get(holder)!.push({ artifact, number })
      }
      for (const [folder, found] of versioned) {
        const where = `${relative}/${folder}/${VERSIONS_FILE}`
        const view = versionedView(dir, folder, where, found, problems)
        if (!view) continue
        for (const { artifact, number } of found) {
          artifact.versionOf = view
          artifact.title = `${view.title} · ${view.versions.find((version) => version.number === number)!.name}`
        }
      }
      if (
        artifacts[id].length &&
        artifacts[id].every(({ labVersion }) => labVersion)
      )
        prototype.labOnly = true
    }

  return {
    manifest: {
      prototypes,
      systems: systems.map(({ id, key, spec }) => ({
        id,
        key,
        label: spec.label,
        status: spec.status,
        colorModes: spec.colorModes,
      })),
      defaultSystem: options.defaultSystem ?? null,
      contributors: Object.entries(options.contributors ?? {}).map(
        ([key, { studioId, name, github, avatar }]) => ({
          id: studioId,
          key,
          name,
          ...(github ? { github } : {}),
          ...(avatar ? { avatar } : {}),
        }),
      ),
      ...(labVersions.length ? { labVersions } : {}),
    },
    artifacts,
    problems,
  }
}

/** What the deployed site keeps of a manifest, and what it leaves out. */
export interface DeployedManifest {
  built: BuiltManifest
  left: { prototypes: ManifestPrototype[]; systems: ManifestSystem[] }
  /** Active files that link to a prototype left out, as sentences. */
  warnings: string[]
  /** How much was left out, or null when nothing was. */
  summary: string | null
}

const LARGEST_TEXT = 750 * 1024

function* textFilesIn(dir: string): Generator<string> {
  if (!existsSync(dir)) return
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* textFilesIn(file)
    else if (entry.isFile() && statSync(file).size <= LARGEST_TEXT) yield file
  }
}

/**
 * The manifest for the deployed site: archived prototypes, archived
 * systems and the prototypes that use them are left out entirely, so they
 * are not built, bundled, listed or searchable. Active files that link to
 * one of them are named, since the site shows a placeholder there.
 */
export function forDeploy(
  built: BuiltManifest,
  root: string,
): DeployedManifest {
  const { manifest } = built
  const archivedSystems = new Set(
    manifest.systems
      .filter(({ status }) => status === 'archived')
      .map(({ id }) => id),
  )
  const leftOut = (prototype: ManifestPrototype) =>
    prototype.status === 'archived' ||
    Boolean(prototype.systemMissing) ||
    (prototype.systemId !== null && archivedSystems.has(prototype.systemId))
  const kept = manifest.prototypes.filter((prototype) => !leftOut(prototype))
  const keptIds = new Set(kept.map(({ id }) => id))
  const { labVersions: versions, ...rest } = manifest
  const labVersions = versions?.filter(({ prototype }) =>
    keptIds.has(prototype),
  )
  const left = {
    prototypes: manifest.prototypes.filter(leftOut),
    systems: manifest.systems.filter(({ id }) => archivedSystems.has(id)),
  }
  const warnings: string[] = []
  if (left.prototypes.length)
    for (const prototype of kept)
      for (const file of [
        ...textFilesIn(path.resolve(root, prototype.folder)),
      ].sort()) {
        const text = readFileSync(file, 'utf8')
        for (const target of left.prototypes)
          if (new RegExp(`/prototypes/${target.id}(?![0-9a-z])`).test(text))
            warnings.push(
              `${posix(path.relative(root, file))} links to the archived prototype “${target.title}”; the deployed site leaves it out and shows a placeholder there.`,
            )
      }
  const counted = (n: number, one: string, many: string) =>
    n ? [`${n} ${n === 1 ? one : many}`] : []
  const parts = [
    ...counted(
      left.prototypes.filter(({ systemMissing }) => !systemMissing).length,
      'archived prototype',
      'archived prototypes',
    ),
    ...counted(
      left.prototypes.filter(({ systemMissing }) => systemMissing).length,
      'prototype waiting for a rebuild',
      'prototypes waiting for a rebuild',
    ),
    ...counted(left.systems.length, 'archived system', 'archived systems'),
  ]
  return {
    built: {
      ...built,
      manifest: {
        ...rest,
        prototypes: kept,
        systems: manifest.systems.filter(({ id }) => !archivedSystems.has(id)),
        ...(labVersions?.length ? { labVersions } : {}),
      },
      artifacts: Object.fromEntries(
        kept.map(({ id }) => [id, built.artifacts[id] ?? []]),
      ),
    },
    left,
    warnings,
    summary: parts.length
      ? `Left out of the deployed site: ${parts.join(', ')}.`
      : null,
  }
}
