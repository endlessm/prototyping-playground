<script setup lang="ts">
import type { VersionStatus } from '../../../../tooling/manifest/versions'

// A version's status as a small mark: an empty circle for in the running, a
// muted struck circle for rejected, and for picked a filled disc with a check
// in the accent, so the winner stands apart from the Pick button's outline.
// The cards and the filter toggles share it, so the marks read as one set.
// On a card it names itself with a tooltip; `decorative` hides it where a
// label beside it already says the status.
const props = defineProps<{ status: VersionStatus; decorative?: boolean }>()
const { t } = useI18n()
const label = computed(() => t(`versions.${props.status}`))
</script>

<template>
  <UTooltip :text="label" :disabled="decorative">
    <span
      :role="decorative ? undefined : 'img'"
      :aria-label="decorative ? undefined : label"
      :aria-hidden="decorative || undefined"
      :data-version-mark="status"
      class="flex shrink-0"
    >
      <span
        v-if="status === 'picked'"
        class="flex size-3.5 items-center justify-center rounded-full bg-info text-inverted"
      >
        <UIcon name="i-lucide-check" class="size-2.5" />
      </span>
      <UIcon
        v-else-if="status === 'rejected'"
        name="i-lucide-circle-slash"
        class="size-3.5 text-dimmed"
      />
      <UIcon v-else name="i-lucide-circle" class="size-3.5 text-muted" />
    </span>
  </UTooltip>
</template>
