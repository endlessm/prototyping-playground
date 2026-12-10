<!-- @studio-id wzhzsmjgrkjnjc0g -->
<!-- @studio-state 22mpnew293e9x368 Sent back -->
<!-- @studio-state ndksje2kf9swk9ma Sent back · Spanish -->
<!-- @studio-state t6f6c10ywwazay73 New feedback -->
<!-- @studio-state xr9bx3zvcwen03tb New feedback · Spanish -->
<!-- @studio-state rtfmaxj4vvjdgm8g Today -->
<!-- @studio-state 1w6fmertwp395b37 Today · Spanish -->
<!-- @studio-state f611gfr3ar72h5d0 Work in progress -->
<!-- @studio-state kvdbsc2x3ahr9nj1 Work in progress · Spanish -->
<script setup lang="ts">
import LearnerScreen from './_parts/LearnerScreen.vue'
import Notes from './_parts/Notes.vue'
import type { Scenario } from './_parts/useTask'

// The learner's side: Sent back is a status of its own, the same word leaders see, with a banner that says what to do
// and what happened to the XP. Feedback without a change of status shows as New feedback.
withDefaults(defineProps<{ scenario?: Scenario; lines?: string[] }>(), { scenario: 'sentback', lines: () => [] })
</script>

<script lang="ts">
import { LEARNER, sampleFor } from './_parts/people'

export const system = { shell: true, user: LEARNER, sample: sampleFor('sentback', 'en') }

const SENT = {
  scenario: 'sentback',
  lines: [
    'Sent back: the list and the task say Sent back, the banner says who sent it back and what to do, and the XP lines show it was removed (an open question).',
    'Submit again from the banner: the status becomes Submitted for completion and the XP comes back. The bell holds the notification.',
  ],
}
const PROGRESS = {
  scenario: 'progressFeedback',
  lines: [
    'Feedback on work in progress: the status stays In progress, so the list and the task show New feedback.',
    'Add an update starts on Share progress. Try Submit for completion to see the toast and the XP.',
  ],
}
const FEEDBACK = {
  scenario: 'feedback',
  lines: ['Feedback on a help request: the status doesn’t change, so the list shows New feedback.'],
}
const TODAY = {
  scenario: 'today',
  lines: ['Prod today, for comparison: the same send-back reads as Feedback, and the XP disappears without a word.'],
}

export const states = [
  { title: 'Sent back', props: SENT },
  { title: 'Sent back · Spanish', props: SENT, system: { locale: 'es', sample: sampleFor('sentback', 'es') } },
  { title: 'Work in progress', props: PROGRESS, system: { sample: sampleFor('feedback', 'en') } },
  { title: 'Work in progress · Spanish', props: PROGRESS, system: { locale: 'es', sample: sampleFor('feedback', 'es') } },
  { title: 'New feedback', props: FEEDBACK, system: { sample: sampleFor('feedback', 'en') } },
  { title: 'New feedback · Spanish', props: FEEDBACK, system: { locale: 'es', sample: sampleFor('feedback', 'es') } },
  { title: 'Today', props: TODAY, system: { sample: sampleFor('today', 'en') } },
  { title: 'Today · Spanish', props: TODAY, system: { locale: 'es', sample: sampleFor('today', 'es') } },
]
</script>

<template>
  <LearnerScreen :key="scenario" :scenario="scenario" />
  <Notes view="learner" :title="scenario === 'today' ? 'Today' : 'Learner'" :lines="lines" />
</template>
