<!-- @studio-id mbfc90drrwascz7y -->
<!-- @studio-state pr2cgscjqrfbeyf1 Your post -->
<!-- @studio-state sa7a6y234sqvpj5m Your post · Spanish -->
<!-- @studio-state hrrf86h0veg0p8a0 Just removed -->
<!-- @studio-state v9dvk4dvx2gqhhc0 Just removed · Spanish -->
<script setup lang="ts">
import GroupFeed from './_parts/GroupFeed.vue'
import Notes from './_parts/Notes.vue'
import { useView, type State } from './_parts/useSharing'

// The group's feed with the learner's posted update. Its menu has Remove from the feed, which keeps the update in
// the task. The heading is the doc's proposal: "Task update: {task}".
const props = defineProps<{ preset?: Partial<State>; removed?: boolean; lines?: string[] }>()
useView(props.preset, useI18n().locale)
</script>

<script lang="ts">
import { LEARNER, sampleFor } from './_parts/people'
import { EARLIER, POSTED } from './_parts/useSharing'

export const system = { shell: true, user: LEARNER, sample: sampleFor(null, 'en') }

const POST = {
  preset: { status: 'inreview', updates: [EARLIER, POSTED] },
  lines: ['The learner’s own post. Its menu (…) opens the task or removes the post from the feed.'],
}
const GONE = {
  preset: { status: 'inreview', updates: [EARLIER, { ...POSTED, posted: false }] },
  removed: true,
  lines: ['Just removed: the feed says the update is still in the task, and links to it.'],
}

export const states = [
  { title: 'Your post', props: POST },
  { title: 'Your post · Spanish', props: POST, system: { locale: 'es', sample: sampleFor(null, 'es') } },
  { title: 'Just removed', props: GONE },
  { title: 'Just removed · Spanish', props: GONE, system: { locale: 'es', sample: sampleFor(null, 'es') } },
]
</script>

<template>
  <GroupFeed :removed="removed" />
  <Notes view="feed" title="On the feed" :lines="lines ?? []" />
</template>
