import type { DialConfig } from 'dialkit/vanilla'

// Class dials: when Inspect selects an element, its spacing, typography,
// radius and size classes from its `class="…"` in the component's source, as
// dials that rewrite one token of that one attribute in the draft. Only plain
// tokens count; ones behind a variant (`md:p-4`, `hover:rounded-lg`),
// arbitrary values (`p-[13px]`) and `:class` bindings are left to code.
// Common dials the element has no class for yet (padding, margin, gap, the
// type, radius) are offered too: the first change adds the class, and a
// select's **Not set** takes it out again. Typography offers the system's own
// scale, read from its theme (`--text-h1`, `--font-weight-semibold`…).
// Finding the element in the source is a heuristic, as the rendered DOM keeps
// no link to it: the longest static class attribute whose tokens are all on
// the element, or for a button or link with none of its own, its icon.

/** Which space a dial changes, for the highlight. */
export type Side = 'top' | 'right' | 'bottom' | 'left'
export type DialArea =
  | { kind: 'margin' | 'padding'; sides: Side[] }
  | { kind: 'gap' }
  | { kind: 'outline' }

export type ClassFolder = 'spacing' | 'typography' | 'radius' | 'size'
export const CLASS_FOLDERS: ClassFolder[] = [
  'spacing',
  'typography',
  'radius',
  'size',
]

/** A select's entry that leaves the class out. */
export const NOT_SET = '\u0000not-set'

export interface DialOption {
  value: string
  label: string
}

export interface ClassDial {
  /** The dial's key in its folder, such as `paddingX`. */
  key: string
  folder: ClassFolder
  /** The token in the source, such as `px-4`; null while there is none. */
  token: string | null
  /** The utility it belongs to, such as `px` or `rounded-t`. */
  utility: string
  area: DialArea
  /**
   * The dial's value: a number on the spacing scale, or a keyword. Without
   * a token, a slider starts at what the element renders and a select at
   * **Not set**.
   */
  value: number | string
  /** A slider's range and step. */
  range?: [min: number, max: number, step: number]
  /** A select's entries, without **Not set**. */
  options?: DialOption[]
  /** What the element renders without a token, for **Not set**'s label. */
  rendered?: string
}

/** The type scale a system's theme declares, as select entries. */
export interface TypeScale {
  fontSize: DialOption[]
  fontWeight: DialOption[]
  lineHeight: DialOption[]
  letterSpacing: DialOption[]
}
export const NO_TYPE_SCALE: TypeScale = {
  fontSize: [],
  fontWeight: [],
  lineHeight: [],
  letterSpacing: [],
}

const ALL: Side[] = ['top', 'right', 'bottom', 'left']
const X: Side[] = ['left', 'right']
const Y: Side[] = ['top', 'bottom']

