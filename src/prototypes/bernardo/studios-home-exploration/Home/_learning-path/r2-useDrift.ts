import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

// A band of cards that drifts by itself and loops without a seam: its track holds the set twice, `group` is the
// first copy, so one period is the group's own length. Pointing at the band or focusing a card in it eases the
// drift to a stop rather than cutting it; leaving lets it pick up again. Off screen or under reduced motion it
// doesn't run at all, and a focused card that sits outside the window is brought into it.
export function useDrift(options: {
  viewport: Ref<HTMLElement | undefined>
  track: Ref<HTMLElement | undefined>
  group: Ref<HTMLElement | undefined>
  axis: 'x' | 'y'
  // Pixels per second; the sign is the direction.
  speed: number
  running: Ref<boolean>
  // Where the band starts, as a share of one period, so neighbouring bands don't line up.
  start?: number
  // Or: where the first card's leading edge sits at first, in px from the window's start, given the window's length
  // and the first card.
  lead?: (length: number, first: HTMLElement | null) => number
  // How long the band rests, in ms, the first time it comes on screen, before it starts to drift.
  rest?: number
}) {
  const { viewport, track, group, axis, speed, running } = options
  const pointed = ref(false)
  const focused = ref(false)
  // Where the band starts (measured again whenever its size changes) and how far it has moved since.
  let base = 0
  let travelled = 0
  let velocity = 0
  let wake = 0
  let period = 0
  let narrow = false
  let frame = 0
  let last = 0
  let observer: ResizeObserver | undefined

  const place = () => {
    if (!track.value || period <= 0) return
    const offset = (((base + travelled) % period) + period) % period
    track.value.style.transform = axis === 'x' ? `translate3d(${-offset}px, 0, 0)` : `translate3d(0, ${-offset}px, 0)`
  }

  const measure = () => {
    if (!group.value || !viewport.value) return
    // A phone's window is short, so the band moves a little slower there.
    narrow = ((viewport.value.closest('.kit-section') as HTMLElement | null)?.clientWidth ?? 9999) < 640
    period = axis === 'x' ? group.value.offsetWidth : group.value.offsetHeight
    const length = axis === 'x' ? viewport.value.clientWidth : viewport.value.clientHeight
    base = options.lead
      ? -options.lead(length, group.value.firstElementChild as HTMLElement | null)
      : period * (options.start ?? 0)
    place()
  }

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const resting = now < wake || pointed.value || focused.value
    const target = resting ? 0 : speed * (narrow ? 0.7 : 1)
    // Eases toward the target in about a second: a slow stop, a slow start.
    velocity += (target - velocity) * (1 - Math.exp(-dt / 0.32))
    travelled += velocity * dt
    if (period > 0) travelled %= period
    place()
    frame = requestAnimationFrame(tick)
  }

  const start = () => {
    cancelAnimationFrame(frame)
    last = performance.now()
    if (!wake) wake = last + (options.rest ?? 0)
    frame = requestAnimationFrame(tick)
  }

  watch(running, (on) => (on ? start() : cancelAnimationFrame(frame)))

  onMounted(() => {
    observer = new ResizeObserver(measure)
    if (group.value) observer.observe(group.value)
    if (viewport.value) observer.observe(viewport.value)
    measure()
    if (running.value) start()
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    observer?.disconnect()
  })

  const enter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') pointed.value = true
  }
  const leave = () => (pointed.value = false)

  // A card reached with the keyboard stops the band and is moved into the window if it sits outside it.
  const focusin = (event: FocusEvent) => {
    focused.value = true
    velocity = 0
    const card = event.target as HTMLElement
    if (!viewport.value || !card) return
    const box = viewport.value.getBoundingClientRect()
    const rect = card.getBoundingClientRect()
    const [lo, hi, a, b] =
      axis === 'x' ? [box.left, box.right, rect.left, rect.right] : [box.top, box.bottom, rect.top, rect.bottom]
    const air = 24
    if (a < lo + air) travelled -= lo + air - a
    else if (b > hi - air) travelled += b - (hi - air)
    place()
  }
  const focusout = (event: FocusEvent) => {
    if (!viewport.value?.contains(event.relatedTarget as Node)) focused.value = false
  }

  return { pointed, focused, on: { pointerenter: enter, pointerleave: leave, focusin, focusout } }
}
