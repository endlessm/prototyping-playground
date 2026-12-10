<!-- @studio-id egm6avyj4qqj55eb -->
<!-- @studio-state b8vmmxf8907g2g2v Facilitator -->
<!-- @studio-state jq3vshse4e199ghb Facilitator · Spanish -->
<!-- @studio-state qnxrswqwv86ah28w Program manager -->
<!-- @studio-state dpztxyyfkpn8zp45 Program manager · Spanish -->
<!-- @studio-state g99xgvsz8prgmtb0 Institution admin -->
<!-- @studio-state yy41jwh23dwk780p Institution admin · Spanish -->
<!-- @studio-state ktx0gdckf7mg6dpw Game mentor -->
<!-- @studio-state adpvgssj3g4837nc Game mentor · Spanish -->
<script setup lang="ts">
import Dashboard from './_parts/Dashboard.vue'
import type { RoleKey } from './_parts/copy'

// For comparison: what the app shows today (prod, 8 December 2026) after the same codes, with its own English and
// Spanish strings. Leaders get the learner card, program staff get Manage cohorts inside it, and an institution code
// gives an empty card whose Start learning opens a page that doesn't exist. Behind it, the learner welcome card.
withDefaults(defineProps<{ role?: RoleKey }>(), { role: 'facilitator' })
</script>

<script lang="ts">
import { SAMPLE, USER } from './_parts/people'

export const system = { shell: true, user: USER.facilitator, sample: SAMPLE }

export const states = [
  { title: 'Facilitator', props: { role: 'facilitator' }, system: { user: USER.facilitator } },
  { title: 'Facilitator · Spanish', props: { role: 'facilitator' }, system: { locale: 'es', user: USER.facilitator } },
  { title: 'Program manager', props: { role: 'programManager' }, system: { user: USER.programManager } },
  { title: 'Program manager · Spanish', props: { role: 'programManager' }, system: { locale: 'es', user: USER.programManager } },
  { title: 'Institution admin', props: { role: 'institutionAdmin' }, system: { user: USER.institutionAdmin } },
  { title: 'Institution admin · Spanish', props: { role: 'institutionAdmin' }, system: { locale: 'es', user: USER.institutionAdmin } },
  { title: 'Game mentor', props: { role: 'gameMentor' }, system: { user: USER.gameMentor } },
  { title: 'Game mentor · Spanish', props: { role: 'gameMentor' }, system: { locale: 'es', user: USER.gameMentor } },
]
</script>

<template>
  <Dashboard :role="role" stage="today" />
</template>
