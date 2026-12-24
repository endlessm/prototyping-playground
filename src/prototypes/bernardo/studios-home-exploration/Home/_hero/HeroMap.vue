<script setup lang="ts">
import { computed, nextTick, useId } from 'vue'
import { heroChoices, type HeroChoiceId } from '../_kit/tokens'

// One world's chooser: a small map of the world's four places, Learn to Contribute along one road with a bend between
// each, the chosen stop filled in. It is the hero's "I want to" switch, so it works as a radio group: click, arrows,
// Home and End. It measures its own width, so the stops spread out on a wide page and close up on a phone.
const model = defineModel<HeroChoiceId>({ required: true })

const labelId = useId()
const count = heroChoices.length
const index = computed(() => heroChoices.findIndex((choice) => choice.id === model.value))
let group: HTMLElement | null = null

function go(next: number, event: KeyboardEvent) {
  model.value = heroChoices[(next + count) % count]!.id
  group = (event.currentTarget as HTMLElement) ?? group
  nextTick(() => group?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus())
}

// The road on the map, in a box 300 wide and 20 tall over the stops' dots: stops at the eighths, alternating high and
// low, with the bend halfway between two stops.
const stopX = (i: number) => 12.5 + i * 25
const stopY = (i: number) => (i % 2 ? 20 : 0)
const road = heroChoices
  .map((_, i) => {
    if (!i) return `M${stopX(0) * 3} ${stopY(0)}`
    const bend = (stopX(i) - 12.5) * 3
    return `H${bend} V${stopY(i)} H${stopX(i) * 3}`
  })
  .join(' ')
</script>

<template>
  <div class="hm-place">
    <span :id="labelId" class="hm-prompt">I want to <span class="hm-hint">· pick one</span></span>
    <div
      class="hm-map"
      role="radiogroup"
      :aria-labelledby="labelId"
      @keydown.left.prevent="go(index - 1, $event)"
      @keydown.up.prevent="go(index - 1, $event)"
      @keydown.right.prevent="go(index + 1, $event)"
      @keydown.down.prevent="go(index + 1, $event)"
      @keydown.home.prevent="go(0, $event)"
      @keydown.end.prevent="go(count - 1, $event)"
    >
      <svg class="hm-road" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
        <path :d="road" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5" vector-effect="non-scaling-stroke" />
      </svg>
      <button
        v-for="(choice, i) in heroChoices"
        :key="choice.id"
        type="button"
        role="radio"
        class="hm-stop"
        :class="{ 'hm-low': i % 2 }"
        :style="{ left: `${stopX(i)}%`, '--hm-ink': choice.ink, '--hm-accent': choice.accent }"
        :aria-checked="model === choice.id"
        :tabindex="model === choice.id ? 0 : -1"
        @click="model = choice.id"
      >
        <span class="hm-dot"><UIcon :name="choice.icon" class="hm-icon" aria-hidden="true" /></span>
        <span class="hm-label">{{ choice.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.hm-place {
  display: flex;
  container: hero-map / inline-size;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 100%;
}

.hm-prompt {
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
}

/* The four places are four kinds of visitor, not steps in order: the prompt says so. */
.hm-hint {
  color: var(--ui-text-muted);
  font-weight: 500;
}

.hm-map {
  position: relative;
  width: 100%;
  max-width: 560px;
  height: 92px;
}

/* The road runs through the middle of the stops' dots: dots are 32px, stops sit 0 or 20px down. */
.hm-road {
  position: absolute;
  top: 16px;
  left: 0;
  width: 100%;
  height: 20px;
  overflow: visible;
}

.hm-stop {
  position: absolute;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 80px;
  min-height: 64px;
  padding: 0 4px 4px;
  border: 0;
  border-radius: var(--kit-radius-md, 12px);
  background: none;
  cursor: pointer;
  translate: -50% 0;
}

.hm-low {
  top: 20px;
}

.hm-dot {
  display: grid;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fff;
  color: var(--hm-ink);
  box-shadow:
    inset 0 0 0 2px color-mix(in srgb, var(--hm-accent) 55%, transparent),
    0 4px 10px #0f172a14;
  place-items: center;
  transition:
    background-color 0.3s ease-out,
    color 0.3s ease-out,
    box-shadow 0.3s ease-out;
}

.hm-icon {
  width: 16px;
  height: 16px;
}

.hm-label {
  color: var(--ui-text-toned);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.hm-stop:hover .hm-label {
  color: var(--ui-text-highlighted);
}

.hm-stop[aria-checked='true'] .hm-dot {
  background: var(--hm-ink);
  color: #fff;
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--hm-accent) 26%, transparent);
}

.hm-stop[aria-checked='true'] .hm-label {
  color: var(--hm-ink);
}

.hm-stop:focus-visible {
  outline: 2px solid var(--hm-ink);
  outline-offset: 2px;
}

/* Narrow: the stops close up into one even row with no road between them, so on a phone they read as four choices,
   not a route; each stays a full thumb's size. */
@container hero-map (max-width: 480px) {
  .hm-map {
    height: 68px;
  }

  .hm-road {
    display: none;
  }

  .hm-low {
    top: 0;
  }
}

@container hero-map (max-width: 400px) {
  .hm-stop {
    min-width: 72px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hm-dot {
    transition: none;
  }
}
</style>
