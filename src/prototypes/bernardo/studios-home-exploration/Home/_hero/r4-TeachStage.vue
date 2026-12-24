<script setup lang="ts">
import type { GridMetrics } from './r3-grid'
import TeachCanvas from './r4-TeachCanvas.vue'
import TeachCards from './r4-TeachCards.vue'
import type { TeachLook } from './r4-teach'

// Teach's stage (v09): one story in three looks, chosen by the view's controls, with several teachers at it at
// once. Changing the look or the number of teachers starts the story again from the main action.
defineProps<{
  look: TeachLook
  teachers: number
  metrics: GridMetrics
  running: boolean
  still: boolean
  ripple: (x: number, y: number, cells?: number) => void
}>()
</script>

<template>
  <TeachCards
    v-if="look === 'cards'"
    :key="`cards-${teachers}`"
    :teachers="teachers"
    :metrics="metrics"
    :running="running"
    :still="still"
    :ripple="ripple"
  />
  <TeachCanvas
    v-else
    :key="`${look}-${teachers}`"
    :look="look"
    :teachers="teachers"
    :metrics="metrics"
    :running="running"
    :still="still"
    :ripple="ripple"
  />
</template>
