import { inject, onBeforeUnmount, provide, ref, type InjectionKey, type Ref } from 'vue'

// KitSection names itself after its SectionHeading: the heading takes the section's id, and the section points
// aria-labelledby at it. Without a heading, the section uses its `label`.
const key: InjectionKey<{ id: string; present: Ref<boolean> }> = Symbol('kit-heading')

export function provideHeading(id: string) {
  const present = ref(false)
  provide(key, { id, present })
  return present
}

export function useHeadingId(): string | undefined {
  const section = inject(key, null)
  if (!section) return undefined
  section.present.value = true
  onBeforeUnmount(() => (section.present.value = false))
  return section.id
}
