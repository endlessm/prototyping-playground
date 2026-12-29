<script setup lang="ts">
// In a versioned view's top bar: the switch that shows or hides the
// Versions strip (`shown`). The strip's cards, and their arrow keys, are the
// way to step through the versions.
const shown = defineModel<boolean>('shown', { required: true })
const { t } = useI18n()

function toggle() {
  shown.value = !shown.value
}
</script>

<template>
  <UTooltip :text="shown ? t('versions.hide') : t('versions.show')">
    <UButton
      size="xs"
      color="neutral"
      variant="ghost"
      :icon="
        shown ? 'i-lucide-panel-bottom-close' : 'i-lucide-panel-bottom-open'
      "
      :aria-label="shown ? t('versions.hide') : t('versions.show')"
      @click="toggle"
    />
  </UTooltip>
</template>
