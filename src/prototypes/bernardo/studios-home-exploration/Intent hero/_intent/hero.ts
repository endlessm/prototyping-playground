import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { intents, type IntentId, type Offer } from './offers'

// Every measure is a pixel of the 1216px frame, so the hero scales with its stage.
export const u = (pixels: number) => `calc(var(--u) * ${pixels})`

export const pad = (value: number) => String(value).padStart(2, '0')

export function useIntentHero(
  start: IntentId = 'learn',
  lists: Partial<Record<IntentId, Offer[]>> = {},
) {
  const intentId = ref<IntentId>(start)
  const selectedId = ref<string | null>(null)
  // Pieces whose art is out of its place, flying to the spotlight or back.
  const away = reactive(new Set<string>())
  const calm = ref(false)

  const intent = computed(() => intents[intentId.value])
  // An option may show its own list for a choice, such as game covers for Play.
  const offers = computed(() => lists[intentId.value] ?? intent.value.offers)
  const selected = computed(
    () => offers.value.find((offer) => offer.id === selectedId.value) ?? null,
  )

  function choose(id: IntentId) {
    if (id === intentId.value) return
    selectedId.value = null
    away.clear()
    intentId.value = id
  }

  function select(id: string | null) {
    if (id) away.add(id)
    selectedId.value = id
  }

  function returned(id: string) {
    if (selectedId.value !== id) away.delete(id)
  }

  // The intent's own first step: a random skill for Learn, its first offer elsewhere.
  function firstStep() {
    const list = offers.value
    if (intentId.value !== 'learn') return list[0]!.id
    const others = list.filter((offer) => offer.id !== selectedId.value)
    return others[Math.floor(Math.random() * others.length)]!.id
  }

  function onKey(event: KeyboardEvent) {
    if (event.key === 'Escape' && selectedId.value) select(null)
  }

  onMounted(() => {
    calm.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.addEventListener('keydown', onKey)
  })
  onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

  return {
    intentId,
    intent,
    offers,
    selected,
    away,
    calm,
    choose,
    select,
    returned,
    firstStep,
  }
}
