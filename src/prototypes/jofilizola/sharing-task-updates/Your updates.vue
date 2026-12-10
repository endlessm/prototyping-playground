<!-- @studio-id h4d361mgpnptr8sa -->
<!-- @studio-state pz0vbh3m9f2jvw4a Posted on the feed -->
<!-- @studio-state e5ey54z05zn11grx Posted on the feed · Spanish -->
<!-- @studio-state d6whc40jat6qevxb Only facilitators -->
<!-- @studio-state faw6a8xm03ghs4hg Only facilitators · Spanish -->
<!-- @studio-state p8qq9zh9006q2m8z New feedback -->
<!-- @studio-state xm41cgj7k3jcb3pp New feedback · Spanish -->
<!-- @studio-state 5zhce56pxe397ak1 Sent back -->
<!-- @studio-state x1pwx985p8b29904 Sent back · Spanish -->
<!-- @studio-state qat18cw90680yx90 Completed -->
<!-- @studio-state a37v7qfjsjef0b39 Completed · Spanish -->
<script setup lang="ts">
import LearnerScreen from './_parts/LearnerScreen.vue'
import Notes from './_parts/Notes.vue'
import { useView, type State } from './_parts/useSharing'

// The task's Updates tab after sending, as the learner sees it. The status is on the task; each update says who sees
// it and can be taken off the feed or posted later; the facilitator's answers sit on the update they answer.
const props = defineProps<{ preset?: Partial<State>; lines?: string[] }>()
useView(props.preset, useI18n().locale)
</script>

<script lang="ts">
import { LEARNER, sampleFor } from './_parts/people'
import { EARLIER, POSTED, PROGRESS } from './_parts/useSharing'

export const system = { shell: true, user: LEARNER, sample: sampleFor(null, 'en') }

const KEPT = { ...POSTED, posted: false, reactions: 0 }
const ON_FEED = {
  preset: { status: 'inreview', updates: [EARLIER, POSTED] },
  lines: ['Submitted for completion and posted on the feed; the earlier work in progress isn’t. Each update can be changed on its own.'],
}
const ONLY = {
  preset: { status: 'inreview', updates: [EARLIER, KEPT] },
  lines: ['Nothing is on the feed. “Post on the feed” shares one update later.'],
}
const FEEDBACK = {
  preset: { status: 'inprogress', updates: [EARLIER, { ...PROGRESS, replies: [{ id: 31, kind: 'feedback', day: 9, msg: 'progressReply', unread: true }] }] },
  lines: ['Feedback on work in progress: the status stays In progress, and the list and the task say New feedback.'],
}
const SENT_BACK = {
  preset: { status: 'sentback', updates: [EARLIER, { ...KEPT, replies: [{ id: 21, kind: 'sentback', day: 9, msg: 'sendBack', unread: true }] }] },
  lines: [
    'Sent back: the status says so, the banner says who sent it back and what to do, and the feedback sits on the submission.',
    'Submit again from the banner. The bell holds the notification.',
  ],
}
const DONE = {
  preset: { status: 'complete', updates: [EARLIER, { ...POSTED, replies: [{ id: 21, kind: 'approved', day: 9, unread: true }] }] },
  lines: ['Approved: the task is Completed and there’s nothing more to send.'],
}

export const states = [
  { title: 'Posted on the feed', props: ON_FEED },
  { title: 'Posted on the feed · Spanish', props: ON_FEED, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'Only facilitators', props: ONLY },
  { title: 'Only facilitators · Spanish', props: ONLY, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'New feedback', props: FEEDBACK, system: { sample: sampleFor('feedback', 'en') } },
  { title: 'New feedback · Spanish', props: FEEDBACK, system: { locale: 'es', sample: sampleFor('feedback', 'es') } },
  { title: 'Sent back', props: SENT_BACK, system: { sample: sampleFor('sentback', 'en') } },
  { title: 'Sent back · Spanish', props: SENT_BACK, system: { locale: 'es', sample: sampleFor('sentback', 'es') } },
  { title: 'Completed', props: DONE },
  { title: 'Completed · Spanish', props: DONE, system: { locale: 'es', sample: sampleFor(null, 'es') } },
]
</script>

<template>
  <LearnerScreen />
  <Notes view="learner" title="Your updates" :lines="lines ?? []" />
</template>
