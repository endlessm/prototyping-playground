<script setup lang="ts">
import type { VersionStatus } from '../../../../tooling/manifest/versions'

// A version's status as a small mark with a tooltip: an empty circle for in
// the running, a struck circle for rejected, and for picked a filled disc
// with a check, so the winner stands apart from the Pick button's outline.
const props = defineProps<{ status: VersionStatus }>()
const { t } = useI18n()
const label = computed(() => t(`versions.${props.status}`))
</script>

<template>
  <UTooltip :text="label">
    <span role="img" :aria-label="label" class="flex shrink-0">
      <span
        v-if="status === 'picked'"
        class="flex size-3.5 items-center justify-center rounded-full bg-primary text-inverted"
      >
        <UIcon name="i-lucide-check" class="size-2.5" />
      </span>
      <UIcon
        v-else
        :name="
          status === 'rejected' ? 'i-lucide-circle-slash' : 'i-lucide-circle'
        "
        class="size-3.5 text-muted"
      />
    </span>
  </UTooltip>
</template>
