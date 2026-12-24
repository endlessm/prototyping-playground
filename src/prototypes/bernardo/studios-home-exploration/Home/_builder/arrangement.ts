// The Site builder's arrangement as plain data: which sections show, in what order, on which version. No Vue
// and no browser here, so the proof script can exercise every rule in Node.

// The page's order from the spec. Sections that don't exist yet don't show; they take this place when they land.
export const pageOrder = [
  'Hero',
  'Next build',
  'Learning path',
  'Workshop tools',
  'Student quotes',
  'Partners',
  'Community work',
  'Live events',
  'FAQ',
  'Closing CTA',
  'Footer',
] as const

// Always the page's last section. The top bar isn't a section: the builder draws it before everything.
export const lastSection = 'Footer'

export type VersionStatus = 'running' | 'picked' | 'rejected'

export interface VersionEntry {
  // The glob key, such as './Hero/v02.vue'.
  file: string
  number: number
  // Its permanent ID, read from versions.json; null while the two disagree.
  id: string | null
  status: VersionStatus
}

// One row of the builder's list.
export interface BuilderRow {
  name: string
  versions: VersionEntry[]
  shown: number
  hidden: boolean
  // The footer: always last.
  locked: boolean
}

export interface Arrangement {
  order: string[]
  hidden: string[]
  // The chosen version's number per section. A section missing here shows its first version.
  versions: Record<string, number>
}

// Every section's versions, from the version files' paths and each section's versions.json text. versions.json
// lists IDs oldest first and new versions take the next number, so its order lines up with the files by number.
export function readCatalog(
  files: string[],
  records: Record<string, string>,
): Record<string, VersionEntry[]> {
  const sections: Record<string, VersionEntry[]> = {}
  for (const file of files) {
    const match = file.match(/^\.\/([^/]+)\/v(\d+)\.vue$/)
    if (!match) continue
    ;(sections[match[1]!] ??= []).push({
      file,
      number: Number(match[2]),
      id: null,
      status: 'running',
    })
  }
  for (const [section, list] of Object.entries(sections)) {
    list.sort((a, b) => a.number - b.number)
    const record = parseRecord(records[`./${section}/versions.json`])
    if (!record || record.order.length !== list.length) continue
    list.forEach((entry, index) => {
      entry.id = record.order[index]!
      const status = record.status[entry.id]
      if (status === 'picked' || status === 'rejected') entry.status = status
    })
  }
  return sections
}

// A versions.json another session is writing may be half there: read what can be read, never throw.
function parseRecord(text: string | undefined) {
  if (!text) return null
  try {
    const data = JSON.parse(text)
    const order = Array.isArray(data?.order)
      ? data.order.filter((id: unknown) => typeof id === 'string')
      : []
    const status =
      data?.status && typeof data.status === 'object' ? data.status : {}
    return { order: order as string[], status: status as Record<string, unknown> }
  } catch {
    return null
  }
}

// A section's place in the spec's order. A section the spec doesn't name goes just before the footer.
function rank(name: string) {
  const index = (pageOrder as readonly string[]).indexOf(name)
  return index === -1 ? pageOrder.length - 1.5 : index
}

function byPage(a: string, b: string) {
  return rank(a) - rank(b) || a.localeCompare(b)
}

export function startingArrangement(available: string[]): Arrangement {
  return { order: withFooterLast([...available].sort(byPage)), hidden: [], versions: {} }
}

function withFooterLast(order: string[]) {
  return order.includes(lastSection)
    ? [...order.filter((name) => name !== lastSection), lastSection]
    : order
}

// Puts a section the saved order has never seen right after the nearest section that comes before it in the
// spec's order, so it lands where the page expects it without undoing the person's own moves.
function insertAtPagePlace(order: string[], name: string) {
  let after = -1
  order.forEach((other, index) => {
    if (byPage(other, name) < 0 && (after === -1 || byPage(other, order[after]!) > 0))
      after = index
  })
  order.splice(after + 1, 0, name)
}

const strings = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []

// The saved arrangement, cleaned and fitted to the sections that exist now: gone sections leave, new ones take
// their place, the footer goes last. Anything unreadable falls back to the starting page.
export function mergeArrangement(saved: unknown, available: string[]): Arrangement {
  const data = (saved && typeof saved === 'object' ? saved : {}) as Record<string, unknown>
  const order: string[] = []
  for (const name of strings(data.order))
    if (available.includes(name) && !order.includes(name)) order.push(name)
  for (const name of [...available].sort(byPage))
    if (!order.includes(name)) insertAtPagePlace(order, name)
  const versions: Record<string, number> = {}
  const savedVersions =
    data.versions && typeof data.versions === 'object'
      ? (data.versions as Record<string, unknown>)
      : {}
  for (const [name, number] of Object.entries(savedVersions))
    if (available.includes(name) && Number.isInteger(number)) versions[name] = number as number
  return {
    order: withFooterLast(order),
    hidden: [...new Set(strings(data.hidden).filter((name) => available.includes(name)))],
    versions,
  }
}

