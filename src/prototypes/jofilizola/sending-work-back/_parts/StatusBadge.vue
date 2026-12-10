<script setup lang="ts">
import { computed } from 'vue'
import type { BadgeProps } from '@nuxt/ui'
import { NEW_FEEDBACK, STATUS, TODAY, type Lang, type Status } from './copy'

// One lookup from a status id to its badge, the same for learners and leaders, as a soft badge (App conventions,
// Colour, "Status lookups"). Waiting on the learner is warning, waiting on the reviewer info, done success.
// "New feedback" is the badge for feedback that didn't change the status; "today" shows prod's labels.
const props = defineProps<{ status: Status | 'newfeedback'; lang: Lang; today?: boolean }>()

const BADGE: Record<Status | 'newfeedback', { color: BadgeProps['color']; icon: string }> = {
  inprogress: { color: 'neutral', icon: 'i-lucide-pencil-line' },
  needhelp: { color: 'warning', icon: 'i-lucide-life-buoy' },
  inreview: { color: 'info', icon: 'i-lucide-hourglass' },
  sentback: { color: 'warning', icon: 'i-lucide-undo-2' },
  complete: { color: 'success', icon: 'i-lucide-check' },
  newfeedback: { color: 'info', icon: 'i-lucide-message-circle' },
}
const FALLBACK = { color: 'neutral' as const, icon: 'i-lucide-circle' }
const badge = computed(() => BADGE[props.status] ?? FALLBACK)
const label = computed(() => {
  if (props.status === 'newfeedback') return props.today ? TODAY.chip[props.lang] : NEW_FEEDBACK[props.lang]
  if (props.today && props.status === 'inprogress') return TODAY.inprogress[props.lang]
  if (props.today && props.status === 'inreview') return TODAY.inreview[props.lang]
  return STATUS[props.status]?.[props.lang] ?? props.status
})
</script>

<template>
  <UBadge :color="badge.color" variant="soft" :icon="badge.icon" :label="label" />
</template>
