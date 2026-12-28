import type { InjectionKey, Ref } from 'vue'
import {
  formatViewport,
  parseViewport,
  sameViewport,
  type ViewportSize,
} from '../utils/viewportSize'

// The artifact page owns the viewport size: one per page, so another
// prototype (another page) starts at Fit to window. The address holds it;
// `shown` can run ahead of the address while a drag is under way, and the
// address is written once, when it ends.
export interface ViewportSizeOwner {
  /** The size the views show now, or null for Fit to window. */
  shown: Readonly<Ref<ViewportSize | null>>
  /** The size in the address. */
  address: Readonly<Ref<ViewportSize | null>>
  /** How much the page's own view is shrunk, 1 when it isn't. */
  scale: Readonly<Ref<number>>
  /** Shows a size without writing the address, such as during a drag. */
  preview: (size: ViewportSize | null) => void
  /** Shows a size and writes it to the address, replacing the entry. */
  set: (size: ViewportSize | null) => Promise<void>
}

const OWNER: InjectionKey<ViewportSizeOwner> = Symbol('viewport-size')
const SCALE: InjectionKey<Ref<number> | null> = Symbol('viewport-scale')

/**
 * The artifact page's viewport size. Moving to another artifact of the
 * prototype carries the size whatever caused the move (the file tree, a
 * version's card, a link in the view, a comment): when the new address has
 * no size of its own, the last one is written into it. A size the person
 * removes stays removed.
 */
export function provideViewportSize() {
  const route = useRoute()
  const router = useRouter()
  const artifact = computed(() => route.params.artifactId as string | undefined)
  const given = computed(() => route.query.viewport)
  // The last address's size and the artifact it belonged to.
  const last = shallowRef<{
    size: ViewportSize | null
    artifact: string | undefined
  }>({ size: null, artifact: undefined })

  const address = computed<ViewportSize | null>(() => {
    if (given.value !== undefined) return parseViewport(given.value)
    // On its way into the new address: shown at once, without a frame at
    // Fit to window in between.
    return last.value.artifact !== artifact.value ? last.value.size : null
  })
  const live = shallowRef<{ size: ViewportSize | null } | null>(null)
  const shown = computed(() => (live.value ? live.value.size : address.value))
  const scale = ref(1)

  async function write(size: ViewportSize | null) {
    const query = { ...route.query }
    if (size) query.viewport = formatViewport(size)
    else delete query.viewport
    await router.replace({ path: route.path, query, hash: route.hash })
  }

  watch(
    [artifact, given],
    () => {
      const carried = last.value
      if (
        given.value === undefined &&
        carried.size &&
        carried.artifact !== artifact.value
      ) {
        void write(carried.size)
        return
      }
      last.value = {
        size: parseViewport(given.value),
        artifact: artifact.value,
      }
    },
    { immediate: true },
  )

  const owner: ViewportSizeOwner = {
    shown,
    address,
    scale,
    preview(size) {
      live.value = { size }
    },
    async set(size) {
      live.value = null
      if (!sameViewport(size, address.value) || (!size && given.value))
        await write(size)
    },
  }
  provide(OWNER, owner)
  provide(SCALE, scale)
  return owner
}

/** The page's viewport size, or null outside an artifact page. */
export const useViewportSize = () => inject(OWNER, null)

/**
 * Where a stage reports its scale. A frame that isn't the page's own view,
 * such as Compare's second one, gives its children a place that reports
 * nowhere.
 */
export function provideViewportScale(scale: Ref<number> | null) {
  provide(SCALE, scale)
}
export const useViewportScaleReport = () => inject(SCALE, null)
