<!-- @studio-id 4jmpkqz539d088fr -->
<!-- @studio-state 8ttg3n6bfz98tewm Today · Learn -->
<!-- @studio-state 6474rybxv21mqq1z Today · Games -->
<!-- @studio-state dmxwpm1kaj61tden Proposed · Learn -->
<!-- @studio-state aph023t3qmsz2yz1 Proposed · Games -->
<!-- @studio-state cctsw0tswfdgzkrf Proposed · Learn · Spanish -->
<!-- @studio-state xd4armqj4sy61dx1 Proposed · Games · Spanish -->
<script setup lang="ts">
import FirstRun from './_parts/FirstRun.vue'
import type { Mode, Step } from './_parts/copy'

// Step 2. The pop-up's two questions. Today the last one ends with Next, which saves and closes; Proposed, it says Save interests.
defineProps<{ mode: Mode; step: Step; lines?: string[] }>()
const PICKED = { learn: ['design', 'art'], games: ['adventure', 'puzzle'] }
</script>

<script lang="ts">
import { ADULT, ADULT_ES } from './_parts/users'

export const system = ADULT

export const states = [
  { title: 'Today · Learn', props: { mode: 'today', step: 'learn', lines: ['First question, two topics picked.'] } },
  { title: 'Today · Games', props: { mode: 'today', step: 'games', lines: ['Last question: Next saves and closes.'] } },
  { title: 'Proposed · Learn', props: { mode: 'proposed', step: 'learn', lines: ['First question, sentence case.'] } },
  { title: 'Proposed · Games', props: { mode: 'proposed', step: 'games', lines: ['Last question: the button says Save interests.'] } },
  { title: 'Proposed · Learn · Spanish', props: { mode: 'proposed', step: 'learn', lines: ['First question, in Spanish.'] }, system: ADULT_ES },
  { title: 'Proposed · Games · Spanish', props: { mode: 'proposed', step: 'games', lines: ['Last question, in Spanish.'] }, system: ADULT_ES },
]
</script>

<template>
  <FirstRun view="interests" :mode="mode" :step="step" :picked="PICKED" :title="mode === 'today' ? 'Today' : 'Proposed'" :lines="lines" />
</template>
