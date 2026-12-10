<!-- @studio-id pvad2ba83bmpz686 -->
<!-- @studio-state rdznkqgb1yjqybpb Today -->
<!-- @studio-state bqjjtq0n4kne1q5r Proposed -->
<!-- @studio-state zpktgn864rm9mav9 Proposed · Spanish -->
<script setup lang="ts">
import FirstRun from './_parts/FirstRun.vue'
import type { Mode } from './_parts/copy'

// Step 4. The welcome card a learner sees on the dashboard until they join a program.
defineProps<{ mode: Mode; lines?: string[] }>()
const PICKED = { learn: ['design', 'art'], games: ['adventure', 'puzzle'] }
</script>

<script lang="ts">
import { ADULT, ADULT_ES, ADULT_SAVED } from './_parts/users'

export const system = ADULT

export const states = [
  { title: 'Today', props: { mode: 'today', lines: ['The dashboard after the pop-up, before joining a program.'] }, system: ADULT_SAVED },
  { title: 'Proposed', props: { mode: 'proposed', lines: ['The welcome card says what to do first.'] } },
  { title: 'Proposed · Spanish', props: { mode: 'proposed', lines: ['The welcome card, in Spanish.'] }, system: ADULT_ES },
]
</script>

<template>
  <FirstRun view="dashboard" :mode="mode" :picked="PICKED" focus="card" :title="mode === 'today' ? 'Today' : 'Proposed'" :lines="lines" />
</template>
