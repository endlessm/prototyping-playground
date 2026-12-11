<script setup lang="ts">
import type { ViewVersion } from '../../../../tooling/manifest/versions'

// A version's direction on its card: a small button that opens the text in
// a popover, so it reads by keyboard and touch as well as by hovering.
// Read-only; whoever may change the prototype edits it from the open card.
const props = defineProps<{ version: ViewVersion }>()
const { t } = useI18n()
const title = computed(() =>
  t('versions.directionFrom', { name: props.version.name }),
)
const label = computed(() =>
  t('versions.directionNote', {
    name: props.version.name,
    direction: props.version.direction,
  }),
)
</script>

<template>
  <UPopover :content="{ side: 'top', align: 'start', sideOffset: 6 }">
    <UButton
      size="xs"
      color="neutral"
      variant="ghost"
      icon="i-lucide-sticky-note"
      :aria-label="label"
      class="shrink-0"
    />
    <template #content>
      <div :aria-label="title" class="flex w-72 flex-col gap-1 p-3 text-xs">
        <p class="font-medium text-highlighted">{{ title }}</p>
        <p class="whitespace-pre-line text-default">{{ version.direction }}</p>
      </div>
    </template>
  </UPopover>
</template>