// Each spacing utility: its dial's key and the space it changes.
const SPACING: Record<string, [string, DialArea]> = {
  p: ['padding', { kind: 'padding', sides: ALL }],
  px: ['paddingX', { kind: 'padding', sides: X }],
  py: ['paddingY', { kind: 'padding', sides: Y }],
  pt: ['paddingTop', { kind: 'padding', sides: ['top'] }],
  pr: ['paddingRight', { kind: 'padding', sides: ['right'] }],
  pb: ['paddingBottom', { kind: 'padding', sides: ['bottom'] }],
  pl: ['paddingLeft', { kind: 'padding', sides: ['left'] }],
  ps: ['paddingStart', { kind: 'padding', sides: ['left'] }],
  pe: ['paddingEnd', { kind: 'padding', sides: ['right'] }],
  m: ['margin', { kind: 'margin', sides: ALL }],
  mx: ['marginX', { kind: 'margin', sides: X }],
  my: ['marginY', { kind: 'margin', sides: Y }],
  mt: ['marginTop', { kind: 'margin', sides: ['top'] }],
  mr: ['marginRight', { kind: 'margin', sides: ['right'] }],
  mb: ['marginBottom', { kind: 'margin', sides: ['bottom'] }],
  ml: ['marginLeft', { kind: 'margin', sides: ['left'] }],
  ms: ['marginStart', { kind: 'margin', sides: ['left'] }],
  me: ['marginEnd', { kind: 'margin', sides: ['right'] }],
  gap: ['gap', { kind: 'gap' }],
  'gap-x': ['gapX', { kind: 'gap' }],
  'gap-y': ['gapY', { kind: 'gap' }],
  'space-x': ['spaceX', { kind: 'gap' }],
  'space-y': ['spaceY', { kind: 'gap' }],
}
const RADIUS_SIDES: Record<string, string> = {
  '': 'radius',
  t: 'radiusTop',
  r: 'radiusRight',
  b: 'radiusBottom',
  l: 'radiusLeft',
  tl: 'radiusTopLeft',
  tr: 'radiusTopRight',
  br: 'radiusBottomRight',
  bl: 'radiusBottomLeft',
  s: 'radiusStart',
  e: 'radiusEnd',
}
/** A bare `rounded` has no size; its dial calls it this. */
export const BASE_RADIUS = 'base'
export const RADII = [
  'none',
  'xs',
  'sm',
  BASE_RADIUS,
  'md',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  'full',
]
const SIZE: Record<string, string> = {
  w: 'width',
  h: 'height',
  size: 'size',
  'min-w': 'minWidth',
  'min-h': 'minHeight',
  'max-w': 'maxWidth',
  'max-h': 'maxHeight',
}
export const SIZE_WORDS = [
  'auto',
  'full',
  'fit',
  'min',
  'max',
  'screen',
  'px',
  '1/2',
  '1/3',
  '2/3',
  '1/4',
  '3/4',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
  'prose',
  'none',
]
const ALIGNS = ['left', 'center', 'right', 'justify', 'start', 'end']
// Typography's dials: their utility and the type scale entry they offer.
const TYPE: Record<
  'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing' | 'textAlign',
  string
> = {
  fontSize: 'text',
  fontWeight: 'font',
  lineHeight: 'leading',
  letterSpacing: 'tracking',
  textAlign: 'text',
}

// The order dials take in their folder, whatever the class order.
const ORDER = [
  ...Object.values(SPACING).map(([key]) => key),
  ...Object.keys(TYPE),
  ...Object.values(RADIUS_SIDES),
  ...Object.values(SIZE),
]

/** What an element renders for each dial a missing class could add. */
export const RENDERED_PROPERTY: Record<string, string> = {
  paddingX: 'padding-left',
  paddingY: 'padding-top',
  marginX: 'margin-left',
  marginY: 'margin-top',
  gap: 'row-gap',
  fontSize: 'font-size',
  fontWeight: 'font-weight',
  lineHeight: 'line-height',
  letterSpacing: 'letter-spacing',
  textAlign: 'text-align',
  radius: 'border-top-left-radius',
}

const SCALE = /^\d+(?:\.\d+)?$/
const FRACTION = /^\d+\/\d+$/
// Longest first, so `gap-x-2` isn't read as `gap` with `x-2`.
const SPACING_UTILITIES = Object.keys(SPACING).sort(
  (a, b) => b.length - a.length,
)
const SIZE_UTILITIES = Object.keys(SIZE).sort((a, b) => b.length - a.length)

// Room for the values a design uses, around the current one.
const sliderMax = (value: number, floor: number) =>
  Math.max(floor, Math.ceil(Math.abs(value) * 2))

const named = (options: DialOption[], name: string) =>
  options.some((option) => option.value === name)
const plain = (names: string[]) =>
  names.map((name) => ({ value: name, label: name }))

// --- The system's type scale ---

const FAMILIES: [keyof TypeScale, string][] = [
  ['fontSize', '--text-'],
  ['fontWeight', '--font-weight-'],
  ['lineHeight', '--leading-'],
  ['letterSpacing', '--tracking-'],
]
// `--text-*` also holds the theme's text colours and shadows.
const NOT_SIZES = /^(?:color|shadow)-/

