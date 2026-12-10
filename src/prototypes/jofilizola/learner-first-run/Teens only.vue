<!-- @studio-id 9n4t4e8mnv8dmcqd -->
<!-- @studio-state edge342r8gsv1yn9 Today · Teen -->
<!-- @studio-state nm971zfs8kq5b5e3 Proposed · Teen -->
<!-- @studio-state cqye4n26fvzwdh28 Proposed · Teen · Spanish -->
<script setup lang="ts">
import FirstRun from './_parts/FirstRun.vue'
import type { Mode } from './_parts/copy'

// Step 3, for teens only. Today nothing comes after the interests: the pop-up closes onto the dashboard. Proposed, a
// last step says what is limited and who can lift it. Adults never see it.
defineProps<{ mode: Mode; lines?: string[] }>()
const PICKED = { learn: ['design', 'art'], games: ['adventure', 'puzzle'] }
</script>

<script lang="ts">
import { TEEN, TEEN_ES, TEEN_SAVED } from './_parts/users'

export const system = TEEN

export const states = [
  { title: 'Today · Teen', props: { mode: 'today', lines: ['A teen after the interests: the pop-up has closed and nothing explains the limits.'] }, system: TEEN_SAVED },
  { title: 'Proposed · Teen', props: { mode: 'proposed', lines: ['A teen after Save interests: the limits step.'] } },
  { title: 'Proposed · Teen · Spanish', props: { mode: 'proposed', lines: ['The limits step, in Spanish.'] }, system: TEEN_ES },
]
</script>

<template>
  <FirstRun view="teens" :mode="mode" teen :step="mode === 'today' ? null : 'limits'" :picked="PICKED" :title="mode === 'today' ? 'Today' : 'Proposed'" :lines="lines" />
</template>
