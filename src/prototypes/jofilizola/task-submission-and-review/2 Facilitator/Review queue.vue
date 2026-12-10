<!-- @studio-id h3v5rntnfcmgrzw0 -->
<!-- @studio-state 9728acq30sr2ypsf Needs a decision -->
<!-- @studio-state sz04qkqx5ztt9evn Help requests -->
<!-- @studio-state h969tn2aywbyq79n Decided -->
<!-- @studio-state gjvzzkj1jsnsg22b Work in progress -->
<script setup lang="ts">
import ReviewQueue from '../_parts/ReviewQueue.vue'
import type { Waiting } from '../_parts/data'

withDefaults(defineProps<{ tab?: Waiting }>(), { tab: 'decision' })
</script>

<script lang="ts">
export const system = { user: 'mentor' }

export const states = [
  { title: 'Needs a decision', props: { tab: 'decision' } },
  { title: 'Help requests', props: { tab: 'help' } },
  { title: 'Work in progress', props: { tab: 'wip' } },
  { title: 'Decided', props: { tab: 'done' } },
]
</script>

<template>
  <ReviewQueue :key="tab" :tab="tab" />
</template>
