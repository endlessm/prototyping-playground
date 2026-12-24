import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { useHeroChoice } from '../_kit/page'

// The opening made for Hero v10, played over the whole page, with any hero under it. What it needs it reads from the
// page when the ring sets off: the first section's grid and colours, and the place of the top bar's mark.

// The pitch of LineField, for a hero that doesn't write its own grid's numbers on its element.
const PITCH = 56
// The first section comes in once the logo has left the middle.
const ENTRANCE_MS = 380
// The share of the bar's round mark its drawing takes.
const DRAWING = 0.8

export function useOpening(options: {
  page: Ref<HTMLElement | undefined>
  first: () => HTMLElement | null
  play: boolean
}) {
  const { current } = useHeroChoice()
  // On screen; the logo is in the bar; the first section waits; which play this is.
  const on = ref(options.play)
  const landed = ref(!options.play)
  const holding = ref(options.play)
  const take = ref(0)
  const inset = ref(0)
  let timer = 0
  let observer: ResizeObserver | undefined

  const section = () => {
    const slot = options.first()
    return (slot?.firstElementChild ?? slot ?? undefined) as HTMLElement | undefined
  }
  const own = (name: string) => section()?.style.getPropertyValue(name).trim() ?? ''

  // Read at the moment the ring starts, not when the page renders.
  const scene = {
    metrics: {
      get cell() {
        return parseFloat(own('--g7-cell')) || PITCH
      },
      get x0() {
        const x0 = parseFloat(own('--g7-x0'))
        return Number.isNaN(x0) ? ((section()?.clientWidth ?? 0) % PITCH) / 2 - PITCH : x0
      },
    },
    get area() {
      return section()
    },
    get from() {
      return own('--g9-accent') || current.value.accent
    },
    get to() {
      return own('--g9-accent-far') || current.value.accent
    },
    landing() {
      const box = options.page.value?.querySelector('.k2-wordmark-mark')?.getBoundingClientRect()
      if (!box) return null
      const width = box.width * DRAWING
      return { x: box.left + (box.width - width) / 2, y: box.top, width, height: box.height }
    },
  }

  // On a wide window the list stays usable beside the opening, and closing it gives the opening its room.
  function measure() {
    inset.value = Math.max(0, Math.round(options.page.value?.getBoundingClientRect().left ?? 0))
  }

  function open() {
    clearTimeout(timer)
    timer = window.setTimeout(() => (holding.value = false), ENTRANCE_MS)
  }

  function done() {
    on.value = false
    landed.value = true
  }

  function replay() {
    clearTimeout(timer)
    scrollTo({ top: 0, behavior: 'instant' })
    measure()
    take.value++
    landed.value = false
    on.value = true
  }

  onMounted(() => {
    measure()
    observer = new ResizeObserver(measure)
    if (options.page.value) observer.observe(options.page.value)
  })
  onBeforeUnmount(() => {
    clearTimeout(timer)
    observer?.disconnect()
  })

  return { on, landed, holding, take, inset, scene, open, done, replay }
}
