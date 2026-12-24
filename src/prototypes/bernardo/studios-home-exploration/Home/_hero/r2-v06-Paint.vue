<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSection } from '../_kit/motion'
import PixelHero from './r2-PixelHero.vue'
import StepTrack from './r2-StepTrack.vue'
import { at, paletteById, palettes, type PaletteId } from './r2-sprite'

// v06's Learn: the creature large in a little level, the steps of drawing it as a track above it, four paints
// under it. On first view the steps play once and the drawing follows; a new paint runs down it row by row. Its
// eyes follow the pointer, and the paint you point at. Paint and step are the parent's, so they survive a trip.
const palette = defineModel<PaletteId>('palette', { required: true })
const step = defineModel<number>('step', { required: true })
const played = defineModel<boolean>('played', { required: true })
const { running } = useSection()
const look = ref<'left' | 'right'>('right')
const said = ref('')

function follow(event: PointerEvent) {
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  look.value = event.clientX < box.left + box.width / 2 ? 'left' : 'right'
}

function paint(id: PaletteId) {
  palette.value = id
  said.value = `Painted ${paletteById[id].name.toLowerCase()}`
}

const pal = computed(() => paletteById[palette.value])
const inLevel = computed(() => step.value >= at.level)
</script>

<template>
  <div class="r6p" :class="{ 'r6p-level': inLevel }" @pointermove="follow">
    <span class="r6p-ground" aria-hidden="true" />
    <StepTrack v-model:step="step" v-model:played="played" center class="r6p-track" />
    <PixelHero
      class="r6p-hero"
      :palette="palette"
      :step="step"
      :look="look"
      :live="running"
      wipe
      :label="`A small round creature drawn in pixels, painted ${pal.name.toLowerCase()}`"
    />
    <div class="r6p-paints" role="group" aria-label="Paint it">
      <button
        v-for="(p, i) in palettes"
        :key="p.id"
        type="button"
        class="r6p-paint"
        :aria-pressed="palette === p.id"
        @pointerenter="look = i < 2 ? 'left' : 'right'"
        @click="paint(p.id)"
      >
        <span class="r6p-chip" :style="{ background: p.body }" aria-hidden="true" />
        <span class="r6p-name">{{ p.name }}</span>
      </button>
    </div>
    <p class="r6p-said" aria-live="polite">{{ said }}</p>
  </div>
</template>

<style scoped>
.r6p {
  --r6p-size: 224px;
  --r6p-floor: 76px;
  position: relative;
  height: 100%;
}

.r6p-ground {
  opacity: 0;
  transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.r6p-level .r6p-ground {
  opacity: 1;
}

.r6p-ground {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: var(--r6p-floor);
  background: #fbc797;
}

.r6p .r6p-track {
  position: absolute;
  top: 16px;
  right: 20px;
  left: 20px;
  width: auto;
  color: #8f3600;
  --r2k-fill: #c2410c;
}

.r6p-hero {
  position: absolute;
  bottom: calc(var(--r6p-floor) - var(--r6p-size) / 16);
  left: 50%;
  width: var(--r6p-size);
  height: var(--r6p-size);
  translate: -50% 0;
}

.r6p-paints {
  position: absolute;
  bottom: 14px;
  left: 50%;
  display: flex;
  gap: 4px;
  translate: -50% 0;
}

.r6p-paint {
  display: grid;
  justify-items: center;
  gap: 4px;
  min-width: 44px;
  min-height: 44px;
  padding: 4px;
  border-radius: 8px;
  color: #8f3600;
  cursor: pointer;
}

.r6p-chip {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.r6p-paint[aria-pressed='true'] .r6p-chip {
  box-shadow:
    0 0 0 2px #fbc797,
    0 0 0 4px #17181c;
}

@media (hover: hover) {
  .r6p-paint:hover .r6p-chip {
    transform: translateY(-3px);
  }
}

.r6p-paint:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 0;
}

.r6p-name {
  display: none;
  font-size: 13px;
  font-weight: 600;
}

.r6p-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@container kit-section (min-width: 1024px) {
  .r6p {
    --r6p-size: 352px;
    --r6p-floor: 136px;
  }

  .r6p .r6p-track {
    top: 28px;
    right: auto;
    left: 50%;
    width: 320px;
    translate: -50% 0;
  }

  .r6p-paints {
    bottom: 22px;
    gap: 16px;
  }

  .r6p-chip {
    width: 40px;
    height: 40px;
  }

  .r6p-name {
    display: block;
  }
}

@media (prefers-reduced-motion: reduce) {
  .r6p-chip,
  .r6p-ground {
    transition: none;
  }
}
</style>
