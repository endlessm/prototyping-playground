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
  { from: [160, 112], to: [496, 112], color: beamColors.violet },
  { from: [1000, 504], to: [664, 504], color: beamColors.orange },
  { from: [944, 112], to: [944, 392], color: beamColors.teal },
  { from: [272, 448], to: [272, 224], color: beamColors.rose },
]

// Front pair first: a small set fills the places from the front back.
const places = [
  { x: 162, y: 266, size: 142, depth: 'front', rotate: 4 },
  { x: 1046, y: 188, size: 142, depth: 'front', rotate: -5 },
  { x: 236, y: 488, size: 92, depth: 'middle', rotate: 6 },
  { x: 1048, y: 446, size: 96, depth: 'middle', rotate: -6 },
  { x: 364, y: 108, size: 66, depth: 'back', rotate: 10 },
  { x: 842, y: 501, size: 66, depth: 'back', rotate: -11 },
] as const

const total = props.set.length
const count = total <= 3 ? total : Math.min(3, Math.ceil(total / 2))
const shift = Math.max(1, Math.round(total / count))

const { wave, paused } = useWaves(count)
const pieces = computed(() =>
  places.slice(0, total).map((place, i) => {
    const index = (wave.value * shift + i) % total
    return { place, index, art: props.set[index]! }
  }),
)
const label = (slot: number) => {
  const piece = pieces.value[slot]
  return piece ? `${pad(piece.index + 1)} · ${piece.art.label}` : undefined
}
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
      :x="83"
      :y="187"
      :size="158"
      :color="beamColors.teal"
      :label="label(0)"
    />
    <HeroReticle
      :x="967"
      :y="109"
      :size="158"
      :color="beamColors.violet"
      :label="label(1)"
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
    <HeroCopy class="at-copy" />
    <HeroStepper v-model="wave" class="at-stepper" :count="count" label="Wave" />
  </HeroStage>
</template>

<style scoped>
.at-copy {
  top: calc(var(--u) * 148);
  left: 50%;
  translate: -50% 0;
}

.at-stepper {
  top: calc(var(--u) * 574);
  left: 50%;
  translate: -50% 0;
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
  scale: 0.88;
}

@media (prefers-reduced-motion: reduce) {
  .swap-enter-from,
  .swap-leave-to {
    scale: 1;
  }
}
</style>
