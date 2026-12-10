<script setup lang="ts">
import type { OpenArtifact } from '../composables/usePrototype'
import { useVersionSteps, versionAddress } from '../composables/useVersionSteps'

// In a versioned view's top bar: Newer version and Older version, which
// open the next version either side of the open one, and the switch that
// shows or hides the Versions strip (`shown`).
const props = defineProps<{ prototypeId: string; artifact: OpenArtifact }>()
const shown = defineModel<boolean>('shown', { required: true })
const { t } = useI18n()
const { newer, older } = useVersionSteps(() => props.artifact)

async function open(id: string | undefined) {
  if (id) await navigateTo(versionAddress(props.prototypeId, id))
}
function toggle() {
  shown.value = !shown.value
}
</script>

<template>
  <div class="flex shrink-0 items-center gap-0.5">
    <UTooltip :text="t('versions.newer')">
      <UButton
        size="xs"
        color="neutral"
        variant="ghost"
        icon="i-lucide-chevron-left"
        :aria-label="t('versions.newer')"
        :disabled="!newer"
        @click="open(newer?.id)"
      />
    </UTooltip>
    <UTooltip :text="t('versions.older')">
      <UButton
        size="xs"
        color="neutral"
        variant="ghost"
        icon="i-lucide-chevron-right"
        :aria-label="t('versions.older')"
        :disabled="!older"
        @click="open(older?.id)"
      />
    </UTooltip>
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
  </div>
</template>
