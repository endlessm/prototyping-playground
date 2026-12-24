<script setup lang="ts">
import { computed } from 'vue'
import { at, feet, grid, ink, paletteById, shadowRow, tip, type PaletteId } from './r2-sprite'

// The creature, drawn up to `step` (1 to 12) in one palette. From the blink step it blinks, from the walk step it
// walks in place, both only while `live`. `wipe` delays each row's new colour a little, so a repaint runs down it.
const props = withDefaults(
  defineProps<{
    step?: number
    palette?: PaletteId
    live?: boolean
    wipe?: boolean
    label?: string
    // Where the eyes look.
    look?: 'left' | 'right'
  }>(),
  { step: 12, palette: 'tangerine', live: true, wipe: false, label: undefined, look: 'right' },
)

interface Cell {
  x: number
  y: number
  fill: string
  key: string
}

const pal = computed(() => paletteById[props.palette])

function paint(ch: string, step: number): string | null {
  const p = pal.value
  if (ch === 'o') return step >= at.outline ? ink : null
  if (ch === 'n') return step >= at.antennae ? ink : null
  if (ch === 'A') return step >= at.antennae ? tip : null
  if (ch === 'B') return step >= at.antenna2 ? tip : null
  if (ch === 'k') return step >= at.antenna2 ? ink : null
  if (step < at.fill) return null
  if (ch === 's') return step >= at.shade ? p.shade : p.body
  if (ch === 'h') return step >= at.light ? p.light : p.body
  if (ch === 'w') return step >= at.eyes ? '#ffffff' : p.body
  if (ch === 'e') return step >= at.eyes ? ink : p.body
  if (ch === 'm') return step >= at.smile ? ink : p.body
  return p.body
}

function cells(rows: string[], top: number, step: number, tag: string): Cell[] {
  const out: Cell[] = []
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === '.') return
      const fill = paint(ch, step)
      if (fill) out.push({ x, y: y + top, fill, key: `${tag}${x}-${y}` })
    }),
  )
  return out
}

const rows = computed(() =>
  props.look === 'left' ? grid.map((row, y) => (y === 8 ? row.replaceAll('we', 'ew') : row)) : grid,
)
const body = computed(() => cells(rows.value, 0, props.step, 'b'))
const feetA = computed(() =>
  props.step >= at.feet ? cells([feet.a.replaceAll('f', 'o')], grid.length, props.step, 'fa') : [],
)
const feetB = computed(() =>
  props.step >= at.walk ? cells([feet.b.replaceAll('f', 'o')], grid.length, props.step, 'fb') : [],
)
const shadow = computed(() =>
  props.step >= at.level
    ? [...shadowRow].flatMap((ch, x) =>
        ch === '.' ? [] : [{ x, y: grid.length + 1, key: `g${x}`, alpha: ch === 'G' ? 0.12 : 0.06 }],
      )
    : [],
)

// The eyes closed: the whites take the body's colour and the lower row becomes a line.
const lids = computed(() =>
  [5, 6, 9, 10].flatMap((x) => [
    { x, y: 7, fill: pal.value.body, key: `l${x}` },
    { x, y: 8, fill: ink, key: `k${x}` },
  ]),
)

const blinking = computed(() => props.live && props.step >= at.blink)
const walking = computed(() => props.live && props.step >= at.walk)
</script>

<template>
  <svg
    class="r2p"
    :class="{ 'r2p-wipe': wipe, 'r2p-blink': blinking, 'r2p-walk': walking }"
    viewBox="0 0 16 16"
    shape-rendering="crispEdges"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <rect v-for="c in shadow" :key="c.key" :x="c.x" :y="c.y" width="1" height="1" fill="#17181c" :opacity="c.alpha" />
    <g class="r2p-body">
      <rect
        v-for="c in body"
        :key="c.key"
        :x="c.x"
        :y="c.y"
        width="1"
        height="1"
        :fill="c.fill"
        :style="wipe ? { transitionDelay: `${c.y * 28}ms` } : undefined"
      />
      <g v-if="step >= at.blink" class="r2p-lids">
        <rect v-for="c in lids" :key="c.key" :x="c.x" :y="c.y" width="1" height="1" :fill="c.fill" />
      </g>
    </g>
    <g class="r2p-feet-a">
      <rect v-for="c in feetA" :key="c.key" :x="c.x" :y="c.y" width="1" height="1" :fill="c.fill" />
    </g>
    <g v-if="walking" class="r2p-feet-b">
      <rect v-for="c in feetB" :key="c.key" :x="c.x" :y="c.y" width="1" height="1" :fill="c.fill" />
    </g>
  </svg>
</template>

<style scoped>
.r2p {
  display: block;
  overflow: visible;
}

.r2p rect {
  transition: fill 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.r2p-lids {
  opacity: 0;
}

.r2p-feet-b {
  opacity: 0;
}

.r2p-blink .r2p-lids {
  animation: r2p-blink 4.2s steps(1, end) infinite;
  animation-play-state: var(--kit-play, running);
}

.r2p-walk .r2p-feet-a {
  animation: r2p-step-a 0.84s steps(1, end) infinite;
  animation-play-state: var(--kit-play, running);
}

.r2p-walk .r2p-feet-b {
  animation: r2p-step-b 0.84s steps(1, end) infinite;
  animation-play-state: var(--kit-play, running);
}

@keyframes r2p-blink {
  0%,
  100% {
    opacity: 0;
  }
  93% {
    opacity: 1;
  }
  97% {
    opacity: 0;
  }
}

@keyframes r2p-step-a {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

@keyframes r2p-step-b {
  0%,
  100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .r2p rect {
    transition: none;
  }

  .r2p .r2p-lids,
  .r2p .r2p-body,
  .r2p .r2p-feet-a,
  .r2p .r2p-feet-b {
    animation: none;
  }
}
</style>
