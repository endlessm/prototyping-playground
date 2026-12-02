<!-- @studio-id jqts2ra7ax8f5xhm -->
<!-- @studio-state xx865dr4h9f4zaa4 Not started -->
<!-- @studio-state 2qe0e3tq8nvcj1qf Shared work in progress -->
<!-- @studio-state a67m0pc1tfpj24zg New feedback -->
<!-- @studio-state 20nnr67ce1a42nvr Submitted, XP on approval -->
<!-- @studio-state 8tmjhhbaddmdaqf0 Submitted, XP on submission -->
<!-- @studio-state 6y6p56s95gb6ay0s Changes requested -->
<!-- @studio-state z6fefw9ypp74jm9n Approved and graded -->
<!-- @studio-state z74bajskgts4602t Approved, needs parental consent to share -->
<script setup lang="ts">
import LearnerTask from '../_parts/LearnerTask.vue'
import type { ScenarioName } from '../_parts/data'

withDefaults(defineProps<{ scenario?: ScenarioName }>(), { scenario: 'wip' })
</script>

<script lang="ts">
export const states = [
  { title: 'Not started', props: { scenario: 'notStarted' } },
  { title: 'Shared work in progress', props: { scenario: 'wip' } },
  { title: 'New feedback', props: { scenario: 'feedbackUnread' } },
  { title: 'Submitted, XP on approval', props: { scenario: 'inReviewOnApproval' } },
  { title: 'Submitted, XP on submission', props: { scenario: 'inReviewOnSubmission' } },
  { title: 'Changes requested', props: { scenario: 'changesRequested' } },
  { title: 'Approved and graded', props: { scenario: 'approved' } },
  { title: 'Approved, needs parental consent to share', props: { scenario: 'approvedNoConsent' } },
]
</script>

<template>
  <LearnerTask :key="scenario" :scenario="scenario" />
</template>
