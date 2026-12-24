<script setup lang="ts">
import { ref } from 'vue'
import SkillCard from '../../Intent hero/_intent/SkillCard.vue'
import { origamiSkills } from '../../Intent hero/_intent/origami'
import Lesson from './r2-v04-Learn.vue'
import type { GridMetrics } from './r3-grid'
import type { PaletteId } from './r2-sprite'

// Learn's stage (v08): the lesson window from the earlier round, where a small creature is drawn step by step, and
// a handful of the origami skill cards floating beside the words.
defineProps<{
  metrics: GridMetrics
  running: boolean
  still: boolean
  ripple: (x: number, y: number, cells?: number) => void
}>()

const step = ref(1)
const palette = ref<PaletteId>('tangerine')
const played = ref(false)

// Where each card floats, measured from the hero's middle so the cards keep their distance from the words. `u` is
// the card's size (its own unit, in pixels) and `tilt` its lean.
const floating = [
  { id: 'aesthetics', side: -682, top: 118, u: 0.5, tilt: -7, bob: 6.5 },
  { id: 'music', side: -566, top: 372, u: 0.42, tilt: 5, bob: 7.5 },
  { id: 'narrative', side: 514, top: 124, u: 0.5, tilt: 6, bob: 7 },
  { id: 'core', side: 438, top: 380, u: 0.42, tilt: -5, bob: 6 },
  { id: 'animation', side: 566, top: 600, u: 0.42, tilt: 8, bob: 8 },
].map((spot) => ({ ...spot, skill: origamiSkills.find((skill) => skill.id === spot.id)! }))

const rows = [64, 40, 52, 44, 76]
</script>

<template>
  <div class="ls-stage">
    <div class="ls-cards" aria-hidden="true">
      <div
        v-for="(spot, index) in floating"
        :key="spot.id"
        class="ls-spot"
        :style="{
          left: `calc(50% + ${spot.side}px)`,
          top: `${spot.top}px`,
          width: `${300 * spot.u}px`,
          height: `${390 * spot.u}px`,
          '--u': `${spot.u}px`,
          '--ls-tilt': `${spot.tilt}deg`,
          '--ls-bob': `${spot.bob}s`,
          '--ls-wait': `${250 + index * 90}ms`,
        }"
      >
        <div class="ls-bob">
          <SkillCard :skill="spot.skill" tabindex="-1" />
        </div>
      </div>
    </div>

    <div class="ls-window">
      <div class="ls-bar">
        <i /><i /><i />
        <span>Pixel Stitch</span>
      </div>
      <div class="ls-body">
        <div class="ls-side" aria-hidden="true">
          <span class="ls-row ls-row-head" />
          <span
            v-for="(width, index) in rows"
            :key="index"
            class="ls-row"
            :class="{ 'ls-row-on': index === 2 }"
            :style="{ '--ls-wide': `${width}px` }"
          />
        </div>
        <div class="ls-lesson">
          <Lesson v-model:step="step" v-model:palette="palette" v-model:played="played" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The cards float over the whole hero, beside the words and over the window's corner. */
.ls-cards {
  position: absolute;
  z-index: 1;
  inset: 0;
  display: none;
  pointer-events: none;
}

.ls-spot {
  position: absolute;
  animation: ls-arrive 0.6s cubic-bezier(0.23, 1, 0.32, 1) var(--ls-wait) both;
  pointer-events: auto;
}

.ls-bob {
  width: 100%;
  height: 100%;
  animation: ls-bob var(--ls-bob) ease-in-out infinite;
  rotate: var(--ls-tilt);
}

/* At this size the card's own type is too small to read: its name and domain keep a least size. */
.ls-bob :deep(.name) {
  font-size: max(11px, calc(var(--u) * 18));
}

.ls-bob :deep(.domain) {
  font-size: max(8px, calc(var(--u) * 11));
}

@keyframes ls-arrive {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.94);
  }
}

@keyframes ls-bob {
  50% {
    rotate: calc(var(--ls-tilt) + 1.5deg);
    translate: 0 -10px;
  }
}

/* The site's container: 1216 pixels of content, or the hero less the site's gutters. */
.ls-stage {
  --ls-row: min(1216px, 100cqw - 40px);
}

@container g8 (min-width: 640px) {
  .ls-stage {
    --ls-row: min(1216px, 100cqw - 56px);
  }
}

@container g8 (min-width: 1024px) {
  .ls-stage {
    --ls-row: min(1216px, 100cqw - 64px);
  }
}

/* The window is as wide as the container, so it lines up with the top bar and the sections under the hero.
   `--g7-row-over` is one pixel on a grid whose lines fall on the container's edges. */
.ls-window {
  width: calc(var(--ls-row) + var(--g7-row-over, 0px));
  max-width: 100%;
  margin: 0 auto 0 calc((100% - var(--ls-row)) / 2);
  overflow: hidden;
  border: 1px solid var(--ui-border-accented);
  border-radius: calc(var(--ui-radius) * 2);
  background: var(--ui-bg);
  box-shadow: 0 24px 48px -28px color-mix(in oklab, var(--ui-primary) 40%, transparent);
  animation: ls-rise 0.6s cubic-bezier(0.23, 1, 0.32, 1) 0.15s both;
}

@keyframes ls-rise {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}

.ls-bar {
  display: flex;
  height: 36px;
  align-items: center;
  gap: 6px;
  padding-inline: 14px;
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-muted);
  font-size: 13px;
  font-weight: 600;
}

.ls-bar i {
  width: 8px;
  height: 8px;
  background: var(--ui-border-accented);
}

.ls-bar span {
  margin-inline-start: 8px;
}

.ls-body {
  display: grid;
}

.ls-side {
  display: none;
  flex-direction: column;
  gap: 22px;
  padding: 28px 24px;
  border-inline-end: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
}

/* The app's sidebar as plain bars: a square for each icon and a bar for each name. */
.ls-row {
  position: relative;
  display: block;
  width: var(--ls-wide);
  height: 8px;
  margin-inline-start: 26px;
  background: var(--ui-border);
}

.ls-row::before {
  position: absolute;
  top: -2px;
  left: -26px;
  width: 12px;
  height: 12px;
  background: inherit;
  content: '';
}

.ls-row-head {
  width: 84px;
  height: 12px;
  margin: 0 0 8px;
}

.ls-row-head::before {
  display: none;
}

.ls-row-on {
  background: var(--ui-border-accented);
}

/* The lesson lays itself out by the room it has, under the name its own styles look for. */
.ls-lesson {
  container: kit-section / inline-size;
  min-width: 0;
  padding: 16px;
  text-align: start;
}

@container g8 (min-width: 900px) {
  .ls-body {
    grid-template-columns: 168px minmax(0, 1fr);
  }

  .ls-side {
    display: flex;
  }

  .ls-lesson {
    padding: 20px 32px 20px 20px;
  }
}

@container g8 (min-width: 1380px) {
  .ls-cards {
    display: block;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ls-spot,
  .ls-bob,
  .ls-window {
    animation: none;
  }
}
</style>
