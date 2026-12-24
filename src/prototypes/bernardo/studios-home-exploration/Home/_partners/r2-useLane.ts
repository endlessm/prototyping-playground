import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

// A lane of logos that moves sideways by itself and loops without a seam. Its track holds the set as many times as
// it takes to fill the window twice over (`copies`); `group` is the first set, so one period is its own width.
// It either drifts at an even pace or, with `rest`, glides the next logo to its centre and rests there. Pointing
// at the lane or focusing it stops it; leaving lets it pick up again. The arrow keys move a focused lane by one
// logo, and with `drag` it can be dragged or swiped. Off screen and under reduced motion it doesn't run by itself.
export function useLane(options: {
  viewport: Ref<HTMLElement | undefined>
  track: Ref<HTMLElement | undefined>
  group: Ref<HTMLElement | undefined>
  // Pixels per second, to the left, when drifting.
  speed: number
  running: Ref<boolean>
  // Where the lane starts, in px of travel, given the window's width.
  start?: (width: number) => number
  // Called after every move with how far the track sits left of its start (0 to one period), for a version that
  // reads where its logos are.
  onMove?: (offset: number) => void
  // Step mode: the lane glides the next logo to its centre and rests there this many ms.
  rest?: number
  // Drift mode: how long the lane rests, in ms, the first time it runs.
  wake?: number
  // The lane follows a dragging pointer or finger, then settles on the logo nearest its centre.
  drag?: boolean
}) {
  const { viewport, track, group, speed, running } = options
  const copies = ref(2)
  const held = ref(false)
  let pointed = false
  let focused = false
  let travelled = 0
  let velocity = 0
  let period = 0
  let narrow = false
  let frame = 0
  let last = 0
  // A step glides to its target instead of jumping.
  let glide: { from: number; to: number; at: number; ms: number } | undefined
  let next = 0
  let dragging: { x: number; from: number; moved: boolean } | undefined
  // Whether the last press was a drag, so a click at its end doesn't count as choosing a logo.
  let dragged = false
  let observer: ResizeObserver | undefined

  const place = () => {
    if (!track.value || period <= 0) return
    const offset = ((travelled % period) + period) % period
    track.value.style.transform = `translate3d(${-offset}px, 0, 0)`
    options.onMove?.(offset)
  }

  const measure = () => {
    if (!group.value || !viewport.value) return
    const width = viewport.value.clientWidth
    narrow = width < 640
    const fresh = period === 0
    period = group.value.offsetWidth
    if (period > 0) copies.value = Math.max(2, Math.ceil(width / period) + 1)
    if (fresh && options.start) travelled = options.start(width)
    place()
  }

  // How far the lane must travel to bring the logo `count` places from the one nearest the centre to the centre.
  const step = (count: number) => {
    if (!track.value || !viewport.value || period <= 0) return 0
    const offset = ((travelled % period) + period) % period
    const middle = viewport.value.clientWidth / 2
    const centres = [...track.value.querySelectorAll<HTMLElement>('li')].map(
      (item) => item.offsetLeft + item.offsetWidth / 2 - offset,
    )
    if (!centres.length) return 0
    let nearest = 0
    centres.forEach((x, i) => {
      if (Math.abs(x - middle) < Math.abs(centres[nearest]! - middle)) nearest = i
    })
    const target = centres[Math.min(centres.length - 1, Math.max(0, nearest + count))]!
    return target - middle
  }

  // Glides the lane by `distance` px, or moves it at once while it can't move by itself.
  const glideBy = (distance: number, ms = 420) => {
    const from = travelled
    velocity = 0
    if (!running.value) {
      glide = undefined
      travelled = from + distance
      place()
      return
    }
    glide = { from, to: from + distance, at: performance.now(), ms }
  }

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (dragging) {
      next = now + (options.rest ?? 0)
    } else if (glide) {
      const t = Math.min(1, (now - glide.at) / glide.ms)
      // Ease in and out, so a step leaves and lands softly.
      const eased = options.rest ? (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2) : 1 - (1 - t) ** 3
      travelled = glide.from + (glide.to - glide.from) * eased
      if (t >= 1) {
        glide = undefined
        next = now + (options.rest ?? 0)
      }
    } else if (options.rest) {
      // Held, the rest starts again: the lane moves on only a full rest after the pointer or focus leaves.
      if (held.value) next = now + options.rest
      else if (now >= next) glide = { from: travelled, to: travelled + step(1), at: now, ms: narrow ? 900 : 1100 }
    } else {
      const target = held.value || now < next ? 0 : speed * (narrow ? 0.7 : 1)
      // Eases toward the target in about a second: a slow stop, a slow start.
      velocity += (target - velocity) * (1 - Math.exp(-dt / 0.32))
      travelled += velocity * dt
    }
    place()
    frame = requestAnimationFrame(tick)
  }

  const start = () => {
    cancelAnimationFrame(frame)
    last = performance.now()
    // The first rest is longer: the section has only just come into view.
    if (!next) next = last + (options.rest ? options.rest * 1.8 : (options.wake ?? 0))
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

  const hold = () => (held.value = pointed || focused || Boolean(dragging))

  // Brings the next (1) or previous (-1) logo to the centre.
  const nudge = (count: number) => glideBy(step(count))

  // Brings one logo to the centre.
  const centre = (item: HTMLElement) => {
    if (dragged || !viewport.value) return
    const box = viewport.value.getBoundingClientRect()
    const rect = item.getBoundingClientRect()
    glideBy(rect.left + rect.width / 2 - (box.left + box.width / 2))
  }

  const release = () => {
    if (!dragging) return
    const moved = dragging.moved
    dragging = undefined
    if (moved) glideBy(step(0), 400)
  }

  const on = {
    pointerenter: (event: PointerEvent) => {
      if (event.pointerType === 'mouse') {
        pointed = true
        hold()
      }
    },
    pointerleave: () => {
      pointed = false
      release()
      hold()
    },
    // A finger on the lane stops it, so a phone can read a logo too.
    pointerdown: (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') pointed = true
      dragged = false
      if (options.drag && event.button === 0) {
        glide = undefined
        dragging = { x: event.clientX, from: travelled, moved: false }
      }
      hold()
    },
    pointermove: (event: PointerEvent) => {
      if (!dragging) return
      const dx = event.clientX - dragging.x
      if (Math.abs(dx) > 4) dragging.moved = dragged = true
      if (!dragging.moved) return
      travelled = dragging.from - dx
      place()
    },
    pointerup: (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') pointed = false
      release()
      hold()
    },
    pointercancel: () => {
      pointed = false
      release()
      hold()
    },
    focusin: () => {
      focused = true
      hold()
    },
    focusout: (event: FocusEvent) => {
      if (!viewport.value?.contains(event.relatedTarget as Node)) {
        focused = false
        hold()
      }
    },
    keydown: (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        nudge(event.key === 'ArrowRight' ? 1 : -1)
      }
    },
  }

  return { copies, held, on, nudge, centre }
}
