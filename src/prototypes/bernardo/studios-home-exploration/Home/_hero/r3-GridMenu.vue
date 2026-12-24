<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import type { HeroChoiceId } from '../_kit/tokens'
import type { GridChoice } from './r3-copy'
import { MENU_CELLS, type GridMetrics } from './r3-grid'

// The hero's four choices as large words, each in its own run of grid cells: the words' edges are the grid's
// lines, with a small plus mark where they cross. The picked word is heavy and painted in its choice's gradient.
// It is a tab list for the words under it: arrow keys, Home and End move the choice.
const model = defineModel<HeroChoiceId>({ required: true })
const props = defineProps<{
  choices: GridChoice[]
  metrics: GridMetrics
  // How many cells wide the menu is: the choices' spans added up. A denser grid passes its own.
  cells?: number
  // The id of the panel the tabs control, and a prefix for the tabs' own ids (tab ids are `<prefix>-<choice>`).
  panelId: string
  tabPrefix: string
}>()

const list = ref<HTMLElement>()

// Each word's first cell, counted from the menu's left line.
const placed = computed(() => {
  let start = 0
  return props.choices.map((choice) => {
    const entry = { choice, start }
    start += choice.span
    return entry
  })
})

// The lines the words meet on, and the menu's two ends.
const crossings = computed(() => [...placed.value.map((entry) => entry.start), props.cells ?? MENU_CELLS])

function go(step: number | 'first' | 'last') {
  const count = props.choices.length
  const at = props.choices.findIndex((choice) => choice.id === model.value)
  const next = step === 'first' ? 0 : step === 'last' ? count - 1 : (at + step + count) % count
  model.value = props.choices[next]!.id
  nextTick(() => list.value?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus())
}
</script>

<template>
  <div
    ref="list"
    class="gm-menu"
    role="tablist"
    aria-label="I want to"
    :style="{ left: `${metrics.menuX}px`, '--gm-rows': metrics.menuRows, '--gm-cells': cells ?? MENU_CELLS }"
    @keydown.left.prevent="go(-1)"
    @keydown.right.prevent="go(1)"
    @keydown.home.prevent="go('first')"
    @keydown.end.prevent="go('last')"
  >
    <template v-for="cells in crossings" :key="cells">
      <span class="gm-mark" :style="{ '--gm-at': cells }" aria-hidden="true" />
      <span class="gm-mark gm-mark-low" :style="{ '--gm-at': cells }" aria-hidden="true" />
    </template>
    <button
      v-for="{ choice, start } in placed"
      :id="`${tabPrefix}-${choice.id}`"
      :key="choice.id"
      type="button"
      role="tab"
      class="gm-tab"
      :data-choice="choice.id"
      :aria-selected="model === choice.id"
      :aria-controls="panelId"
      :tabindex="model === choice.id ? 0 : -1"
      :style="{ '--gm-start': start, '--gm-span': choice.span, '--gm-from': choice.from, '--gm-to': choice.to }"
      @click="model = choice.id"
    >
      <span class="gm-word">
        {{ choice.label }}
        <span class="gm-paint" aria-hidden="true">{{ choice.label }}</span>
      </span>
    </button>
  </div>
</template>

<style scoped>
/* The menu's box starts on a grid line and ends on one. `--g7-cell` comes from the hero. */
.gm-menu {
  position: absolute;
  top: var(--g7-cell);
  width: calc(var(--g7-cell) * var(--gm-cells) + 1px);
  height: calc(var(--g7-cell) * var(--gm-rows) + 1px);
}

/* A word covers its cells' inner lines and leaves the lines around it showing. */
.gm-tab {
  position: absolute;
  top: 1px;
  left: calc(var(--g7-cell) * var(--gm-start) + 1px);
  display: grid;
  width: calc(var(--g7-cell) * var(--gm-span) - 1px);
  height: calc(var(--g7-cell) * var(--gm-rows) - 1px);
  place-items: center;
  padding: 0;
  border: 0;
  background: var(--ui-bg);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.gm-tab:focus-visible {
  z-index: 1;
  outline: 2px solid var(--gm-from);
  outline-offset: 2px;
}

.gm-word {
  position: relative;
  color: var(--ui-text-muted);
  font-family: var(--g7-display);
  font-size: var(--g7-menu-type, calc(var(--g7-cell) * 0.625));
  font-weight: 300;
  line-height: 1.43;
  letter-spacing: -0.02em;
  white-space: nowrap;
  transition:
    font-weight 0.24s cubic-bezier(0.23, 1, 0.32, 1),
    color 0.2s ease;
}

/* The gradient is a second copy of the word over the first, so it can fade in as the word grows heavy. */
.gm-paint {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg in oklab, var(--gm-from), var(--gm-to));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  opacity: 0;
  transition: opacity 0.24s ease;
}

.gm-tab[aria-selected='true'] .gm-word {
  color: transparent;
  font-weight: 800;
}

.gm-tab[aria-selected='true'] .gm-paint {
  opacity: 1;
}

@media (hover: hover) and (pointer: fine) {
  .gm-tab[aria-selected='false']:hover {
    background: color-mix(in oklab, var(--gm-from) 7%, var(--ui-bg));
  }

  .gm-tab[aria-selected='false']:hover .gm-word {
    color: var(--ui-text-highlighted);
  }
}

/* A plus mark on each crossing of the menu's lines. */
.gm-mark {
  position: absolute;
  top: -3px;
  left: calc(var(--g7-cell) * var(--gm-at) - 3px);
  z-index: 1;
  width: 7px;
  height: 7px;
  background:
    linear-gradient(var(--color-slate-400), var(--color-slate-400)) center / 1px 100% no-repeat,
    linear-gradient(var(--color-slate-400), var(--color-slate-400)) center / 100% 1px no-repeat;
  pointer-events: none;
}

.gm-mark-low {
  top: calc(var(--g7-cell) * var(--gm-rows) - 3px);
}

@media (prefers-reduced-motion: reduce) {
  .gm-tab,
  .gm-word,
  .gm-paint {
    transition: none;
  }
}
</style>
