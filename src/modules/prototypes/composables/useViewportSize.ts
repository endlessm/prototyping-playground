import type { InjectionKey, Ref } from 'vue'
import {
  formatViewport,
  parseViewport,
  sameViewport,
  type ViewportSize,
} from '../utils/viewportSize'

export interface ViewportSizeOwner {
  /** The size the views show now, or null for Fit to window. */
  shown: Readonly<Ref<ViewportSize | null>>
  /** How much the page's own view is shrunk, 1 when it isn't. */
  scale: Readonly<Ref<number>>
  /** The room inside the stage's margins, or null before it is measured. */
  room: Readonly<Ref<ViewportSize | null>>
  /**
   * Where focus goes when what held it, an edge or the ×, goes away with
   * the size.
   */
  button: Readonly<Ref<HTMLElement | null>>
  setButton: (element: HTMLElement | null) => void
  /** Shows a size without asking for it, such as during a drag. */
  preview: (size: ViewportSize | null) => void
  /** Drops a preview: the views show the size asked for again. */
  cancel: () => void
  /** Asks for a size: the views show it at once and the address follows. */
  set: (size: ViewportSize | null) => void
}

/** What the page's own stage reports to the owner. */
export interface ViewportReport {
  scale: Ref<number>
  room: Ref<ViewportSize | null>
}

const OWNER: InjectionKey<ViewportSizeOwner> = Symbol('viewport-size')
const SCALE: InjectionKey<ViewportReport | null> = Symbol('viewport-scale')

/**
 * The artifact page's viewport size: one per page, so another prototype
 * (another page) starts from its own address.
 *
 * The size the person last asked for is the truth, and the address follows
 * it. Every control reads that size, so nothing waits for the router:
 * Rotate turns a width typed a moment ago, a release keeps its size, and a
 * move to another artifact of the prototype, whatever caused it, carries
 * the latest size. Only an address that brings a size of its own when the
 * artifact changes replaces it.
 */
export function provideViewportSize() {
  const route = useRoute()
  const router = useRouter()
  const prototype = route.params.prototypeId
  const wanted = shallowRef(parseViewport(route.query.viewport))
  const live = shallowRef<{ size: ViewportSize | null } | null>(null)
  const shown = computed(() => (live.value ? live.value.size : wanted.value))
  const scale = ref(1)
  const room = shallowRef<ViewportSize | null>(null)
  const button = shallowRef<HTMLElement | null>(null)

  // The address is written only between navigations: a write started while
  // another one is under way would cancel it, so it waits and lands on
  // wherever that one arrives.
  let moving: unknown = null
  const stops = [
    router.beforeEach((to) => {
      moving = to
    }),
    router.afterEach((to) => {
      if (moving === to) moving = null
      void nextTick(follow)
    }),
    router.onError(() => {
      moving = null
      void nextTick(follow)
    }),
  ]
  let later: ReturnType<typeof setTimeout> | undefined
  onScopeDispose(() => {
    for (const stop of stops) stop()
    clearTimeout(later)
  })

  function follow() {
    const current = router.currentRoute.value
    if (moving || current.params.prototypeId !== prototype) return
    if (!current.params.artifactId) return
    const size = wanted.value
    if (sameViewport(parseViewport(current.query.viewport), size)) return
    const query = { ...current.query }
    if (size) query.viewport = formatViewport(size)
    else delete query.viewport
    router
      .replace({ path: current.path, query, hash: current.hash })
      .catch(() => {})
  }
  // A click that also takes focus from a field asks for a size and starts a
  // navigation in the same moment, in either order: the write waits a task,
  // by when the router has said whether it is moving.
  function schedule() {
    clearTimeout(later)
    later = setTimeout(follow, 0)
  }

  watch(
    () => [route.params.artifactId, route.query.viewport] as const,
    ([artifact, given], [before, left]) => {
      // A size of the destination's own, rather than one copied along from
      // the address it left.
      if (artifact !== before && given !== undefined && given !== left)
        wanted.value = parseViewport(given)
      schedule()
    },
  )

  const owner: ViewportSizeOwner = {
    shown,
    scale,
    room,
    button,
    setButton(element) {
      button.value = element
    },
    preview(size) {
      live.value = { size }
    },
    cancel() {
      live.value = null
    },
    set(size) {
      wanted.value = size
      live.value = null
      schedule()
    },
  }
  provide(OWNER, owner)
  provide(SCALE, { scale, room })
  return owner
}

/** The page's viewport size, or null outside an artifact page. */
export const useViewportSize = () => inject(OWNER, null)

/**
 * Where a stage reports its scale and room. A frame that isn't the page's
 * own view, such as Compare's second one, gives its children a place that
 * reports nowhere.
 */
export function provideViewportScale(report: ViewportReport | null) {
  provide(SCALE, report)
}
export const useViewportScaleReport = () => inject(SCALE, null)
