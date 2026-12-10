<!-- @studio-id 7vpfk2tnfyymrj6y -->
<!-- @studio-state dv9qj897y1269g67 Sent back -->
<!-- @studio-state dbvgx46dapn75ga5 Sent back · Spanish -->
<!-- @studio-state 3n48azvq187amn2g Feedback only -->
<!-- @studio-state 7cqay7x6an7h2pb2 Feedback only · Spanish -->
<!-- @studio-state 2a0y263zzwn4kvpn Today -->
<!-- @studio-state srxmzk28qsebhfxh Today · Spanish -->
<script setup lang="ts">
import Notes from './_parts/Notes.vue'
import NotificationScreen from './_parts/NotificationScreen.vue'
import type { NotifKind } from './_parts/people'

// What the learner receives when work is sent back, in the app and by email, next to the notification for feedback
// alone and prod's for comparison.
withDefaults(defineProps<{ kind?: NotifKind; lines?: string[] }>(), { kind: 'sentback', lines: () => [] })
</script>

<script lang="ts">
import { LEARNER, sampleFor } from './_parts/people'

export const system = { shell: true, user: LEARNER, sample: sampleFor('sentback', 'en') }

const SENT = {
  kind: 'sentback',
  lines: [
    'A notification of its own. In the app: “{name} sent back your task”, then task · program. The email subject is the same line; the button is View feedback.',
  ],
}
const FEEDBACK = {
  kind: 'feedback',
  lines: ['Feedback without a send-back: “{name} gave feedback on your task”. The email body is drafted here; the doc gives only the event line.'],
}
const TODAY = { kind: 'today', lines: ['Prod today, for comparison: the same notification for every piece of feedback.'] }

export const states = [
  { title: 'Sent back', props: SENT },
  { title: 'Sent back · Spanish', props: SENT, system: { locale: 'es', sample: sampleFor('sentback', 'es') } },
  { title: 'Feedback only', props: FEEDBACK, system: { sample: sampleFor('feedback', 'en') } },
  { title: 'Feedback only · Spanish', props: FEEDBACK, system: { locale: 'es', sample: sampleFor('feedback', 'es') } },
  { title: 'Today', props: TODAY, system: { sample: sampleFor('today', 'en') } },
  { title: 'Today · Spanish', props: TODAY, system: { locale: 'es', sample: sampleFor('today', 'es') } },
]
</script>

<template>
  <NotificationScreen :key="kind" :kind="kind" />
  <Notes view="notify" :title="kind === 'today' ? 'Today' : 'Notification'" :lines="lines" />
</template>