// `1.125rem` reads better as the pixels it renders.
function shownSize(value: string) {
  const rem = /^(-?\d*\.?\d+)rem$/.exec(value.trim())
  return rem ? `${Number(rem[1]) * 16}px` : value.trim()
}
const pixels = (value: string) => Number.parseFloat(shownSize(value)) || 0

/**
 * The type scale of a system's theme tokens: each size, weight, line height
 * and letter spacing it declares, named as its class writes it (`2_8xl` is
 * `text-2.8xl`) and labelled with its value. Sizes and weights go smallest
 * first; the rest keep the theme's order.
 */
export function typeScale(
  tokens: { name: string; value: string }[],
): TypeScale {
  const scale: TypeScale = {
    fontSize: [],
    fontWeight: [],
    lineHeight: [],
    letterSpacing: [],
  }
  const values: Record<string, string> = {}
  for (const token of tokens)
    for (const [family, prefix] of FAMILIES) {
      if (!token.name.startsWith(prefix)) continue
      const raw = token.name.slice(prefix.length)
      // `--text-h1--line-height` belongs to `text-h1`; escapes aren't names.
      if (!raw || raw.includes('--') || raw.includes('\\')) continue
      if (family === 'fontSize' && NOT_SIZES.test(raw)) continue
      const name = raw.replaceAll('_', '.')
      if (named(scale[family], name)) continue
      values[`${family}:${name}`] = token.value
      scale[family].push({
        value: name,
        label: `${name} · ${shownSize(token.value)}`,
      })
    }
  const by = (family: keyof TypeScale) => (option: DialOption) =>
    pixels(values[`${family}:${option.value}`] ?? '')
  for (const family of ['fontSize', 'fontWeight'] as const) {
    const size = by(family)
    scale[family].sort((a, b) => size(a) - size(b))
  }
  // Tailwind's own `leading-none` isn't a theme token.
  if (!named(scale.lineHeight, 'none'))
    scale.lineHeight.unshift({ value: 'none', label: 'none · 1' })
  return scale
}

// --- Dials for the tokens an element has ---

function typeDial(bare: string, scale: TypeScale): ClassDial | null {
  const base = {
    folder: 'typography' as const,
    area: { kind: 'outline' } as const,
  }
  const text = /^text-(.+)$/.exec(bare)?.[1]
  if (text && ALIGNS.includes(text))
    return {
      ...base,
      key: 'textAlign',
      token: bare,
      utility: 'text',
      value: text,
      options: plain(ALIGNS),
    }
  if (text && named(scale.fontSize, text))
    return {
      ...base,
      key: 'fontSize',
      token: bare,
      utility: 'text',
      value: text,
      options: scale.fontSize,
    }
  const weight = /^font-(.+)$/.exec(bare)?.[1]
  if (weight && named(scale.fontWeight, weight))
    return {
      ...base,
      key: 'fontWeight',
      token: bare,
      utility: 'font',
      value: weight,
      options: scale.fontWeight,
    }
  const leading = /^leading-(.+)$/.exec(bare)?.[1]
  if (leading && (named(scale.lineHeight, leading) || SCALE.test(leading)))
    return {
      ...base,
      key: 'lineHeight',
      token: bare,
      utility: 'leading',
      value: leading,
      // `leading-6` is on the spacing scale, outside the theme's names.
      options: named(scale.lineHeight, leading)
        ? scale.lineHeight
        : [{ value: leading, label: leading }, ...scale.lineHeight],
    }
  const tracking = /^tracking-(.+)$/.exec(bare)?.[1]
  if (tracking && named(scale.letterSpacing, tracking))
    return {
      ...base,
      key: 'letterSpacing',
      token: bare,
      utility: 'tracking',
      value: tracking,
      options: scale.letterSpacing,
    }
  return null
}

