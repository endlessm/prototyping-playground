<script setup lang="ts">
import { useVersionCompare } from '../composables/useVersionCompare'

// Compare, on the open version's card: splits the stage between the open
// version and another one. While comparing, the strip turns a card's click
// into choosing its version for the second frame.
const { t } = useI18n()
const compare = useVersionCompare()

const label = computed(() =>
  compare?.on.value ? t('versions.compareChoose') : t('versions.compare'),
)
</script>

<template>
  <span v-if="compare?.available.value" class="flex shrink-0">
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
