import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  type InjectionKey,
  type Ref,
} from 'vue'

// Whether a section is on screen and whether motion is allowed. The builder shows up to 11 sections at once, so
// every moving part stops while its section is off screen, and none moves under reduced motion.
export interface SectionMotion {
  onScreen: Ref<boolean>
  reduced: Ref<boolean>
  // On screen and motion allowed: only then may anything move.
  running: Ref<boolean>
}

const key: InjectionKey<SectionMotion> = Symbol('kit-section-motion')

const query = '(prefers-reduced-motion: reduce)'

// The person's reduced motion setting, kept current.
export function useReducedMotion() {
  const reduced = ref(
    typeof matchMedia === 'function' && matchMedia(query).matches,
  )
  let list: MediaQueryList | undefined
  const change = (event: MediaQueryListEvent) => (reduced.value = event.matches)
  onMounted(() => {
    list = matchMedia(query)
    reduced.value = list.matches
    list.addEventListener('change', change)
  })
  onBeforeUnmount(() => list?.removeEventListener('change', change))
  return reduced
}

// Watches one element. KitSection calls it for its root; call it yourself only for an element outside a KitSection.
export function useSectionMotion(
  target: Ref<HTMLElement | undefined>,
  margin = '80px',
): SectionMotion {
  const onScreen = ref(false)
  const reduced = useReducedMotion()
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    if (!target.value) return
    // A section can mount on screen and be pushed down in the same frame: the last record is the current one.
    observer = new IntersectionObserver(
      (entries) => (onScreen.value = Boolean(entries.at(-1)?.isIntersecting)),
      { rootMargin: margin },
    )
    observer.observe(target.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return {
    onScreen,
    reduced,
    running: computed(() => onScreen.value && !reduced.value),
  }
}

export function provideSectionMotion(motion: SectionMotion) {
  provide(key, motion)
}

// Inside a KitSection: the section's state. Outside one, motion follows only the reduced motion setting.
export function useSection(): SectionMotion {
  const motion = inject(key, null)
  if (motion) return motion
  const reduced = useReducedMotion()
  return {
    onScreen: ref(true),
    reduced,
    running: computed(() => !reduced.value),
  }
}
