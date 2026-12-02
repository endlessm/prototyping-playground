<!-- @studio-id 6yqb2fgykkfvtdq0 -->
<!-- @studio-state wwfva1hhdn7fpsre Ready for review -->
<!-- @studio-state 64fe2zr6enqj0vg7 Resubmitted -->
<!-- @studio-state de3dqep2p3s4j387 Help request -->
<!-- @studio-state nzq7gdky7fncp2kw Work in progress -->
<!-- @studio-state xhz6bkj6h7b0vc91 Approved and graded -->
<script setup lang="ts">
import ReviewSubmission from '../_parts/ReviewSubmission.vue'
import type { ScenarioName } from '../_parts/data'

withDefaults(defineProps<{ scenario?: ScenarioName }>(), { scenario: 'inReviewOnApproval' })
</script>

<script lang="ts">
export const system = { user: 'mentor' }

export const states = [
  { title: 'Ready for review', props: { scenario: 'inReviewOnApproval' } },
  { title: 'Resubmitted', props: { scenario: 'resubmitted' } },
  { title: 'Help request', props: { scenario: 'help' } },
  { title: 'Work in progress', props: { scenario: 'wip' } },
  { title: 'Approved and graded', props: { scenario: 'approved' } },
]
</script>

<template>
  <ReviewSubmission :key="scenario" :scenario="scenario" />
</template>