/** The dial for one class token, or null when it isn't one of these. */
export function classDial(
  token: string,
  scale: TypeScale = NO_TYPE_SCALE,
): ClassDial | null {
  if (token.includes(':') || token.includes('[')) return null
  const negative = token.startsWith('-')
  const bare = negative ? token.slice(1) : token
  for (const utility of SPACING_UTILITIES) {
    if (!bare.startsWith(`${utility}-`)) continue
    const rest = bare.slice(utility.length + 1)
    if (!SCALE.test(rest)) continue
    // Only margins go negative.
    if (negative && !utility.startsWith('m')) return null
    const [key, area] = SPACING[utility]!
    const value = (negative ? -1 : 1) * Number(rest)
    const max = sliderMax(value, 16)
    return {
      key,
      folder: 'spacing',
      token,
      utility,
      area,
      value,
      range: [utility.startsWith('m') ? -max : 0, max, 0.5],
    }
  }
  if (negative) return null
  const type = typeDial(bare, scale)
  if (type) return type
  const radius = /^rounded(?:-(t|r|b|l|tl|tr|br|bl|s|e))?(?:-(.+))?$/.exec(bare)
  if (radius) {
    const side = radius[1] ?? ''
    const size = radius[2] ?? BASE_RADIUS
    if (!RADII.includes(size)) return null
    return {
      key: RADIUS_SIDES[side]!,
      folder: 'radius',
      token,
      utility: side ? `rounded-${side}` : 'rounded',
      area: { kind: 'outline' },
      value: size,
      options: plain(RADII),
    }
  }
  for (const utility of SIZE_UTILITIES) {
    if (!bare.startsWith(`${utility}-`)) continue
    const rest = bare.slice(utility.length + 1)
    const base = {
      key: SIZE[utility]!,
      folder: 'size' as const,
      token,
      utility,
      area: { kind: 'outline' } as const,
    }
    if (SCALE.test(rest)) {
      const value = Number(rest)
      return { ...base, value, range: [0, sliderMax(value, 96), 0.5] }
    }
    if (SIZE_WORDS.includes(rest) || FRACTION.test(rest))
      return {
        ...base,
        value: rest,
        options: plain(
          SIZE_WORDS.includes(rest) ? SIZE_WORDS : [rest, ...SIZE_WORDS],
        ),
      }
  }
  return null
}

// --- Dials for classes the element doesn't have yet ---

/** Reads a CSS property as the selected element renders it. */
export type ReadRendered = (property: string) => string

