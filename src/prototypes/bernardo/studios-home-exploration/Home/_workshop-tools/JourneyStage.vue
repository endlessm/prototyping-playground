<script setup lang="ts">
import grass from './art/grass.png'
import house from './art/house.png'
import hero from './art/musician.png'
import type { ToolId } from './tools'

// One stop of the hero's journey, drawn as a small piece of the tool's interface with the same Threadbare hero in it.
// With `live` the stop plays its short scene once (transform and opacity only); without it, the scene is finished.
withDefaults(defineProps<{ step: ToolId; live?: boolean }>(), { live: false })

const swatches = ['#1c1a2b', '#3f8f3a', '#8fd16a', '#f2c14e', '#e2312b']
const bars = [38, 62, 84, 50, 92, 70, 44, 78, 58, 88, 46, 66, 34, 54]
// Quoted: Vite inlines files this small as data URLs.
const grassTile = `url("${grass}")`
</script>

<template>
  <div class="wtj-stage" :class="[`wtj-stage-${step}`, { 'wtj-live': live }]" aria-hidden="true">
    <!-- Pixel Stitch: the hero stitched onto a checkered canvas, the colours beside it. -->
    <template v-if="step === 'pixel-stitch'">
      <div class="wtj-stitch">
        <div class="wtj-canvas">
          <span class="wtj-sprite-box">
            <img class="wtj-pixel wtj-hero-big" :src="hero" alt="" width="94" height="113" />
            <span class="wtj-cover" />
          </span>
        </div>
        <ul class="wtj-swatches">
          <li v-for="colour in swatches" :key="colour" :style="{ background: colour }" />
        </ul>
      </div>
    </template>

    <!-- Melody Loom: the hero beside a waveform. -->
    <template v-else-if="step === 'melody-loom'">
      <div class="wtj-loom">
        <span class="wtj-loom-hero">
          <img class="wtj-pixel" :src="hero" alt="" width="94" height="113" />
          <UIcon name="i-lucide-music" class="wtj-note size-4" />
        </span>
        <span class="wtj-wave">
          <i v-for="(height, index) in bars" :key="index" :style="{ height: `${height}%`, animationDelay: `${index * 70}ms` }" />
        </span>
      </div>
    </template>

    <!-- PatchWorkShop: the house it built, the hero stepping in beside it, on Threadbare grass. -->
    <template v-else-if="step === 'patchworkshop'">
      <div class="wtj-scene" :style="{ backgroundImage: grassTile }">
        <img class="wtj-pixel wtj-house" :src="house" alt="" width="128" height="129" />
        <img class="wtj-pixel wtj-scene-hero" :src="hero" alt="" width="94" height="113" />
      </div>
    </template>

    <!-- Godot: the scene in the editor, the hero selected. Backstitch: the same scene, shared, with a teammate. -->
    <template v-else>
      <div class="wtj-editor">
        <div class="wtj-editor-bar">
          <span class="wtj-dots"><i /><i /><i /></span>
          <span v-if="step === 'backstitch'" class="wtj-synced">
            <UIcon name="i-lucide-check" class="size-3" />Synced
          </span>
        </div>
        <div class="wtj-editor-body">
          <ul v-if="step === 'godot'" class="wtj-tree">
            <li>Level</li>
            <li class="wtj-tree-on">Hero</li>
            <li>House</li>
          </ul>
          <div class="wtj-view" :style="{ backgroundImage: grassTile }">
            <img class="wtj-pixel wtj-view-house" :src="house" alt="" width="128" height="129" />
            <span class="wtj-view-hero">
              <img class="wtj-pixel" :src="hero" alt="" width="94" height="113" />
              <span v-if="step === 'godot'" class="wtj-gizmo"><i /><i /><i /><i /></span>
            </span>
            <template v-if="step === 'backstitch'">
              <UIcon name="i-lucide-mouse-pointer-2" class="wtj-cursor wtj-cursor-you size-4" />
              <UIcon name="i-lucide-mouse-pointer-2" class="wtj-cursor wtj-cursor-team size-4" />
            </template>
          </div>
          <ul v-if="step === 'backstitch'" class="wtj-history">
            <li><i class="wtj-you" />Hero</li>
            <li><i class="wtj-team" />House</li>
          </ul>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.wtj-stage {
  position: relative;
  container: wtj-stage / inline-size;
  display: grid;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--kit-radius-md, 12px);
  background-color: var(--wtj-soft, #f8fafc);
  background-image:
    linear-gradient(var(--kit-line, #94a3b829) 1px, transparent 1px),
    linear-gradient(90deg, var(--kit-line, #94a3b829) 1px, transparent 1px);
  background-size: 16px 16px;
  place-items: center;
}

.wtj-pixel {
  image-rendering: pixelated;
}

/* Pixel Stitch: the canvas, and the palette apart from it on its right. */
.wtj-stitch {
  display: flex;
  height: 78%;
  align-items: center;
  gap: 8%;
}

.wtj-canvas {
  display: grid;
  height: 100%;
  aspect-ratio: 1;
  place-items: center;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-sm, 6px);
  background-color: #fff;
  background-image:
    linear-gradient(45deg, #eef2f7 25%, transparent 25%, transparent 75%, #eef2f7 75%),
    linear-gradient(45deg, #eef2f7 25%, transparent 25%, transparent 75%, #eef2f7 75%);
  background-position:
    0 0,
    6px 6px;
  background-size: 12px 12px;
}

.wtj-sprite-box {
  position: relative;
  display: block;
  overflow: hidden;
}

.wtj-hero-big {
  display: block;
  width: auto;
  height: clamp(44px, 30cqw, 104px);
}

.wtj-cover {
  position: absolute;
  inset: 0;
  background: #fff;
  transform: translateY(100%);
}

.wtj-swatches {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 5px;
  margin: 0;
  padding: 5px;
  border-radius: var(--kit-radius-sm, 6px);
  background: #fff;
  box-shadow: 0 1px 2px #0f172a1f;
  list-style: none;
}

.wtj-swatches li {
  width: clamp(10px, 5cqw, 16px);
  height: clamp(10px, 5cqw, 16px);
  border-radius: 3px;
}

.wtj-live .wtj-cover {
  animation: wtj-stitch 1.6s 0.2s steps(10, end) both;
  animation-play-state: var(--kit-play, running);
}

@keyframes wtj-stitch {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(100%);
  }
}

/* Melody Loom */
.wtj-loom {
  display: flex;
  width: 84%;
  align-items: center;
  gap: 8%;
}

.wtj-loom-hero {
  position: relative;
  display: grid;
  width: 30%;
  aspect-ratio: 1;
  flex: none;
  place-items: center;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 3px #0f172a1f;
}

.wtj-loom-hero img {
  width: 60%;
  height: auto;
}

.wtj-note {
  position: absolute;
  top: -4px;
  right: -4px;
  color: var(--wtj-ink, #8200db);
}

.wtj-wave {
  display: flex;
  height: clamp(40px, 34cqw, 96px);
  flex: 1;
  align-items: center;
  gap: 3px;
}

.wtj-wave i {
  flex: 1;
  border-radius: 2px;
  background: var(--wtj-color, #ad46ff);
}

.wtj-live .wtj-wave i {
  animation: wtj-wave 0.9s ease-in-out 2 alternate both;
  animation-play-state: var(--kit-play, running);
}

@keyframes wtj-wave {
  from {
    transform: scaleY(0.3);
  }
  to {
    transform: scaleY(1);
  }
}

/* PatchWorkShop */
.wtj-scene {
  position: absolute;
  inset: 0;
  background-size: 32px 32px;
  image-rendering: pixelated;
}

.wtj-house {
  position: absolute;
  bottom: 12%;
  left: 14%;
  width: 46%;
  max-width: 128px;
  height: auto;
}

.wtj-scene-hero {
  position: absolute;
  bottom: 14%;
  left: 64%;
  width: 18%;
  max-width: 56px;
  height: auto;
}

.wtj-live .wtj-scene-hero {
  animation: wtj-drop 0.7s 0.2s cubic-bezier(0.2, 0.8, 0.3, 1.2) both;
  animation-play-state: var(--kit-play, running);
}

@keyframes wtj-drop {
  from {
    opacity: 0;
    transform: translateY(-40%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Godot and Backstitch: a small dark editor. */
.wtj-editor {
  position: absolute;
  inset: 10px;
  display: flex;
  overflow: hidden;
  flex-direction: column;
  border-radius: var(--kit-radius-sm, 6px);
  background: #202531;
  box-shadow: 0 10px 20px -12px #0f172a80;
}

.wtj-editor-bar {
  display: flex;
  height: 22px;
  flex: none;
  align-items: center;
  justify-content: space-between;
  padding-inline: 8px;
  background: #171b24;
}

.wtj-dots {
  display: flex;
  gap: 4px;
}

.wtj-dots i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #475569;
}

.wtj-synced {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: #86efac;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}

.wtj-editor-body {
  display: flex;
  min-height: 0;
  flex: 1;
  gap: 6px;
  padding: 6px;
}

.wtj-tree,
.wtj-history {
  display: none;
  width: 30%;
  flex: none;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wtj-tree li,
.wtj-history li {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 1px 5px;
  border-radius: 4px;
  color: #e2e8f0;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
}

.wtj-tree li::before {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 2px;
  background: #8da5f3;
  content: '';
}

.wtj-tree .wtj-tree-on {
  background: #3b4a6b;
}

.wtj-history i {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 999px;
}

.wtj-you {
  background: #fbbf24;
}

.wtj-team {
  background: #f472b6;
}

.wtj-view {
  position: relative;
  min-width: 0;
  flex: 1;
  overflow: hidden;
  border-radius: 4px;
  background-size: 24px 24px;
  image-rendering: pixelated;
}

.wtj-view-house {
  position: absolute;
  bottom: 12%;
  left: 4%;
  width: 36%;
  max-width: 96px;
  height: auto;
}

/* The hero stands large on the right, so the editor's selection handles fit around him. */
.wtj-view-hero {
  position: absolute;
  bottom: 16%;
  left: 50%;
  width: 40%;
  max-width: 80px;
}

.wtj-view-hero img {
  display: block;
  width: 100%;
  height: auto;
}

.wtj-gizmo {
  position: absolute;
  inset: -5px;
  border: 1.5px solid #fb923c;
  border-radius: 2px;
}

.wtj-gizmo i {
  position: absolute;
  width: 6px;
  height: 6px;
  border: 1.5px solid #fb923c;
  border-radius: 1px;
  background: #202531;
}

.wtj-gizmo i:nth-child(1) {
  top: -4px;
  left: -4px;
}

.wtj-gizmo i:nth-child(2) {
  top: -4px;
  right: -4px;
}

.wtj-gizmo i:nth-child(3) {
  bottom: -4px;
  left: -4px;
}

.wtj-gizmo i:nth-child(4) {
  right: -4px;
  bottom: -4px;
}

.wtj-live .wtj-gizmo i {
  animation: wtj-grow 0.6s 0.2s ease-out both;
  animation-play-state: var(--kit-play, running);
}

.wtj-live .wtj-view-hero {
  animation: wtj-nudge 1.4s 0.6s ease-in-out both;
  animation-play-state: var(--kit-play, running);
}

@keyframes wtj-grow {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes wtj-nudge {
  0%,
  100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(-14%);
  }
}

.wtj-cursor {
  position: absolute;
  width: 20px;
  height: 20px;
  filter: drop-shadow(0 0 1px #0f172a) drop-shadow(0 0 1px #0f172a) drop-shadow(0 1px 2px #0008);
}

/* Each cursor rests on what its owner changed, as the history beside it says: yours on the hero, the
   teammate's on the house. */
.wtj-cursor-you {
  top: 40%;
  left: 74%;
  color: #fbbf24;
}

.wtj-cursor-team {
  top: 66%;
  left: 18%;
  color: #f472b6;
}

.wtj-live .wtj-cursor-team {
  animation: wtj-cursor 1.6s 0.2s ease-in-out both;
  animation-play-state: var(--kit-play, running);
}

.wtj-live .wtj-synced {
  animation: wtj-fade 0.4s 1.6s ease-out both;
  animation-play-state: var(--kit-play, running);
}

@keyframes wtj-cursor {
  from {
    transform: translate(160%, -120%);
  }
  to {
    transform: translate(0, 0);
  }
}

@keyframes wtj-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Room for the editor's side panel. */
@container wtj-stage (min-width: 200px) {
  .wtj-tree,
  .wtj-history {
    display: flex;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wtj-live * {
    animation: none !important;
  }
}
</style>
