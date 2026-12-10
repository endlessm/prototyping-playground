<script setup lang="ts">
import { computed } from 'vue'
import type { BadgeProps } from '@nuxt/ui'
import { STATUS_LABEL, type Status } from './data'

// One typed lookup from a task's status to its badge, with a neutral fallback, shown as a soft badge (App
// conventions, Colour, "Status lookups"). Waiting on someone is warning, approved is success, the rest neutral or info.
const props = defineProps<{ status: Status }>()
const STATUS_BADGE: Record<Status, { color: BadgeProps['color']; icon: string }> = {
  not_started: { color: 'neutral', icon: 'i-lucide-circle-dashed' },
  in_progress: { color: 'info', icon: 'i-lucide-pencil-line' },
  in_review: { color: 'warning', icon: 'i-lucide-hourglass' },
  changes_requested: { color: 'warning', icon: 'i-lucide-undo-2' },
  approved: { color: 'success', icon: 'i-lucide-check' },
}
const FALLBACK: { color: BadgeProps['color']; icon: string } = { color: 'neutral', icon: 'i-lucide-circle' }
const badge = computed(() => STATUS_BADGE[props.status] ?? FALLBACK)
</script>

<template>
  <UBadge :color="badge.color" variant="soft" :icon="badge.icon" :label="STATUS_LABEL[status] ?? status" />
</template>