// A token, without a variant, that already sets what a dial would, in a way
// the dial can't read (`px-[13px]`, `text-lg/7`): adding a class would fight it.
function sets(tokens: string[], key: string, scale: TypeScale) {
  const plainTokens = tokens
    .filter((token) => !token.includes(':'))
    .map((token) => token.replace(/^-/, ''))
  const starts = (...prefixes: string[]) =>
    plainTokens.some((token) =>
      prefixes.some((prefix) => token.startsWith(prefix)),
    )
  switch (key) {
    // A side's own class (`mt-2`) leaves the axis to it.
    case 'paddingX':
      return starts('p-', 'px-', 'pl-', 'pr-', 'ps-', 'pe-')
    case 'paddingY':
      return starts('p-', 'py-', 'pt-', 'pb-')
    case 'marginX':
      return starts('m-', 'mx-', 'ml-', 'mr-', 'ms-', 'me-')
    case 'marginY':
      return starts('m-', 'my-', 'mt-', 'mb-')
    case 'gap':
      return starts('gap-', 'gap-x-', 'gap-y-', 'space-x-', 'space-y-')
    case 'fontSize':
      return plainTokens.some((token) => {
        if (/^text-\[(?:\d|length:)/.test(token)) return true
        const sized = /^text-([^/]+)\//.exec(token)?.[1]
        return Boolean(sized && named(scale.fontSize, sized))
      })
    case 'fontWeight':
      return starts('font-[')
    case 'lineHeight':
      return starts('leading-')
    case 'letterSpacing':
      return starts('tracking-')
    case 'textAlign':
      return false
    case 'radius':
      return starts('rounded')
    default:
      return true
  }
}

const MISSING: { key: string; utility: string; folder: ClassFolder }[] = [
  { key: 'paddingX', utility: 'px', folder: 'spacing' },
  { key: 'paddingY', utility: 'py', folder: 'spacing' },
  { key: 'marginX', utility: 'mx', folder: 'spacing' },
  { key: 'marginY', utility: 'my', folder: 'spacing' },
  { key: 'gap', utility: 'gap', folder: 'spacing' },
  { key: 'fontSize', utility: 'text', folder: 'typography' },
  { key: 'fontWeight', utility: 'font', folder: 'typography' },
  { key: 'lineHeight', utility: 'leading', folder: 'typography' },
  { key: 'letterSpacing', utility: 'tracking', folder: 'typography' },
  { key: 'textAlign', utility: 'text', folder: 'typography' },
  { key: 'radius', utility: 'rounded', folder: 'radius' },
]

function missingDial(
  entry: (typeof MISSING)[number],
  scale: TypeScale,
  read: ReadRendered,
): ClassDial | null {
  const rendered = read(RENDERED_PROPERTY[entry.key]!).trim()
  const base = { ...entry, token: null, rendered }
  if (entry.folder === 'spacing') {
    const sides = entry.key === 'gap' ? null : entry.key.endsWith('X') ? X : Y
    const kind = entry.key.startsWith('padding') ? 'padding' : 'margin'
    // Snapped to the dial's step: 13px starts at 3.5.
    const value = Math.round(((Number.parseFloat(rendered) || 0) / 4) * 2) / 2
    const max = sliderMax(value, 16)
    return {
      ...base,
      area: sides ? { kind, sides } : { kind: 'gap' },
      value,
      range: [kind === 'margin' && sides ? -max : 0, max, 0.5],
    }
  }
  const options =
    entry.folder === 'radius'
      ? plain(RADII)
      : entry.key === 'textAlign'
        ? plain(ALIGNS)
        : scale[entry.key as keyof TypeScale]
  if (!options.length) return null
  return { ...base, area: { kind: 'outline' }, value: NOT_SET, options }
}

const rank = (dial: ClassDial) => ORDER.indexOf(dial.key)

/**
 * The dials for an element's tokens, the first of each utility, in a fixed
 * order. With `read`, the common dials it has no class for are added, at what
 * the element renders; gap only for a flex or grid container.
 */
export function classDials(
  tokens: string[],
  scale: TypeScale = NO_TYPE_SCALE,
  read?: ReadRendered,
): ClassDial[] {
  const dials: ClassDial[] = []
  for (const token of tokens) {
    const dial = classDial(token, scale)
    if (dial && !dials.some((other) => other.key === dial.key)) dials.push(dial)
  }
  if (read) {
    const layout = /flex|grid/.test(read('display'))
    for (const entry of MISSING) {
      if (dials.some((dial) => dial.key === entry.key)) continue
      if (entry.key === 'gap' && !layout) continue
      if (sets(tokens, entry.key, scale)) continue
      const dial = missingDial(entry, scale, read)
      if (dial) dials.push(dial)
    }
  }
  return dials.sort((a, b) => rank(a) - rank(b))
}

/** The token a dial writes for a value, or null to leave the class out. */
export function tokenFor(
  dial: ClassDial,
  value: number | string,
): string | null {
  if (value === NOT_SET) return null
  if (dial.folder === 'radius')
    return value === BASE_RADIUS ? dial.utility : `${dial.utility}-${value}`
  if (typeof value === 'number') {
    // Snapped to the dial's step, so a drag never writes `p-3.4999`.
    const step = Math.round(value * 2) / 2
    const sign = step < 0 ? '-' : ''
    return `${sign}${dial.utility}-${Math.abs(step)}`
  }
  return `${dial.utility}-${value}`
}

/** The labels a class panel needs. */
export interface ClassWords {
  folders: Record<ClassFolder, string>
  /** **Not set**, with what the element renders without the class. */
  notSet: (rendered?: string) => string
}

/** One dial's DialKit config. */
function dialConfig(dial: ClassDial, words: ClassWords): DialConfig[string] {
  if (dial.range) return [dial.value as number, ...dial.range]
  return {
    type: 'select',
    options: [
      {
        value: NOT_SET,
        label: words.notSet(dial.token ? undefined : dial.rendered),
      },
      ...(dial.options ?? []),
    ],
    default: String(dial.value),
  }
}

/** The DialKit config of the selected element's dials, by folder. */
export function classConfig(dials: ClassDial[], words: ClassWords): DialConfig {
  const config: DialConfig = {}
  for (const folder of CLASS_FOLDERS) {
    const own = dials.filter((dial) => dial.folder === folder)
    if (!own.length) continue
    config[words.folders[folder]] = Object.fromEntries(
      own.map((dial) => [dial.key, dialConfig(dial, words)]),
    )
  }
  return config
}

// --- Finding an element in the source ---

/** One static `class="…"` attribute: where it is and its tokens. */
export interface ClassAttribute {
  /** Where the attribute starts (`class`). */
  start: number
  /** Where its value starts and ends, inside the quotes. */
  valueStart: number
  valueEnd: number
  tokens: string[]
}

/** The `<template>`'s range in a single-file component, or the whole text. */
export function templateRange(code: string) {
  const open = code.search(/<template[\s>]/)
  const close = code.lastIndexOf('</template>')
  return open >= 0 && close > open
    ? { start: open, end: close }
    : { start: 0, end: code.length }
}

/** The template's static class attributes, in order. */
export function classAttributes(code: string): ClassAttribute[] {
  const { start, end } = templateRange(code)
  const found: ClassAttribute[] = []
  const pattern = /(?<![:\w-])class="([^"]*)"/g
  pattern.lastIndex = start
  for (let match = pattern.exec(code); match; match = pattern.exec(code)) {
    if (match.index >= end) break
    const valueStart = match.index + 'class="'.length
    found.push({
      start: match.index,
      valueStart,
      valueEnd: valueStart + match[1]!.length,
      tokens: match[1]!.split(/\s+/).filter(Boolean),
    })
  }
  return found
}

