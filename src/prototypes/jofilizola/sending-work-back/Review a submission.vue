<!-- @studio-id rnvry69e6rgc9p27 -->
<!-- @studio-state ert0x0jeccx9j4fn Submission -->
<!-- @studio-state qf491vtkb3s4f9n7 Submission · Spanish -->
<!-- @studio-state d7a733hwdgecgcx1 Help request -->
<!-- @studio-state g495j6tqy4c704ry Help request · Spanish -->
<!-- @studio-state 9qwbmffdm3y36ane After sending back -->
<!-- @studio-state hk1xmvca8wdxhj5v After sending back · Spanish -->
<!-- @studio-state jj5m4jhxy62r5602 Today -->
<!-- @studio-state mztj8a3xqsz977az Today · Spanish -->
<!-- @studio-state h4zh24f3z55ww3b3 Work in progress -->
<!-- @studio-state tvexjftz8082rbpx Work in progress · Spanish -->
<script setup lang="ts">
import Notes from './_parts/Notes.vue'
import ReviewScreen from './_parts/ReviewScreen.vue'
import type { Scenario } from './_parts/useTask'

// The reviewer's side. On a submission: Send back or Approve, each with its own confirmation. On anything else:
// Send feedback, which never changes the status. Today: Back, Feedback and Approve.
withDefaults(defineProps<{ scenario?: Scenario; today?: boolean; lines?: string[] }>(), { scenario: 'submitted', lines: () => [] })
</script>

<script lang="ts">
import { FACILITATOR, sampleFor } from './_parts/people'

export const system = { shell: true, user: FACILITATOR, sample: sampleFor(null, 'en') }

const PROGRESS = {
  scenario: 'progress',
  lines: ['Work in progress: Lucía shared progress to get feedback. There’s nothing to approve or send back, so the only button is Send feedback, and the status stays In progress.'],
}
const SUBMISSION = {
  scenario: 'submitted',
  lines: [
    'A submission: the two outcomes are Send back and Approve. Send back needs feedback, sets the status to Sent back, removes the XP and confirms with “Sent back with your feedback.”',
    'Try Send back with the field empty, then with feedback.',
  ],
}
const HELP = {
  scenario: 'help',
  lines: ['A help request: nothing to approve or send back, so the only button is Send feedback (“Feedback sent.”). The status doesn’t change.'],
}
const SENT = {
  scenario: 'sentback',
  lines: ['After sending back: the history shows the Sent back event and the XP change; the reviewer can still send feedback.'],
}
const TODAY = {
  scenario: 'submitted',
  today: true,
  lines: ['Prod today, for comparison. Feedback on this submission sends it back silently: try it and watch the status.'],
}

export const states = [
  { title: 'Work in progress', props: PROGRESS },
  { title: 'Work in progress · Spanish', props: PROGRESS, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'Submission', props: SUBMISSION },
  { title: 'Submission · Spanish', props: SUBMISSION, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'Help request', props: HELP },
  { title: 'Help request · Spanish', props: HELP, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'After sending back', props: SENT },
  { title: 'After sending back · Spanish', props: SENT, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'Today', props: TODAY },
  { title: 'Today · Spanish', props: TODAY, system: { locale: 'es', sample: sampleFor(null, 'es') } },
]
</script>

<template>
  <ReviewScreen :key="`${scenario}-${today}`" :scenario="scenario" :today="today" />
  <Notes view="review" :title="today ? 'Today' : 'Reviewer'" :lines="lines" />
</template>