// What gets saved: the arrangement shown, plus what was saved for sections that are missing right now (a folder
// another session is renaming), so they come back where they were.
export function keepMissing(next: Arrangement, saved: unknown): Arrangement {
  const data = (saved && typeof saved === 'object' ? saved : {}) as Record<string, unknown>
  const before = strings(data.order)
  const order = [...next.order]
  before.forEach((name, index) => {
    if (order.includes(name)) return
    const previous = before.slice(0, index).reverse().find((other) => order.includes(other))
    order.splice(previous === undefined ? 0 : order.indexOf(previous) + 1, 0, name)
  })
  const hidden = [
    ...next.hidden,
    ...strings(data.hidden).filter((name) => !next.order.includes(name)),
  ]
  const versions = { ...next.versions }
  const savedVersions =
    data.versions && typeof data.versions === 'object'
      ? (data.versions as Record<string, unknown>)
      : {}
  for (const [name, number] of Object.entries(savedVersions))
    if (!next.order.includes(name) && Number.isInteger(number)) versions[name] = number as number
  return { order: withFooterLast(order), hidden: [...new Set(hidden)], versions }
}

// The positions a section may take: everything but the footer's.
export function movableCount(order: string[]) {
  return order.includes(lastSection) ? order.length - 1 : order.length
}

export function canMove(order: string[], name: string) {
  return name !== lastSection && order.includes(name)
}

// Moves one section to another position. The footer never moves and nothing goes past it.
export function moveSection(order: string[], from: number, to: number) {
  const name = order[from]
  if (name === undefined || !canMove(order, name)) return order
  const target = Math.max(0, Math.min(to, movableCount(order) - 1))
  if (target === from) return order
  const next = [...order]
  next.splice(from, 1)
  next.splice(target, 0, name)
  return next
}

export function setHidden(arrangement: Arrangement, name: string, hidden: boolean): Arrangement {
  const rest = arrangement.hidden.filter((other) => other !== name)
  return { ...arrangement, hidden: hidden ? [...rest, name] : rest }
}

export function setVersion(arrangement: Arrangement, name: string, number: number): Arrangement {
  return { ...arrangement, versions: { ...arrangement.versions, [name]: number } }
}

// The version a section shows: the saved one while it exists, else the section's first.
export function shownVersion<T extends { number: number }>(list: T[], saved: number | undefined) {
  return list.find((entry) => entry.number === saved) ?? list[0]
}

// The saved page: the arrangement the prototype keeps, so the page opens the same for everyone. It lives in a
// document people can read (`Saved page.md`): a few words, the sections in order, and the arrangement as data,
// which is the part read back.
const savedIntro =
  'The page the Site builder opens with, on every computer and on the published site. The Site builder rewrites ' +
  "this document whenever the prototype's owner or an Admin changes the page there. Change the page in the Site " +
  'builder, not here.'

// The arrangement a saved page holds, or null while nothing has been saved (or the data can't be read).
export function readSavedPage(text: string): unknown {
  const data = text.match(/```json\s*\n([\s\S]*?)\n```/)
  if (!data) return null
  try {
    return JSON.parse(data[1]!)
  } catch {
    return null
  }
}

// The document's text for an arrangement and whatever else was chosen with it (`also`, such as the fonts). The
// frontmatter stays as it is: it holds the document's permanent ID.
export function writeSavedPage(text: string, arrangement: Arrangement, also: Record<string, string> = {}): string {
  const front = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/)?.[0] ?? ''
  const sections = arrangement.order.map((name, index) => {
    const version = arrangement.versions[name]
    const shown = version === undefined ? 'first version' : `v${String(version).padStart(2, '0')}`
    return `${index + 1}. ${name}: ${shown}${arrangement.hidden.includes(name) ? ', hidden' : ''}`
  })
  const others = Object.entries(also).map(([name, value]) => `${name[0]!.toUpperCase()}${name.slice(1)}: ${value}`)
  const said = [sections.join('\n'), ...others].join('\n\n')
  const data = JSON.stringify({ ...arrangement, ...also }, null, 2)
  return `${front}\n# Saved page\n\n${savedIntro}\n\n${said}\n\n\`\`\`json\n${data}\n\`\`\`\n`
}
