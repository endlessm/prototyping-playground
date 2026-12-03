// Versions of an app component (the Lab's New version): views in a
// person's own "<Component> versions" prototype, each a copy of the copied
// app file with the studio's two markers on top:
//
//   <!-- @studio-id <view id> -->
//   <!-- @lab-version <system id> <component slug> <revision> -->
//
// The second names the system, the component and the app revision the
// original was copied at. Plain functions over text, with no Node built-ins,
// so the manifest, the dev server and the browser share them.

/** What a version's marker names. */
export interface VersionMarker {
  /** The system's permanent ID. */
  system: string
  /** The component's slug on its system's pages. */
  component: string
  /** The app's revision the original was copied at, or null if unknown. */
  revision: string | null
}

const MARKER =
  /<!--\s*@lab-version\s+([^\s>]+)\s+([^\s>]+)(?:\s+([^\s>]+))?\s*-->/
// The comments before a file's code, where the markers belong.
const HEADER = /^\uFEFF?(?:\s|<!--[\s\S]*?-->)*/
const UNKNOWN = '?'

/** The version marker in a file's leading comments, or null. */
export function readVersionMarker(source: string): VersionMarker | null {
  const found = MARKER.exec(HEADER.exec(source)?.[0] ?? '')
  if (!found) return null
  const revision = found[3] ?? UNKNOWN
  return {
    system: found[1]!,
    component: found[2]!,
    revision: revision === UNKNOWN ? null : revision,
  }
}

/** The marker's comment, for a new version. */
export const versionMarker = ({ system, component, revision }: VersionMarker) =>
  `<!-- @lab-version ${system} ${component} ${revision || UNKNOWN} -->`

const STUDIO_MARKER = /<!--\s*@(?:studio-id|lab-version)\b[^>]*?-->[ \t]*\n?/g

const unix = (source: string) =>
  source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')

/**
 * A version's text without the studio's own lines (its permanent ID, its
 * version marker), with Unix line endings: what the app's file would hold.
 */
export function withoutStudioMarkers(source: string) {
  const text = unix(source)
  const header = HEADER.exec(text)?.[0] ?? ''
  return header.replace(STUDIO_MARKER, '') + text.slice(header.length)
}

/**
 * A version's text in two: the studio's marker lines from its leading
 * comments, each ending in a Unix line end, and the rest as
 * `withoutStudioMarkers` gives it, which is what the Lab's editor shows, so
 * its line numbers match Changes. `markers + body` is the file to write.
 */
export function splitStudioMarkers(source: string) {
  const header = HEADER.exec(unix(source))?.[0] ?? ''
  const markers = (header.match(STUDIO_MARKER) ?? [])
    .map((line) => `${line.trim()}\n`)
    .join('')
  return { markers, body: withoutStudioMarkers(source) }
}

// A static import's or reexport's `from`, a side-effect import, or a dynamic
// `import(…)`, with a relative specifier.
const RELATIVE_IMPORT =
  /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}\/[^'"\n]+)\2/g

/**
 * An app file's text for a version in a prototype, where its relative imports
 * no longer reach their files: each one becomes the `~/` path the app's file
 * meant, from `appPath` (the file's path inside the copy, such as
 * `components/Feed/Card.vue`). A path that would leave the copy stays as is.
 */
export function appRelativeImports(source: string, appPath: string) {
  const folder = appPath.split('/').slice(0, -1)
  return source.replace(RELATIVE_IMPORT, (all, lead, quote, specifier) => {
    const parts = [...folder]
    for (const part of (specifier as string).split('/')) {
      if (part === '.' || part === '') continue
      if (part !== '..') parts.push(part)
      else if (!parts.pop()) return all
    }
    return `${lead}${quote}~/${parts.join('/')}${quote}`
  })
}

/** Whether two texts hold the same version marker, or both none. */
export function sameVersionMarker(before: string, after: string) {
  const a = readVersionMarker(before)
  const b = readVersionMarker(after)
  return (
    a?.system === b?.system &&
    a?.component === b?.component &&
    a?.revision === b?.revision
  )
}
