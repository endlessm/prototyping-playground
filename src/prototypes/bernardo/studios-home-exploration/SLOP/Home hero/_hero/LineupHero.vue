<script setup lang="ts">
import { computed } from 'vue'
import HeroCopy from './HeroCopy.vue'
import HeroReticle from './HeroReticle.vue'
import HeroStage from './HeroStage.vue'
import HeroStepper from './HeroStepper.vue'
import {
  beamColors,
  pad,
  u,
  useWaves,
  type HeroArt,
  type HeroBeam,
} from './hero'

const props = defineProps<{ set: HeroArt[] }>()

const beams: HeroBeam[] = [
  { from: [104, 448], to: [496, 448], color: beamColors.violet },
  { from: [1112, 448], to: [720, 448], color: beamColors.orange },
  { from: [104, 56], to: [104, 280], color: beamColors.teal },
  { from: [1112, 280], to: [1112, 56], color: beamColors.rose },
]

const base = 190
const hidden = { shift: 650, size: 40, opacity: 0, blur: 3, shadow: 0 }
const tiers = [
  { shift: 0, size: base, opacity: 1, blur: 0, shadow: 0.15 },
  { shift: 196, size: 124, opacity: 1, blur: 0, shadow: 0.1 },
  { shift: 352, size: 92, opacity: 0.9, blur: 0, shadow: 0.08 },
  { shift: 480, size: 68, opacity: 0.5, blur: 2, shadow: 0 },
  { shift: 584, size: 50, opacity: 0.28, blur: 3, shadow: 0 },
]

const total = props.set.length
const half = Math.floor(total / 2)
const { wave: focus, paused } = useWaves(total, 4200)

// The row wraps. A piece that passes the far end gets a new lap, so it fades
// out there and in at the other end instead of sliding across the row.
const row = computed(() =>
  props.set.map((art, index) => {
    const raw = index - focus.value + half
    const steps = (((raw % total) + total) % total) - half
    const tier = tiers[Math.abs(steps)] ?? hidden
    return {
      art,
      index,
      lap: Math.floor(raw / total),
      current: steps === 0,
      reachable: tier.opacity > 0.4,
      button: {
        left: u(608 - base / 2),
        top: u(448 - base / 2),
        width: u(base),
        height: u(base),
        zIndex: 10 - Math.abs(steps),
        opacity: tier.opacity,
        transform: `translateX(${u(Math.sign(steps) * tier.shift)}) scale(${tier.size / base})`,
      },
      image: {
        filter: `blur(${u(tier.blur)}) drop-shadow(0 ${u(16)} ${u(14)} rgb(13 20 41 / ${tier.shadow}))`,
      },
    }
  }),
)
</script>

<template>
  <HeroStage
    :beams="beams"
    @pointerenter="paused = true"
    @pointerleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <HeroCopy class="at-copy" single-line />
    <HeroReticle
      :x="496"
      :y="336"
      :size="224"
      :color="beamColors.teal"
      :label="`${pad(focus + 1)} · ${set[focus]!.label}`"
    />
    <Transition v-for="item in row" :key="item.art.id" name="lap">
      <button
        :key="item.lap"
        type="button"
        class="piece"
        :aria-label="item.art.label"
        :aria-current="item.current ? 'true' : undefined"
        :tabindex="item.reachable ? 0 : -1"
        :style="item.button"
        @click="focus = item.index"
      >
        <img :src="item.art.src" alt="" draggable="false" :style="item.image" />
      </button>
    </Transition>
    <HeroStepper v-model="focus" class="at-stepper" :count="total" label="Skill" />
  </HeroStage>
</template>

<style scoped>
.at-copy {
  top: calc(var(--u) * 64);
  left: 50%;
  translate: -50% 0;
}

.at-stepper {
  top: calc(var(--u) * 604);
  left: 50%;
  translate: -50% 0;
}

.piece {
  position: absolute;
  padding: 0;
  border: 0;
  border-radius: 24%;
  background: none;
  cursor: pointer;
  transition:
    transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.4s ease-out;
}

.piece[aria-current] {
  cursor: default;
}

.piece:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 4px;
}

.piece img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: filter 0.6s ease-out;
}

/* Each piece sets its opacity inline, which only !important outranks. */
.lap-enter-from,
.lap-leave-to {
  opacity: 0 !important;
}

.lap-leave-active {
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .piece {
    transition-duration: 0.01s, 0.3s;
  }
}
</style>
