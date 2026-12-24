<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import KitAction from '../_kit/KitAction.vue'
import { useSection } from '../_kit/motion'
import hero from './art/musician.png'
import JourneyStage from './JourneyStage.vue'
import { toolById, toolColor, type ToolId } from './tools'

// The hero's journey through five tools. A small token carries the hero from stop to stop on its own (a few
// seconds each, with a pause control) while the section is on screen; choosing a stop takes the hero there and
// stops the tour. Under reduced motion nothing moves: every stop shows its finished scene.
const stops: { tool: ToolId; title: string }[] = [
  { tool: 'pixel-stitch', title: 'Draw the hero' },
  { tool: 'melody-loom', title: 'Give it a sound' },
  { tool: 'patchworkshop', title: 'Place it in a scene' },
  { tool: 'godot', title: 'Bring it into Godot' },
  { tool: 'backstitch', title: 'Share it as a team' },
]

const { running, reduced } = useSection()
const current = ref(0)
const paused = ref(false)
const touring = computed(() => running.value && !paused.value)

let timer: ReturnType<typeof setInterval> | undefined
watch(
  touring,
  (on) => {
    clearInterval(timer)
    if (on) timer = setInterval(() => (current.value = (current.value + 1) % stops.length), 3200)
  },
  { immediate: true },
)
onBeforeUnmount(() => clearInterval(timer))

function choose(index: number) {
  paused.value = true
  current.value = index
}

const items = computed(() =>
  stops.map((stop, index) => {
    const tool = toolById(stop.tool)
    return { ...stop, index, tool, colors: toolColor(tool) }
  }),
)
</script>

<template>
  <div class="wtj" :style="{ '--wtj-at': current }">
    <div class="wtj-controls">
      <p class="wtj-status" aria-live="polite">
        Step {{ current + 1 }} of {{ stops.length }}: {{ stops[current]!.title }}
      </p>
      <UButton
        v-if="!reduced"
        color="neutral"
        variant="outline"
        size="md"
        class="wtj-pause"
        :icon="paused ? 'i-lucide-play' : 'i-lucide-pause'"
        :aria-label="paused ? 'Play the journey' : 'Pause the journey'"
        @click="paused = !paused"
      >
        {{ paused ? 'Play' : 'Pause' }}
      </UButton>
    </div>

    <div class="wtj-track">
      <span class="wtj-line" aria-hidden="true" />
      <span class="wtj-line wtj-line-done" aria-hidden="true" />
      <span class="wtj-mover" aria-hidden="true">
        <span class="wtj-token" :class="{ 'wtj-token-walk': touring }">
          <img :src="hero" alt="" width="94" height="113" />
        </span>
      </span>

      <ol class="wtj-steps">
      <li
        v-for="item in items"
        :key="item.tool.id"
        class="wtj-step"
        :class="{ 'wtj-on': item.index === current, 'wtj-past': item.index < current }"
        :style="{
          '--wtj-color': item.colors.color,
          '--wtj-ink': item.colors.ink,
          '--wtj-soft': item.colors.soft,
        }"
      >
        <span class="wtj-rail">
          <button
            type="button"
            class="wtj-node"
            :aria-current="item.index === current ? 'step' : undefined"
            :aria-label="`Step ${item.index + 1}: ${item.title}`"
            @click="choose(item.index)"
          >
            {{ item.index + 1 }}
          </button>
        </span>
        <article class="wtj-card">
          <div class="wtj-stage-box">
            <JourneyStage :step="item.tool.id" :live="item.index === current && touring" />
          </div>
          <div class="wtj-text">
            <h3 class="wtj-title">{{ item.title }}</h3>
            <p class="wtj-tool">
              <span class="wtj-dot" aria-hidden="true" />{{ item.tool.name }}
            </p>
            <p class="wtj-makes">{{ item.tool.makes }}</p>
            <KitAction
              class="wtj-open"
              kind="link"
              size="md"
              :label="`Open ${item.tool.name}`"
              :href="item.tool.url"
            />
          </div>
        </article>
      </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.wtj {
  --wtj-count: 5;
  --wtj-rail: 56px;
}

