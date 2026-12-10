<!-- @studio-id 9jw9sps817ntnh8a -->
<!-- @studio-state fq2arcrfvzqzxxx8 Sent back -->
<!-- @studio-state fznk48t4f051p57c Sent back · Spanish -->
<!-- @studio-state h4thst59xbvq1zzf Feedback only -->
<!-- @studio-state 464y8thxvk32dq01 Feedback only · Spanish -->
<script setup lang="ts">
import Notes from './_parts/Notes.vue'
import NotificationScreen from './_parts/NotificationScreen.vue'
import type { NotifKind } from './_parts/people'

// What the learner receives when work is sent back, in the app and by email, next to the notification for feedback
// alone.
withDefaults(defineProps<{ kind?: NotifKind; lines?: string[] }>(), { kind: 'sentback', lines: () => [] })
</script>

<script lang="ts">
import { LEARNER, sampleFor } from './_parts/people'

export const system = { shell: true, user: LEARNER, sample: sampleFor('sentback', 'en') }

const SENT = {
  kind: 'sentback',
  lines: ['A notification of its own. In the app: “{name} sent back your task”, then task · program. The email subject is the same line; the button is View feedback.'],
}
const FEEDBACK = {
  kind: 'feedback',
  lines: ['Feedback without a send-back: “{name} gave feedback on your task”. The email body is drafted here; the doc gives only the event line.'],
}

export const states = [
  { title: 'Sent back', props: SENT },
  { title: 'Sent back · Spanish', props: SENT, system: { locale: 'es', sample: sampleFor('sentback', 'es') } },
  { title: 'Feedback only', props: FEEDBACK, system: { sample: sampleFor('feedback', 'en') } },
  { title: 'Feedback only · Spanish', props: FEEDBACK, system: { locale: 'es', sample: sampleFor('feedback', 'es') } },
]
</script>

<template>
  <NotificationScreen :key="kind" :kind="kind" />
  <Notes view="notify" title="Notification" :lines="lines" />
</template>
