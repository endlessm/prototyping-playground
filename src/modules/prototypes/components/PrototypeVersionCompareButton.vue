<script setup lang="ts">
import type { OpenArtifact } from '../composables/usePrototype'
import { useVersionCompare } from '../composables/useVersionCompare'
import { useVersionSteps } from '../composables/useVersionSteps'

// Compare, on the open version's card: splits the stage between the open
// version and another one. While comparing, a card in the strip puts its
// version in the second frame instead of opening it; a click with a
// modifier key still opens it, in a new tab or window.
const props = defineProps<{ artifact: OpenArtifact }>()
const { t } = useI18n()
const compare = useVersionCompare()
const { view, current } = useVersionSteps(() => props.artifact)

const root = useTemplateRef<HTMLElement>('root')
const strip = computed(() => root.value?.closest('section') ?? undefined)
useEventListener(
  strip,
  'click',
  (event: MouseEvent) => {
    if (!compare?.on.value || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const card = (event.target as Element | null)
      ?.closest('[data-version] a')
      ?.closest('[data-version]')
    const name = card?.getAttribute('data-version')
    const version = view.value?.versions.find(
      (version) => version.name === name,
    )
    if (!version || version.id === current.value) return
    event.preventDefault()
    event.stopPropagation()
    compare.choose(version.id)
  },
  { capture: true },
)

const label = computed(() =>
  compare?.on.value ? t('versions.compareChoose') : t('versions.compare'),
)
</script>

<template>
  <span v-if="compare?.available.value" ref="root" class="flex shrink-0">
    <UTooltip :text="label">
      <UButton
        size="xs"
        color="neutral"
        :variant="compare.on.value ? 'soft' : 'ghost'"
        icon="i-lucide-columns-2"
        :aria-label="t('versions.compare')"
        :aria-pressed="compare.on.value"
        @click="compare.toggle()"
      />
    </UTooltip>
  </span>
</template>