/** The longest class attribute whose tokens are all in `classes`. */
export function bestClassAttribute(code: string, classes: Iterable<string>) {
  const own = new Set(classes)
  let best: ClassAttribute | null = null
  for (const attribute of classAttributes(code))
    if (
      attribute.tokens.length > (best?.tokens.length ?? 0) &&
      attribute.tokens.every((token) => own.has(token))
    )
      best = attribute
  return best
}

/**
 * Where an icon is named in the template: `i-lucide:send` in the DOM is
 * `"i-lucide-send"` in the source. -1 when it isn't.
 */
export function iconIndex(code: string, icon: string) {
  const { start, end } = templateRange(code)
  const index = code.indexOf(`"${icon.replace(':', '-')}"`, start)
  return index >= 0 && index < end ? index : -1
}

/**
 * The whole element around a position in the template: from its opening
 * `<Tag` to its matching `</Tag>`, or to `/>` when it closes itself.
 */
export function elementRange(code: string, index: number) {
  let start = code.lastIndexOf('<', index)
  while (start > 0 && !/[A-Za-z]/.test(code[start + 1] ?? ''))
    start = code.lastIndexOf('<', start - 1)
  const tag = /^[\w.-]+/.exec(code.slice(start + 1))?.[0] ?? ''
  // The first `>` after `from` outside quotes.
  const tagEnd = (from: number) => {
    let quote = ''
    for (let i = from; i < code.length; i++) {
      const char = code[i]!
      if (quote) {
        if (char === quote) quote = ''
      } else if (char === '"' || char === "'") quote = char
      else if (char === '>') return i
    }
    return code.length - 1
  }
  const openEnd = tagEnd(start)
  if (code[openEnd - 1] === '/') return { start, end: openEnd + 1 }
  const sameTag = new RegExp(
    `<(/?)${tag.replace(/[.-]/g, '\\$&')}(?=[\\s>/])`,
    'g',
  )
  sameTag.lastIndex = openEnd
  let depth = 1
  for (let match = sameTag.exec(code); match; match = sameTag.exec(code)) {
    const end = tagEnd(match.index)
    if (match[1]) {
      if (--depth === 0) return { start, end: end + 1 }
    } else if (code[end - 1] !== '/') depth++
  }
  return { start, end: openEnd + 1 }
}

