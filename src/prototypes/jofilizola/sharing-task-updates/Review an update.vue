<!-- @studio-id zgrnjyv9n94qc687 -->
<!-- @studio-state k2zjvy0a8k7xt3b0 Work in progress -->
<!-- @studio-state 9vp62dv6kk78319q Work in progress · Spanish -->
<!-- @studio-state pg2xaz45xevt8yjy Submitted for completion -->
<!-- @studio-state p2e3a5k4g4wcz9c2 Submitted for completion · Spanish -->
<!-- @studio-state 0mh124d0t4wxabq4 After sending back -->
<!-- @studio-state 52fq1jh3w8f7908j After sending back · Spanish -->
<script setup lang="ts">
import Notes from './_parts/Notes.vue'
import ReviewScreen from './_parts/ReviewScreen.vue'
import { useView, type State } from './_parts/useSharing'

// The facilitator's side. Work in progress gets Send feedback, which never changes the status. A submission for
// completion gets Send back or Approve; sending back needs feedback.
const props = defineProps<{ preset?: Partial<State>; lines?: string[] }>()
useView(props.preset, useI18n().locale)
</script>

<script lang="ts">
import { FACILITATOR, sampleFor } from './_parts/people'
import { EARLIER, POSTED, PROGRESS } from './_parts/useSharing'

export const system = { shell: true, user: FACILITATOR, sample: sampleFor(null, 'en') }

const ANSWERED = { ...PROGRESS, replies: [{ id: 31, kind: 'feedback', day: 8, msg: 'progressReply' }] }
const FINAL = { ...POSTED, id: 4, day: 9 }
const WIP = {
  preset: { status: 'inprogress', updates: [EARLIER, PROGRESS] },
  lines: ['Work in progress with a question. The only button is Send feedback; the status stays In progress.'],
}
const SUBMITTED = {
  preset: { status: 'inreview', updates: [EARLIER, ANSWERED, FINAL] },
  lines: [
    'Submitted for completion: Approve, or Send back with feedback. Try Send back with the field empty.',
    'The learner posted it on the feed; the facilitator sees that but can’t change it.',
  ],
}
const AFTER = {
  preset: { status: 'sentback', updates: [EARLIER, ANSWERED, { ...FINAL, replies: [{ id: 41, kind: 'sentback', day: 9, msg: 'sendBack' }] }] },
  lines: ['After sending back: the status is Sent back and the facilitator waits for the learner. Feedback can still be sent.'],
}

export const states = [
  { title: 'Work in progress', props: WIP },
  { title: 'Work in progress · Spanish', props: WIP, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'Submitted for completion', props: SUBMITTED },
  { title: 'Submitted for completion · Spanish', props: SUBMITTED, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'After sending back', props: AFTER },
  { title: 'After sending back · Spanish', props: AFTER, system: { locale: 'es', sample: sampleFor(null, 'es') } },
]
</script>

<template>
  <ReviewScreen />
  <Notes view="review" title="Review an update" :lines="lines ?? []" />
</template>
