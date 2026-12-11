// A versioned view: a folder named after the view, holding one view file
// per version (`v01.vue`, `v02.vue`, …) and `versions.json`, which keeps the
// versions' order, each one's status and direction by its permanent ID, and
// `next`, the direction for the version not made yet. Reading, checking and
// the pure changes later writers apply all live here, so the manifest, the
// dev server's handler, the CLI and the page agree. Problems are sentences
// without the file's name; callers put it in front.
import { isResourceId } from '../identity/resource-id.ts'

export const VERSIONS_FILE = 'versions.json'

/**
 * `running` is the default and never written; only `picked` and `rejected`
 * are stored.
 */
export type VersionStatus = 'running' | 'picked' | 'rejected'
export type StoredStatus = Exclude<VersionStatus, 'running'>
export const VERSION_STATUSES: readonly VersionStatus[] = [
  'running',
  'picked',
  'rejected',
]

/** What `versions.json` holds, as read. */
export interface VersionsFile {
  /** Version IDs, oldest first. Files it doesn't list follow by number. */
  order: string[]
  status: Record<string, StoredStatus>
  /** By version: what the version after it should change. */
  direction: Record<string, string>
  /** The direction for the version not made yet. */
  next?: string
}

/** A version as the studio shows it. */
export interface ViewVersion {
  id: string
  number: number
  /** `v01`, `v02`, … */
  name: string
  status: VersionStatus
  direction?: string
}

const VERSION_FILE = /^v0*([1-9]\d*)\.vue$/

/** A version file's number, or null for a name that isn't `v<number>.vue`. */
export function versionNumber(fileName: string): number | null {
  const match = VERSION_FILE.exec(fileName)
  return match ? Number(match[1]) : null
}

/** A version's name: two digits at least. */
export const versionName = (number: number) =>
  `v${String(number).padStart(2, '0')}`

/** The file name of a version. */
export const versionFileName = (number: number) => `${versionName(number)}.vue`

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value)

/** Reads `versions.json`, with what is wrong in it. */
export function parseVersionsFile(text: string): {
  value: VersionsFile
  problems: string[]
} {
  const value: VersionsFile = { order: [], status: {}, direction: {} }
  const problems: string[] = []
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    return { value, problems: ['it is not valid JSON.'] }
  }
  if (!isRecord(raw))
    return { value, problems: ['it must hold a JSON object.'] }

  if (raw.order !== undefined) {
    if (
      Array.isArray(raw.order) &&
      raw.order.every((id) => typeof id === 'string')
    )
      value.order = [...(raw.order as string[])]
    else problems.push('"order" must be a list of permanent IDs.')
  }
  const seen = new Set<string>()
  for (const id of value.order) {
    if (seen.has(id)) problems.push(`"order" lists ${id} twice.`)
    seen.add(id)
  }

  if (raw.status !== undefined) {
    if (!isRecord(raw.status))
      problems.push('"status" must map permanent IDs to statuses.')
    else
      for (const [id, status] of Object.entries(raw.status)) {
        if (status === 'running') continue
        if (status === 'picked' || status === 'rejected')
          value.status[id] = status
        else
          problems.push(
            `the status ${JSON.stringify(status)} of ${id} is unknown; use "picked" or "rejected" (versions are in the running unless marked).`,
          )
      }
  }
  const picks = Object.keys(value.status).filter(
    (id) => value.status[id] === 'picked',
  )
  if (picks.length > 1)
    problems.push(
      `it picks ${picks.length === 2 ? 'two' : picks.length} versions (${picks.join(' and ')}); a view has one pick.`,
    )

  if (raw.direction !== undefined) {
    if (!isRecord(raw.direction))
      problems.push('"direction" must map permanent IDs to text.')
    else
      for (const [id, text] of Object.entries(raw.direction)) {
        if (typeof text !== 'string')
          problems.push(`the direction of ${id} must be text.`)
        else if (text.trim()) value.direction[id] = text
      }
  }

  if (raw.next !== undefined) {
    if (typeof raw.next !== 'string') problems.push('"next" must be text.')
    else if (raw.next.trim()) value.next = raw.next
  }
  return { value, problems }
}

/**
 * The versions of a folder's files (`id` and `number` read from them), in
 * the saved order, then the files it doesn't list by number. IDs the file
 * names that no version holds are problems.
 */
