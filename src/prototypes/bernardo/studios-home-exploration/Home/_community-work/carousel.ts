import { computed, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { games } from './games'

// One game shown at a time: which one, moving by arrows, keys and drag. `wrap` lets the last lead back to the first.
export function useGameCarousel(options: { wrap: boolean }) {
  const count = games.length
  const index = ref(0)
  const current = computed(() => games[index.value]!)
  const canPrev = computed(() => options.wrap || index.value > 0)
  const canNext = computed(() => options.wrap || index.value < count - 1)

  function go(target: number) {
    index.value = options.wrap
      ? (target + count) % count
      : Math.min(count - 1, Math.max(0, target))
  }
  const next = () => go(index.value + 1)
  const prev = () => go(index.value - 1)

  // Arrow keys, Home and End. Returns whether the key was used.
  function onKey(event: KeyboardEvent) {
    const moves: Record<string, () => void> = {
      ArrowRight: next,
      ArrowLeft: prev,
      Home: () => go(0),
      End: () => go(count - 1),
    }
    const move = moves[event.key]
    if (!move) return false
    event.preventDefault()
    move()
    return true
  }

  return { index, current, count, canPrev, canNext, go, next, prev, onKey }
}

// Drag sideways on an element to move one game. `offset` follows the pointer while it is down; a short drag
// snaps back. A click that ends a drag is swallowed, so dragging over a cover doesn't also choose it.
export function useSwipe(
  target: Ref<HTMLElement | undefined>,
  handlers: { next: () => void; prev: () => void; atStart?: () => boolean; atEnd?: () => boolean },
) {
  const offset = ref(0)
  const dragging = ref(false)
  let start = 0
  let pointer: number | null = null
  let swallow = false

  function down(event: PointerEvent) {
    if (event.button !== 0 || pointer !== null) return
    pointer = event.pointerId
    start = event.clientX
    swallow = false
  }

  function move(event: PointerEvent) {
    if (event.pointerId !== pointer) return
    let dx = event.clientX - start
    if (!dragging.value) {
      if (Math.abs(dx) < 6) return
      dragging.value = true
      target.value?.setPointerCapture(event.pointerId)
    }
    // Past the first or last game the pull gives way, so it is clear there is nothing more.
    if ((dx > 0 && handlers.atStart?.()) || (dx < 0 && handlers.atEnd?.())) dx /= 3
    offset.value = dx
  }

  function up(event: PointerEvent) {
    if (event.pointerId !== pointer) return
    pointer = null
    if (!dragging.value) return
    const width = target.value?.clientWidth ?? 600
    const threshold = Math.min(80, width * 0.15)
    if (offset.value <= -threshold && !handlers.atEnd?.()) handlers.next()
    else if (offset.value >= threshold && !handlers.atStart?.()) handlers.prev()
    dragging.value = false
    offset.value = 0
    swallow = true
    setTimeout(() => (swallow = false), 0)
  }

  function click(event: MouseEvent) {
    if (!swallow) return
    event.preventDefault()
    event.stopPropagation()
    swallow = false
  }

  const listeners = {
    pointerdown: down,
    pointermove: move,
    pointerup: up,
    pointercancel: up,
  }

  // Bind with @click.capture on the same element, so it runs before a cover's own click.
  return { offset, dragging, listeners, swallowClick: click }
}

// The width of an element, kept current.
export function useWidth(target: Ref<HTMLElement | undefined>) {
  const width = ref(0)
  let observer: ResizeObserver | undefined
  onMounted(() => {
    const el = target.value
    if (!el) return
    width.value = el.clientWidth
    observer = new ResizeObserver(([entry]) => {
      width.value = entry?.contentRect.width ?? el.clientWidth
    })
    observer.observe(el)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return width
}
