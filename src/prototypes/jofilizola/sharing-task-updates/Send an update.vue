<!-- @studio-id 9xc732c5tanpx4s6 -->
<!-- @studio-state r9c6026csq6mm1n3 Sharing progress -->
<!-- @studio-state nj80mcs4a1gj2vw0 Sharing progress · Spanish -->
<!-- @studio-state 5pw5ybspdkgvhc9k Submitting for completion -->
<!-- @studio-state 0tvpts740ttceqjg Submitting for completion · Spanish -->
<script setup lang="ts">
import LearnerScreen from './_parts/LearnerScreen.vue'
import Notes from './_parts/Notes.vue'
import { useView, type Kind, type State } from './_parts/useSharing'

// The learner adds an update to a task. The button says what it is: Share progress (work in progress, for
// feedback) or Submit for completion (the finished task, for a facilitator to approve or send back). Either way the
// form has one checkbox, off until the learner turns it on, that posts the update on the cohort's feed too.
const props = defineProps<{ preset?: Partial<State>; sample?: Kind; file?: boolean; lines?: string[] }>()
useView(props.preset, useI18n().locale)
</script>

<script lang="ts">
import { LEARNER, sampleFor } from './_parts/people'
import { EARLIER, PROGRESS } from './_parts/useSharing'

export const system = { shell: true, user: LEARNER, sample: sampleFor(null, 'en') }

const PROGRESSING = {
  preset: {},
  sample: 'progress',
  lines: [
    'Work in progress with a question. Share progress sends it for feedback; the status stays In progress.',
    'The checkbox under the files posts it on the cohort’s feed too. It starts off.',
  ],
}
const FINISHING = {
  preset: { updates: [EARLIER, { ...PROGRESS, replies: [{ id: 31, kind: 'feedback', day: 8, msg: 'progressReply' }] }] },
  sample: 'final',
  file: true,
  lines: ['The finished task. Submit for completion sets the status to Submitted for completion, and the facilitator approves it or sends it back.'],
}

export const states = [
  { title: 'Sharing progress', props: PROGRESSING },
  { title: 'Sharing progress · Spanish', props: PROGRESSING, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'Submitting for completion', props: FINISHING },
  { title: 'Submitting for completion · Spanish', props: FINISHING, system: { locale: 'es', sample: sampleFor(null, 'es') } },
]
</script>

<template>
  <LearnerScreen form :sample="sample" :file="file" />
  <Notes view="learner" title="Send an update" :lines="lines ?? []" />
</template>