/** What the inspector reads from one element on the stage. */
export interface ElementTraits {
  classes: string[]
  /** A button or link, found by its icon when it has no class of its own. */
  control: boolean
  /** An icon class on it or, for a control, inside it: `i-lucide:send`. */
  icon?: string
}

/** Where an element is in the source: its class attribute and block. */
export interface ElementSource {
  /** How many ancestors up the match was found (0: the element itself). */
  depth: number
  attribute: ClassAttribute | null
  block: { start: number; end: number }
}

/**
 * Finds an element in the source from it and its ancestors' traits, the
 * element first: the longest class attribute all on it, or its icon.
 */
export function findElementSource(
  code: string,
  chain: ElementTraits[],
): ElementSource | null {
  for (const [depth, traits] of chain.entries()) {
    const attribute = bestClassAttribute(code, traits.classes)
    const icon = traits.icon ? iconIndex(code, traits.icon) : -1
    // A control's icon names it better than classes another element shares.
    if (icon >= 0 && (traits.control || !attribute))
      return { depth, attribute: null, block: elementRange(code, icon) }
    if (attribute)
      return { depth, attribute, block: elementRange(code, attribute.start) }
  }
  return null
}

/**
 * The code with one token of one class attribute replaced. Unchanged when
 * the attribute no longer holds it there.
 */
export function rewriteToken(
  code: string,
  attribute: Pick<ClassAttribute, 'valueStart' | 'valueEnd'>,
  from: string,
  to: string,
) {
  const value = code.slice(attribute.valueStart, attribute.valueEnd)
  const parts = value.split(/(\s+)/)
  const index = parts.indexOf(from)
  if (index < 0) return code
  parts[index] = to
  return (
    code.slice(0, attribute.valueStart) +
    parts.join('') +
    code.slice(attribute.valueEnd)
  )
}

/**
 * The code with one token of one class attribute changed: replaced, added at
 * its end (`from` null) or taken out (`to` null). Unchanged when the
 * attribute no longer holds `from`.
 */
export function setToken(
  code: string,
  attribute: Pick<ClassAttribute, 'valueStart' | 'valueEnd'>,
  from: string | null,
  to: string | null,
) {
  if (from && to) return rewriteToken(code, attribute, from, to)
  const value = code.slice(attribute.valueStart, attribute.valueEnd)
  let next = value
  if (from) {
    const parts = value.split(/(\s+)/)
    const index = parts.indexOf(from)
    if (index < 0) return code
    // The token and the space before it, or after it when it comes first.
    parts.splice(index > 0 ? index - 1 : index, parts.length > 1 ? 2 : 1)
    next = parts.join('')
  } else if (to) next = value.trim() ? `${value.trimEnd()} ${to}` : to
  return (
    code.slice(0, attribute.valueStart) + next + code.slice(attribute.valueEnd)
  )
}

/** The class attribute starting at `start`, as it is in the code now. */
export function attributeAt(code: string, start: number) {
  return classAttributes(code).find((attribute) => attribute.start === start)
}