export function resolveVersions(
  file: VersionsFile,
  found: readonly { id: string; number: number }[],
): { versions: ViewVersion[]; problems: string[] } {
  const byId = new Map(found.map((entry) => [entry.id, entry]))
  const named = [
    ...new Set([
      ...file.order,
      ...Object.keys(file.status),
      ...Object.keys(file.direction),
    ]),
  ]
  const problems = named
    .filter((id) => !byId.has(id))
    .map((id) =>
      isResourceId(id)
        ? `it names ${id}, which no version file in the folder holds.`
        : `it names ${JSON.stringify(id)}, which is not a permanent ID.`,
    )
  const listed = file.order.filter((id) => byId.has(id))
  const rest = found
    .filter(({ id }) => !listed.includes(id))
    .sort((a, b) => a.number - b.number)
    .map(({ id }) => id)
  const versions = [...new Set([...listed, ...rest])].map((id) => {
    const { number } = byId.get(id)!
    const direction = file.direction[id]
    return {
      id,
      number,
      name: versionName(number),
      status: file.status[id] ?? 'running',
      ...(direction ? { direction } : {}),
    } satisfies ViewVersion
  })
  return { versions, problems }
}

/** What the view's own address opens: the picked version, else the newest. */
export function openedVersion(
  versions: readonly Pick<ViewVersion, 'id' | 'status'>[],
): string | undefined {
  return (
    versions.find(({ status }) => status === 'picked')?.id ??
    versions.at(-1)?.id
  )
}

/** The number the next version takes: one past the highest. */
export const nextVersionNumber = (versions: readonly { number: number }[]) =>
  Math.max(0, ...versions.map(({ number }) => number)) + 1

/**
 * A version's new status. Picking puts the previous pick back in the
 * running, so a view has one pick at most.
 */
export function setStatus(
  file: VersionsFile,
  id: string,
  status: VersionStatus,
): VersionsFile {
  const next: Record<string, StoredStatus> = {}
  for (const [other, value] of Object.entries(file.status))
    if (other !== id && !(status === 'picked' && value === 'picked'))
      next[other] = value
  if (status !== 'running') next[id] = status
  return { ...file, status: next }
}

/** A version's direction; empty text removes it. */
export function setDirection(
  file: VersionsFile,
  id: string,
  text: string,
): VersionsFile {
  const direction = Object.fromEntries(
    Object.entries(file.direction).filter(([other]) => other !== id),
  )
  if (text.trim()) direction[id] = text
  return { ...file, direction }
}

/** The direction for the version not made yet; empty text removes it. */
export function setNext(file: VersionsFile, text: string): VersionsFile {
  const { next: _, ...rest } = file
  return text.trim() ? { ...rest, next: text } : rest
}

/**
 * Records a new version, made from `from`: it goes last, after `current`,
 * the versions' order as resolved (`resolveVersions`), so versions the file
 * didn't list keep their place before it; `next` becomes `from`'s
 * direction (after any it already had), then clears.
 */
export function addVersion(
  file: VersionsFile,
  id: string,
  from: string | undefined,
  current: readonly string[],
): VersionsFile {
  const order = [...current.filter((other) => other !== id), id]
  let result: VersionsFile = setNext({ ...file, order }, '')
  if (file.next && from) {
    const before = file.direction[from]
    result = setDirection(
      result,
      from,
      before ? `${before}\n\n${file.next}` : file.next,
    )
  }
  return result
}

/** Forgets a deleted version: its place, status and direction; `next` stays. */
export function removeVersion(file: VersionsFile, id: string): VersionsFile {
  const without = <T>(record: Record<string, T>) =>
    Object.fromEntries(Object.entries(record).filter(([other]) => other !== id))
  return {
    ...file,
    order: file.order.filter((other) => other !== id),
    status: without(file.status),
    direction: without(file.direction),
  }
}

/** `versions.json`'s text: empty maps left out, `running` never written. */
export function formatVersionsFile(file: VersionsFile): string {
  return `${JSON.stringify(versionsFields(file), null, 2)}\n`
}

/**
 * The fields `versions.json` holds for `file`, as written: empty maps and
 * `next` left out, `running` never written.
 */
export function versionsFields(file: VersionsFile): Record<string, unknown> {
  // A status set by hand to "running" never reaches the file.
  const status = Object.fromEntries(
    Object.entries(file.status as Record<string, string>).filter(
      ([, value]) => value !== 'running',
    ),
  )
  return {
    order: file.order,
    ...(Object.keys(status).length ? { status } : {}),
    ...(Object.keys(file.direction).length
      ? { direction: file.direction }
      : {}),
    ...(file.next ? { next: file.next } : {}),
  }
}
