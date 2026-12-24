<script setup lang="ts">
import musician from './art/musician.png'
import { tools } from './content'

// Tools as a working window: Pixel Stitch with a Threadbare sprite on its canvas, its colours, and the other tools
// one tab away. With `play`, the sprite is stitched in row by row while the needle runs across it.
withDefaults(defineProps<{ play?: boolean }>(), { play: false })

const swatches = ['#1c1a2b', '#4b2e6b', '#8e5bd1', '#3b82f6', '#9a5b3c', '#9aa3ad', '#e2312b', '#f2c14e']
</script>

<template>
  <div class="nb-tool" :class="{ 'nb-tool-play': play }">
    <div class="nb-tool-bar">
      <span class="nb-tool-dots" aria-hidden="true"><i /><i /><i /></span>
      <ul class="nb-tool-tabs" aria-label="Tools">
        <li v-for="(tool, index) in tools" :key="tool.id" class="nb-tool-tab" :class="{ 'nb-tool-current': index === 0 }">
          <UIcon :name="tool.icon" class="size-3.5" aria-hidden="true" /><span class="nb-tool-name">{{ tool.name }}</span>
        </li>
      </ul>
    </div>
    <div class="nb-tool-body">
      <ul class="nb-tool-rail" aria-hidden="true">
        <li class="nb-tool-on"><UIcon name="i-lucide-pencil" class="size-4" /></li>
        <li><UIcon name="i-lucide-eraser" class="size-4" /></li>
        <li><UIcon name="i-lucide-paint-bucket" class="size-4" /></li>
        <li><UIcon name="i-lucide-pipette" class="size-4" /></li>
      </ul>
      <div class="nb-tool-canvas">
        <span class="nb-tool-sprite">
          <img :src="musician" alt="A pixel-art musician from Threadbare" width="94" height="113" />
          <span class="nb-tool-cover" aria-hidden="true" />
        </span>
        <span class="nb-tool-needle" aria-hidden="true"><UIcon name="i-lucide-pencil" class="size-5" /></span>
      </div>
      <ul class="nb-tool-swatches" aria-hidden="true">
        <li v-for="colour in swatches" :key="colour" :style="{ background: colour }" />
      </ul>
    </div>
  </div>
</template>

<style scoped>
.nb-tool {
  container-type: inline-size;
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-md, 12px);
  background: #fff;
  box-shadow: 0 14px 30px -16px #0f172a4d;
}

.nb-tool-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.nb-tool-dots {
  display: flex;
  gap: 5px;
}

.nb-tool-dots i {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #cbd5e1;
}

.nb-tool-tabs {
  display: flex;
  gap: 4px;
  min-width: 0;
  margin: 0;
  padding: 0;
  overflow: hidden;
  list-style: none;
}

.nb-tool-tab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: var(--kit-radius-sm, 6px);
  color: var(--ui-text-muted);
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
}

.nb-tool-current {
  background: #fff;
  box-shadow: 0 0 0 1px #e2e8f0;
  color: #1d4ed8;
}

.nb-tool-body {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) 28px;
  gap: 10px;
  padding: 10px;
}

.nb-tool-rail,
.nb-tool-swatches {
  display: grid;
  align-content: start;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nb-tool-rail li {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: var(--kit-radius-sm, 6px);
  color: #64748b;
}

.nb-tool-rail .nb-tool-on {
  background: #dbeafe;
  color: #1d4ed8;
}

.nb-tool-swatches li {
  width: 28px;
  height: 20px;
  border-radius: 4px;
  box-shadow: inset 0 0 0 1px #0f172a1f;
}

/* The canvas: a light checkerboard of 12px squares, the sprite drawn twice its size with hard pixels. */
.nb-tool-canvas {
  position: relative;
  display: grid;
  min-height: 248px;
  place-items: center;
  overflow: hidden;
  border-radius: var(--kit-radius-sm, 6px);
  background-color: #f8fafc;
  background-image:
    linear-gradient(45deg, #eef2f7 25%, transparent 25%, transparent 75%, #eef2f7 75%),
    linear-gradient(45deg, #eef2f7 25%, transparent 25%, transparent 75%, #eef2f7 75%);
  background-position:
    0 0,
    6px 6px;
  background-size: 12px 12px;
}

.nb-tool-sprite {
  position: relative;
  display: block;
  overflow: hidden;
}

.nb-tool-sprite img {
  display: block;
  width: 188px;
  height: 226px;
  image-rendering: pixelated;
}

.nb-tool-cover {
  position: absolute;
  inset: 0;
  background: #f8fafc;
  transform: translateY(100%);
}

.nb-tool-needle {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 999px;
  background: #1d4ed8;
  color: #fff;
  opacity: 0;
  box-shadow: 0 6px 14px -4px #1d4ed880;
}

.nb-tool-play .nb-tool-cover {
  animation: nb-tool-stitch 1.8s 0.4s steps(12, end) both;
  animation-play-state: var(--kit-play, running);
}

.nb-tool-play .nb-tool-needle {
  animation: nb-tool-needle 1.8s 0.4s linear both;
  animation-play-state: var(--kit-play, running);
}

@keyframes nb-tool-stitch {
  from {
    transform: translateY(0);
  }
}

/* The needle zigzags down the sprite as the rows appear, then leaves. */
@keyframes nb-tool-needle {
  0% {
    opacity: 1;
    transform: translate(-60px, -90px);
  }
  20% {
    transform: translate(40px, -55px);
  }
  40% {
    transform: translate(-50px, -20px);
  }
  60% {
    transform: translate(45px, 15px);
  }
  80% {
    opacity: 1;
    transform: translate(-40px, 50px);
  }
  100% {
    opacity: 0;
    transform: translate(30px, 80px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb-tool-play .nb-tool-cover,
  .nb-tool-play .nb-tool-needle {
    animation: none;
  }
}

/* On a narrow window every tab stays in view: the other tools keep their icon and lose their name. */
@container (max-width: 359px) {
  .nb-tool-tab:not(.nb-tool-current) .nb-tool-name {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .nb-tool-tab:not(.nb-tool-current) {
    padding-inline: 7px;
  }
}
</style>
