<!-- @studio-id re2g04mt95nsyxpb -->
<!-- @studio-state 648bxa15zt9wv1cj Today -->
<!-- @studio-state 03p7z1rc8ga3dbp1 Proposed · Adult -->
<!-- @studio-state b38artykgtc7sxh3 Proposed · Teen -->
<!-- @studio-state magtrt9myqz21nph Proposed · Adult · Spanish -->
<!-- @studio-state 9632qa3004q19zsc Proposed · Teen · Spanish -->
<script setup lang="ts">
import FirstRun from './_parts/FirstRun.vue'
import type { Mode } from './_parts/copy'

// Step 1. Today the interests pop-up opens on its first question. Proposed, it opens on a welcome first. Walk on from
// here: Next, pick something, Next, Save interests (and, for a teen, the limits step), then the dashboard.
defineProps<{ mode: Mode; teen?: boolean; lines?: string[] }>()
</script>

<script lang="ts">
import { ADULT, ADULT_ES, TEEN, TEEN_ES } from './_parts/users'

export const system = ADULT

export const states = [
  { title: 'Today', props: { mode: 'today', lines: ['A new learner’s first visit: the pop-up opens on its first question.'] } },
  { title: 'Proposed · Adult', props: { mode: 'proposed', lines: ['Adult path: welcome, two questions, Save interests, dashboard.'] } },
  { title: 'Proposed · Teen', props: { mode: 'proposed', teen: true, lines: ['Teen path: welcome, two questions, Save interests, the limits step, dashboard.'] }, system: TEEN },
  { title: 'Proposed · Adult · Spanish', props: { mode: 'proposed', lines: ['Adult path, in Spanish.'] }, system: ADULT_ES },
  { title: 'Proposed · Teen · Spanish', props: { mode: 'proposed', teen: true, lines: ['Teen path, in Spanish.'] }, system: TEEN_ES },
]
</script>

<template>
  <FirstRun view="welcome" :mode="mode" :teen="teen" :step="mode === 'today' ? 'learn' : 'welcome'" :title="mode === 'today' ? 'Today' : 'Proposed'" :lines="lines" />
</template>
