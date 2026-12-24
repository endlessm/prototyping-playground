<script setup lang="ts">
import type { Gist } from './answers'

// A small drawing of one answer: ages on a line (scale), a few steps in order (steps), or two cases side by side
// (pair). Colours come from the card around it through --fg-ink and --fg-accent.
defineProps<{ gist: Gist }>()
</script>

<template>
  <ol v-if="gist.kind === 'scale'" class="fg-scale">
    <li v-for="item in gist.items" :key="item.label" class="fg-stop">
      <span class="fg-dot" aria-hidden="true" />
      <span class="fg-big">{{ item.label }}</span>
      <span class="fg-detail">{{ item.detail }}</span>
    </li>
  </ol>

  <ol v-else-if="gist.kind === 'steps'" class="fg-steps">
    <li v-for="(item, i) in gist.items" :key="item.label" class="fg-step">
      <span class="fg-step-icon" aria-hidden="true">
        <UIcon v-if="item.icon" :name="item.icon" class="size-4" />
      </span>
      <span class="fg-step-label"><span class="sr-only">Step {{ i + 1 }}: </span>{{ item.label }}</span>
    </li>
  </ol>

  <ul v-else-if="gist.kind === 'figures'" class="fg-figures">
    <li v-for="item in gist.items" :key="item.label" class="fg-figure">
      <span class="fg-big">{{ item.label }}</span>
      <span v-if="item.detail" class="fg-detail">{{ item.detail }}</span>
    </li>
  </ul>

  <ul v-else class="fg-pair">
    <li v-for="item in gist.items" :key="item.label" class="fg-case">
      <span class="fg-case-icon" aria-hidden="true">
        <UIcon v-if="item.icon" :name="item.icon" class="size-4" />
      </span>
      <span class="fg-case-text">
        <span class="fg-case-label">{{ item.label }}</span>
        <span v-if="item.detail" class="fg-detail">{{ item.detail }}</span>
      </span>
    </li>
  </ul>
</template>

<style scoped>
.fg-scale,
.fg-steps,
.fg-pair,
.fg-figures {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Two figures side by side, each as wide as its words, with the divider halfway between them. */
.fg-figures {
  display: flex;
}

.fg-figure {
  display: flex;
  min-width: 0;
  flex: 0 1 auto;
  flex-direction: column;
  gap: 2px;
}

.fg-figure + .fg-figure {
  margin-left: 16px;
  padding-left: 16px;
  border-left: 2px solid color-mix(in srgb, var(--fg-accent) 55%, #fff);
}

/* Ages on a line that starts at the first dot and ends at the last one; a gap between the columns keeps the words
   under each dot apart. */
.fg-scale {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 12px;
  border-top: 2px solid transparent;
}

.fg-scale::before {
  position: absolute;
  top: -2px;
  left: 0;
  width: calc((100% - 24px) * 2 / 3 + 24px + 12px);
  height: 2px;
  background: color-mix(in srgb, var(--fg-accent) 55%, #fff);
  content: '';
}

.fg-stop {
  position: relative;
  display: flex;
  flex-direction: column;
  padding-top: 12px;
}

.fg-dot {
  position: absolute;
  top: -7px;
  left: 0;
  width: 12px;
  height: 12px;
  border: 2px solid #fff;
  border-radius: 999px;
  background: var(--fg-ink);
}

.fg-big {
  color: var(--fg-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 26px;
}

.fg-detail {
  color: var(--ui-text-toned);
  font-size: 13px;
  line-height: 18px;
}

.fg-steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fg-step {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* The thread joining one step to the next. */
.fg-step + .fg-step::before {
  position: absolute;
  top: -8px;
  left: 13px;
  width: 2px;
  height: 10px;
  background: color-mix(in srgb, var(--fg-accent) 55%, #fff);
  content: '';
}

.fg-step-icon,
.fg-case-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--kit-radius-sm, 6px);
  background: #fff;
  color: var(--fg-ink);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--fg-accent) 45%, #fff);
}

.fg-step-label,
.fg-case-label {
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.fg-pair {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fg-case {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.fg-case-text {
  display: flex;
  min-width: 0;
  flex-direction: column;
}
</style>
