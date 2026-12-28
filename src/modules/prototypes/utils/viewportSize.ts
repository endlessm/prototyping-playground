// A view's viewport size: the width and height its preview document gets as
// its own screen, while the studio shrinks it to fit the space. No size
// means Fit to window, where the view fills the space as it always has.

export interface ViewportSize {
  width: number
  height: number
}

/** The whole pixels a side may take, typed, dragged or in the address. */
export const VIEWPORT_MIN = 240
export const VIEWPORT_MAX = 3840

/** Each preset's `id` names it in the locale file (`viewport.sizes`). */
export const VIEWPORT_PRESETS = [
  { id: 'smallPhone', size: { width: 360, height: 800 } },
  { id: 'phone', size: { width: 390, height: 844 } },
  { id: 'tablet', size: { width: 820, height: 1180 } },
  { id: 'laptop', size: { width: 1280, height: 800 } },
  { id: 'desktop', size: { width: 1920, height: 1080 } },
  { id: 'largeDesktop', size: { width: 2560, height: 1440 } },
  { id: 'fourK', size: { width: 3840, height: 2160 } },
] as const satisfies readonly { id: string; size: ViewportSize }[]

export type ViewportPreset = (typeof VIEWPORT_PRESETS)[number]

const ADDRESS = /^([1-9]\d{0,4})x([1-9]\d{0,4})$/

const inRange = (side: number) => side >= VIEWPORT_MIN && side <= VIEWPORT_MAX

/**
 * The size in the address's `viewport` parameter, such as `390x844`, or
 * null for Fit to window: when it is missing, unreadable or out of range.
 */
export function parseViewport(value: unknown): ViewportSize | null {
  const first = Array.isArray(value) ? value[0] : value
  if (typeof first !== 'string') return null
  const match = ADDRESS.exec(first)
  if (!match) return null
  const width = Number(match[1])
  const height = Number(match[2])
  return inRange(width) && inRange(height) ? { width, height } : null
}

/** The size as the address carries it. */
export const formatViewport = ({ width, height }: ViewportSize) =>
  `${width}x${height}`

export const rotateViewport = ({ width, height }: ViewportSize) => ({
  width: height,
  height: width,
})

export const sameViewport = (
  a: ViewportSize | null | undefined,
  b: ViewportSize | null | undefined,
) => a?.width === b?.width && a?.height === b?.height

/** The preset a size is, turned either way. */
export function matchPreset(size: ViewportSize | null | undefined) {
  if (!size) return undefined
  return VIEWPORT_PRESETS.find(
    (preset) =>
      sameViewport(preset.size, size) ||
      sameViewport(rotateViewport(preset.size), size),
  )
}

/**
 * How much a size is shrunk to show whole in `space`: never above 1, and 0
 * while there is no space to measure.
 */
export function fitScale(size: ViewportSize, space: ViewportSize) {
  if (space.width <= 0 || space.height <= 0) return 0
  return Math.min(1, space.width / size.width, space.height / size.height)
}