.wtj-controls {
  display: flex;
  min-height: 44px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.wtj-status {
  margin: 0;
  color: var(--kit-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.wtj-pause {
  min-height: 44px;
}

/* A phone or tablet: the path runs down the left, one stop per row. Rows have no gap, so the hero's token moves
   by exactly one row (its own height, a fifth of the list). */
.wtj-track {
  position: relative;
}

.wtj-steps {
  display: grid;
  grid-auto-rows: 1fr;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wtj-step {
  display: grid;
  grid-template-columns: var(--wtj-rail) minmax(0, 1fr);
  padding-block: 8px;
}

.wtj-rail {
  position: relative;
  display: flex;
  justify-content: center;
  padding-top: 18px;
}

.wtj-line {
  position: absolute;
  top: 48px;
  bottom: calc(100% / var(--wtj-count) - 48px);
  left: calc(var(--wtj-rail) / 2 - 1px);
  width: 2px;
  background: var(--kit-line-strong);
}

.wtj-line-done {
  background: var(--ui-text-highlighted);
  transform: scaleY(calc(var(--wtj-at) / (var(--wtj-count) - 1)));
  transform-origin: top;
  transition: transform 0.9s ease-in-out;
}

.wtj-node {
  position: relative;
  z-index: 1;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.wtj-node::before {
  position: absolute;
  z-index: -1;
  width: 32px;
  height: 32px;
  border: 2px solid var(--kit-line-strong);
  border-radius: 999px;
  background: #fff;
  content: '';
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.wtj-past .wtj-node::before {
  border-color: var(--ui-text-highlighted);
}

.wtj-on .wtj-node::before {
  border-color: var(--wtj-ink);
}

.wtj-node:hover::before {
  border-color: var(--wtj-ink);
  background: var(--wtj-soft);
}

.wtj-node:focus-visible {
  outline: 2px solid var(--wtj-ink);
  outline-offset: 0;
}

/* The hero's token sits over the current stop and slides to the next one. */
.wtj-mover {
  position: absolute;
  z-index: 2;
  top: 0;
  left: 0;
  width: var(--wtj-rail);
  height: calc(100% / var(--wtj-count));
  pointer-events: none;
  transform: translateY(calc(var(--wtj-at) * 100%));
  transition: transform 0.9s ease-in-out;
}

.wtj-token {
  position: absolute;
  top: 22px;
  left: 50%;
  display: grid;
  width: 52px;
  height: 52px;
  margin-left: -26px;
  place-items: center;
  border: 2px solid var(--ui-text-highlighted);
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 8px 18px -10px #0f172a80;
}

.wtj-token img {
  width: 28px;
  height: auto;
  image-rendering: pixelated;
}

.wtj-token-walk img {
  animation: wtj-bob 0.45s ease-in-out infinite alternate;
  animation-play-state: var(--kit-play, running);
}

/* The token covers the current stop, so the stop's focus ring is drawn around the token instead. */
.wtj-track:has(.wtj-on .wtj-node:focus-visible) .wtj-token {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 3px;
}

@keyframes wtj-bob {
  from {
    transform: translateY(1px);
  }
  to {
    transform: translateY(-3px);
  }
}

.wtj-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 168px auto;
  gap: 12px;
  height: 100%;
  padding: 10px;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-lg);
  background: #fff;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.3s ease;
}

.wtj-on .wtj-card {
  border-color: color-mix(in srgb, var(--wtj-color) 70%, #e2e8f0);
  box-shadow: 0 18px 34px -22px #0f172a73;
}

.wtj-stage-box {
  min-height: 0;
}

.wtj-text {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 2px 4px;
}

.wtj-title {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 800;
  line-height: 1.2;
}

.wtj-tool {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  color: var(--wtj-ink);
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
}

.wtj-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--wtj-color);
}

.wtj-makes {
  margin: 0;
  color: var(--kit-text);
  font-size: 14px;
  line-height: 1.45;
  text-wrap: pretty;
}

.wtj-open {
  margin-top: auto;
  min-height: 44px;
}

@container kit-section (min-width: 640px) {
  .wtj-card {
    grid-template-columns: 220px minmax(0, 1fr);
    grid-template-rows: minmax(160px, auto);
    gap: 20px;
  }

  .wtj-open {
    min-height: 32px;
  }
}

/* A desktop: the path runs across, the five stops side by side under it. */
@container kit-section (min-width: 1024px) {
  .wtj-steps {
    grid-auto-columns: 1fr;
    grid-auto-flow: column;
    grid-auto-rows: auto;
  }

  .wtj-step {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 72px auto;
    padding-block: 0;
    padding-inline: 8px;
  }

  .wtj-rail {
    align-items: flex-end;
    padding-top: 0;
    padding-bottom: 6px;
  }

  .wtj-line {
    top: 43px;
    right: calc(100% / var(--wtj-count) / 2);
    bottom: auto;
    left: calc(100% / var(--wtj-count) / 2);
    width: auto;
    height: 2px;
  }

  .wtj-line-done {
    transform: scaleX(calc(var(--wtj-at) / (var(--wtj-count) - 1)));
    transform-origin: left;
  }

  .wtj-mover {
    width: calc(100% / var(--wtj-count));
    height: 72px;
    transform: translateX(calc(var(--wtj-at) * 100%));
  }

  .wtj-token {
    top: 18px;
  }

  .wtj-card {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 176px auto;
    gap: 14px;
  }

  .wtj-on .wtj-card {
    transform: translateY(-4px);
  }

  .wtj-text {
    padding: 0 4px 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wtj-line-done,
  .wtj-mover,
  .wtj-card,
  .wtj-node::before {
    transition: none;
  }

  .wtj-on .wtj-card {
    transform: none;
  }
}
</style>
