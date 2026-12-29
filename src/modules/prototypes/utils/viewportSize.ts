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

/** A side held to whole pixels between the limits. */
export const clampViewportSide = (side: number) =>
  Math.min(VIEWPORT_MAX, Math.max(VIEWPORT_MIN, Math.round(side)))

/**
 * A side the person typed, held to the limits, or null when it is empty or
 * not a whole number (a trailing "px" is allowed), so the field returns to
 * the current size.
 */
export function readViewportSide(text: string) {
  const digits = /^(\d+)\s*(?:px)?$/i.exec(text.trim())?.[1]
  return digits ? clampViewportSide(Number(digits)) : null
}

/** The handles a sized view can be dragged by. */
export type ViewportEdge =
  'left' | 'right' | 'bottom' | 'bottomLeft' | 'bottomRight'

type Side = keyof ViewportSize

/** A drag under way: the size it has reached, in fractional pixels. */
export interface ViewportDrag {
  size: ViewportSize
  /**
   * Per side, the size reached past the space, kept while the pointer
   * comes back so the size eases down to it rather than jumping.
   */
  grown: Record<Side, number | null>
}

/** Size pixels per second for each screen pixel past the space. */
const GROW_RATE = 30
/** Pointer pixels past the space beyond which growing is no faster. */
const GROW_REACH = 64
/** Pointer pixels over which a grown size eases back to the pointer. */
const EASE = 48

const OTHER = { width: 'height', height: 'width' } as const satisfies Record<
  Side,
  Side
>

const sidesOf = (edge: ViewportEdge): Side[] =>
  edge === 'bottom'
    ? ['height']
    : edge === 'left' || edge === 'right'
      ? ['width']
      : ['width', 'height']

// How much the other side shrinks this one: alone, a side is shown 1:1
// until it fills its own room.
const shrinkOf = (size: ViewportSize, side: Side, room: ViewportSize) =>
  Math.min(1, room[OTHER[side]] / size[OTHER[side]])

const hold = (side: number) =>
  Math.min(VIEWPORT_MAX, Math.max(VIEWPORT_MIN, side))

/** A drag starting from a size, in a stage with `room` inside its margins. */
export function startViewportDrag(
  size: ViewportSize,
  room: ViewportSize,
): ViewportDrag {
  const grown: ViewportDrag['grown'] = { width: null, height: null }
  for (const side of ['width', 'height'] as const)
    if (size[side] * shrinkOf(size, side, room) > room[side])
      grown[side] = size[side]
  return { size: { ...size }, grown }
}

/**
 * Where one step of a drag takes the size. `reach` is the width and height
 * on screen the pointer asks for: twice its distance from the stage's
 * centre across (both sides move together), and its distance below the
 * frame's top. Inside the room the frame's edge lands under the pointer at
 * the scale the new size will have. A side that already fills its room
 * can't follow the pointer any further on screen, so while the pointer is
 * past it the size keeps growing with time, faster the further out, and
 * the view shrinks to stay in sight. Coming back, a grown size eases down
 * over a short distance until the edge is under the pointer again.
 */
export function dragViewport(
  drag: ViewportDrag,
  step: {
    edge: ViewportEdge
    reach: ViewportSize
    room: ViewportSize
    /** Seconds since the previous step. */
    elapsed: number
  },
): ViewportDrag {
  const { room } = step
  if (room.width <= 0 || room.height <= 0) return drag
  const size = { ...drag.size }
  const grown = { ...drag.grown }
  for (const side of sidesOf(step.edge)) {
    const shrink = shrinkOf(size, side, room)
    const sized = (shown: number) => shown / shrink
    const target = step.reach[side]
    const limit = room[side]
    let next: number
    if (target >= limit) {
      const past = Math.min(target - limit, GROW_REACH)
      next = hold(
        Math.max(size[side], sized(limit)) + GROW_RATE * past * step.elapsed,
      )
      grown[side] = next
    } else if (grown[side] !== null && target > limit - EASE) {
      const from = grown[side]
      const to = sized(limit - EASE)
      next = from + ((to - from) * (limit - target)) / EASE
    } else {
      next = sized(target)
      grown[side] = null
    }
    size[side] = hold(next)
  }
  return { size, grown }
}
