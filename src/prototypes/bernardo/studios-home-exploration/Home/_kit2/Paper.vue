<script setup lang="ts">
import { computed } from 'vue'
import { papers, type PaperId } from './tokens'

// A sheet of paper with one corner folded over: the page's one device, from the origami skills. It lies flat, with
// no border and no shadow. `lift` turns the corner a little further while the sheet, or the link or button around
// it, is pointed at or has focus. Use it for the few things a section is about, never for every box.
const props = withDefaults(
  defineProps<{
    as?: string
    color?: PaperId
    // The folded corner. none: a plain sheet.
    corner?: 'tr' | 'br' | 'bl' | 'tl' | 'none'
    // The fold's size in px.
    fold?: number
    lift?: boolean
  }>(),
  { as: 'div', color: 'chalk', corner: 'tr', fold: 40, lift: false },
)

const look = computed(() => ({
  '--k2-paper': papers[props.color].paper,
  '--k2-turn': papers[props.color].fold,
  '--k2-paper-ink': papers[props.color].ink,
  '--k2-fold-rest': `${props.corner === 'none' ? 0 : props.fold}px`,
  '--k2-fold-lift': `${Math.round(props.fold * 1.4)}px`,
}))
</script>

<template>
  <component :is="as" class="k2-paper" :class="[`k2-corner-${corner}`, { 'k2-lift': lift }]" :style="look">
    <span v-if="corner !== 'none'" class="k2-turn" aria-hidden="true" />
    <slot />
  </component>
</template>

<style scoped>
@property --k2-fold {
  syntax: '<length>';
  inherits: true;
  initial-value: 0px;
}

.k2-paper {
  --k2-fold: var(--k2-fold-rest);
  position: relative;
  border-radius: 8px;
  background: var(--k2-paper);
  color: var(--k2-paper-ink);
  transition: --k2-fold 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.k2-corner-tr {
  clip-path: polygon(0 0, calc(100% - var(--k2-fold)) 0, 100% var(--k2-fold), 100% 100%, 0 100%);
}

.k2-corner-br {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--k2-fold)), calc(100% - var(--k2-fold)) 100%, 0 100%);
}

.k2-corner-bl {
  clip-path: polygon(0 0, 100% 0, 100% 100%, var(--k2-fold) 100%, 0 calc(100% - var(--k2-fold)));
}

.k2-corner-tl {
  clip-path: polygon(var(--k2-fold) 0, 100% 0, 100% 100%, 0 100%, 0 var(--k2-fold));
}

.k2-turn {
  position: absolute;
  z-index: 2;
  width: var(--k2-fold);
  height: var(--k2-fold);
  background: var(--k2-turn);
  pointer-events: none;
}

.k2-corner-tr > .k2-turn {
  top: 0;
  right: 0;
  border-bottom-left-radius: 6px;
}

.k2-corner-br > .k2-turn {
  right: 0;
  bottom: 0;
  border-top-left-radius: 6px;
}

.k2-corner-bl > .k2-turn {
  bottom: 0;
  left: 0;
  border-top-right-radius: 6px;
}

.k2-corner-tl > .k2-turn {
  top: 0;
  left: 0;
  border-bottom-right-radius: 6px;
}

@media (hover: hover) {
  .k2-lift:hover,
  :is(a, button):hover > .k2-lift {
    --k2-fold: var(--k2-fold-lift);
  }
}

.k2-lift:focus-visible,
.k2-lift:focus-within,
:is(a, button):focus-visible > .k2-lift {
  --k2-fold: var(--k2-fold-lift);
}

@media (prefers-reduced-motion: reduce) {
  .k2-paper {
    transition: none;
  }
}
</style>
