<script setup lang="ts">
import { computed } from 'vue'
import HeroCopy from './HeroCopy.vue'
import HeroPiece from './HeroPiece.vue'
import HeroReticle from './HeroReticle.vue'
import HeroStage from './HeroStage.vue'
import HeroStepper from './HeroStepper.vue'
import {
  beamColors,
  pad,
  useWaves,
  type HeroArt,
  type HeroBeam,
} from './hero'

const props = defineProps<{ set: HeroArt[] }>()

const beams: HeroBeam[] = [
  { from: [440, 112], to: [776, 112], color: beamColors.violet },
  { from: [1168, 504], to: [832, 504], color: beamColors.orange },
  { from: [720, 504], to: [720, 224], color: beamColors.teal },
  { from: [1168, 56], to: [888, 56], color: beamColors.rose },
]

// The featured piece first: a small set fills the places from the front back.
const places = [
  { x: 944, y: 280, size: 304, depth: 'front', rotate: 0 },
  { x: 716, y: 470, size: 100, depth: 'middle', rotate: -6 },
  { x: 1146, y: 496, size: 84, depth: 'middle', rotate: 8 },
  { x: 664, y: 140, size: 64, depth: 'back', rotate: 10 },
  { x: 1016, y: 552, size: 58, depth: 'back', rotate: -10 },
] as const

// A small set features every piece in turn; a large one samples three.
const total = props.set.length
const count = total <= 6 ? total : 3
const shift = total <= 6 ? 1 : Math.round(total / count)

const { wave, paused } = useWaves(count)
const pieces = computed(() =>
  places.slice(0, total).map((place, i) => {
    const index = (wave.value * shift + i) % total
    return { place, index, art: props.set[index]! }
  }),
)
const label = computed(() => {
  const piece = pieces.value[0]!
  return `${pad(piece.index + 1)} · ${piece.art.label}`
})
</script>

<template>
  <HeroStage
    :beams="beams"
    @pointerenter="paused = true"
    @pointerleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <HeroReticle
      :x="776"
      :y="112"
      :size="336"
      :color="beamColors.teal"
      :label="label"
    />
    <Transition v-for="(piece, i) in pieces" :key="i" name="swap" mode="out-in">
      <HeroPiece
        :key="piece.art.id"
        :art="piece.art"
        :x="piece.place.x"
        :y="piece.place.y"
        :size="piece.place.size"
        :depth="piece.place.depth"
        :rotate="piece.place.rotate"
        :delay="i * -1.3"
        :style="{ '--i': i }"
      />
    </Transition>
    <HeroCopy class="at-copy" align="start" />
    <HeroStepper v-model="wave" class="at-stepper" :count="count" label="Wave" />
  </HeroStage>
</template>

<style scoped>
.at-copy {
  top: calc(var(--u) * 168);
  left: calc(var(--u) * 104);
}

.at-stepper {
  top: calc(var(--u) * 556);
  left: calc(var(--u) * 104);
}

.swap-enter-active {
  transition:
    opacity 0.45s ease-out,
    scale 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--i) * 50ms);
}

.swap-leave-active {
  transition:
    opacity 0.2s ease-in,
    scale 0.2s ease-in;
  transition-delay: calc(var(--i) * 30ms);
}

.swap-enter-from,
.swap-leave-to {
  opacity: 0;
  scale: 0.9;
}

@media (prefers-reduced-motion: reduce) {
  .swap-enter-from,
  .swap-leave-to {
    scale: 1;
  }
}
</style>
