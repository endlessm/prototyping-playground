<script setup lang="ts">
import { computed } from 'vue'
import Frog from './r2-Frog.vue'
import { blueFrog, frogCroak, frogLeap, frogRows, frogSwatches, frogWidth, greenFrog } from './r2-frog'
import { checker, croakBars, lilyPad, pointer, pond, reed } from './r2-pond'

// v05's one long picture, 96 drawing pixels per tool, read left to right along one ground line (y 48, three
// quarters down): the drawing tool's empty canvas, Melody Loom's violet, PatchWorkShop's tile grid becoming a pond,
// the game running on that pond, and two people's cursors over it. Each colour steps into the next over 16 pixels,
// so the stretches interlock. The frog changes pose as it goes: drawn, croaking, sitting, in the air, beside its
// friend. `played[i]` turns true when stretch i has been seen; its moment then plays once. `view` crops the picture
// (a phone shows the stretches one under the other). `only` draws stretch i alone on its own ground, with no piece
// of a neighbour and nothing cut at the crop's edge, so each of a phone's stacked crops holds one clean scene.
const props = withDefaults(
  defineProps<{ played: boolean[]; view?: [number, number, number, number]; only?: number }>(),
  {
    view: () => [0, 0, 480, 64],
    only: undefined,
  },
)

const alone = computed(() => props.only !== undefined)
const shows = (i: number) => props.only === undefined || props.only === i
// The pond's pads, reeds and ripples belong to the last three stretches. Alone, a stretch keeps only those that are
// whole inside its crop.
const pondShows = computed(() => props.only === undefined || props.only >= 2)
const inside = (from: number, to: number) => {
  if (props.only === undefined) return true
  const [vx, , vw] = props.view
  return from >= vx && to <= vx + vw
}

const W = 480
const G = 48
const violet = { paper: '#eae1fc', fold: '#cdb8f5', sheet: '#6a32b0' }

// Melody Loom's violet, its left and right edges stepping in 2 pixels per 8-pixel row.
const violetArea = Array.from({ length: 8 }, (_, r) => {
  const left = 102 - r * 2
  const right = 184 + r * 2
  return `M${left} ${r * 8}H${right}V${r * 8 + 8}H${left}z`
}).join('')

// 1: the canvas, standing on the ground line.
const canvas = { x: 8, y: 4, w: 64, h: G - 4 }
const surface = checker(canvas.x, canvas.y, canvas.w, canvas.h)
const swatches = frogSwatches(greenFrog)

// 2: the croak, running out from the frog's mouth, and the notes it was written as, under the ground line.
const bars = [...croakBars, 3, 2, 1, 1].map((h, i) => {
  const height = Math.max(1, h)
  return { x: 147 + i * 2, y: 34 - Math.floor(height / 2), h: height }
})
const notes = [
  { x: 148, y: 52, w: 18 },
  { x: 170, y: 55, w: 6 },
  { x: 152, y: 58, w: 10 },
]

// 3: PatchWorkShop's grid of tile slots (8 × 8 pixels each) where the ground becomes a pond; tiles laid column by
// column, the last few still dropping in.
const laid = [
  [6, 7],
  [1, 5, 6, 7],
  [0, 2, 3, 5, 6, 7],
  [0, 2, 3, 4, 5, 6, 7],
  [0, 1, 2, 3, 4, 5, 6, 7],
]
const tileX = 184
const pondX = tileX + laid.length * 8
const slots = laid.flatMap((_, c) =>
  Array.from({ length: 8 }, (_, r) => ({ key: `${c}-${r}`, x: tileX + c * 8, y: r * 8 })),
)
const dropping = new Set(['1-5', '2-2', '3-0'])
const tiles = laid.flatMap((rows, c) =>
  rows.map((r) => ({
    key: `${c}-${r}`,
    x: tileX + c * 8,
    y: r * 8,
    full: c === laid.length - 1,
    fill: r < 6 ? pond.sky : r < 7 ? pond.water : pond.deep,
    drop: dropping.has(`${c}-${r}`),
  })),
)

const allPads = [
  { key: 'a', cx: 260.5, rx: 21, ...lilyPad(260.5, 50, 21, 3) },
  { key: 'b', cx: 300, rx: 8, ...lilyPad(300, 51, 8, 2) },
  { key: 'c', cx: 360.5, rx: 21, ...lilyPad(360.5, 50, 21, 3) },
  { key: 'd', cx: 410.5, rx: 21, ...lilyPad(410.5, 50, 21, 3) },
  { key: 'e', cx: 456.5, rx: 20, ...lilyPad(456.5, 50, 20, 3) },
]
const allReeds = [
  { x: 228, ...reed(228, 55, 18, -1) },
  { x: 232, ...reed(232, 57, 12, 1) },
  { x: 324, ...reed(324, 56, 14, 1) },
]
const allRipples = [
  { x: 236, y: 58, w: 5 },
  { x: 286, y: 60, w: 6 },
  { x: 322, y: 55, w: 4 },
  { x: 384, y: 59, w: 5 },
  { x: 432, y: 61, w: 6 },
]
const pads = computed(() => (pondShows.value ? allPads.filter((p) => inside(p.cx - p.rx, p.cx + p.rx)) : []))
const reeds = computed(() => (pondShows.value ? allReeds.filter((r) => inside(r.x - 2, r.x + 3)) : []))
const ripples = computed(() => (pondShows.value ? allRipples.filter((r) => inside(r.x, r.x + r.w)) : []))
// Alone on a phone, the tool's name sits at the crop's top left: the grid starts below it (row 4 on), so no tile
// line runs through the name. The full last column is the pond's own edge and stays whole.
const openSlots = computed(() => (alone.value ? slots.filter((s) => s.y >= 32) : slots))
const openTiles = computed(() => (alone.value ? tiles.filter((t) => t.full || t.y >= 32) : tiles))

// 4: the game running on the pond: the frog in the air above the far pad, its jump drawn as dots from the small
// pad, and its shadow waiting where it will land.
const airborne = { x: 340, y: 8 }
const arc = Array.from({ length: 9 }, (_, i) => {
  const t = (i + 0.5) / 9
  const x = (1 - t) ** 2 * 304 + 2 * (1 - t) * t * 318 + t * t * 340
  const y = (1 - t) ** 2 * 46 + 2 * (1 - t) * t * -2 + t * t * 34
  return { x: Math.round(x), y: Math.round(y) }
})
const landing = lilyPad(360.5, 49.5, 9, 1)

// 5: the two frogs side by side, and the two people's cursors.
const mine = { x: 390, y: 22 }
const theirs = { x: 436, y: 22 }
const you = { x: 424, y: 10 }
const mate = { x: 468, y: 8 }
const youParts = frogRows({ ...greenFrog, o: '#17181c', b: '#434754' }, pointer).flatMap((r) => r.parts)
const mateParts = frogRows({ ...greenFrog, o: '#9c1145', b: pond.cursor }, pointer).flatMap((r) => r.parts)

// The people's names, set in HTML over the picture so they stay readable at every width, placed in the crop.
const tags = computed(() => {
  const [vx, vy, vw, vh] = props.view
  return [
    { key: 'you', label: 'You', x: you.x - 1, y: you.y, end: true, color: '#434754' },
    { key: 'mate', label: 'Teammate', x: mate.x - 22, y: mate.y + 6.5, end: false, color: '#d3205f' },
  ]
    .filter((t) => t.x >= vx && t.x < vx + vw)
    .map((t) => ({
      key: t.key,
      label: t.label,
      style: {
        [t.end ? 'right' : 'left']: `${t.end ? 100 - ((t.x - vx) / vw) * 100 : ((t.x - vx) / vw) * 100}%`,
        top: `${((t.y - vy) / vh) * 100}%`,
        background: t.color,
      },
    }))
})

const run = (on: boolean | undefined) => ({
  '--wt5-run': on ? 'running' : 'paused',
  '--r2f-play': on ? 'running' : 'paused',
})
</script>

<template>
  <div class="wt5s-frame">
    <svg class="wt5s" :viewBox="view.join(' ')" shape-rendering="crispEdges" aria-hidden="true">
      <rect :width="W" height="64" :fill="only === 1 ? violet.paper : pond.chalk" />
      <path v-if="!alone" :d="violetArea" :fill="violet.paper" />

      <!-- The ground line: the canvas's table, Melody Loom's timeline, then the water. -->
      <rect v-if="shows(0)" x="0" :y="G" :width="alone ? W : 104" height="2" fill="#e2e2de" />
      <rect v-if="shows(1)" :x="alone ? 0 : 88" :y="G" :width="alone ? W : 100" height="2" :fill="violet.fold" />

      <!-- The pond from the last tile column on. -->
      <template v-if="pondShows">
        <rect :x="pondX" :width="W - pondX" :height="G" :fill="pond.sky" />
        <rect :x="pondX" :y="G" :width="W - pondX" height="8" :fill="pond.water" />
        <rect :x="pondX" :y="G + 8" :width="W - pondX" height="8" :fill="pond.deep" />
      </template>

      <!-- 1: Pixel Stitch. -->
      <g v-if="shows(0)" :style="run(played[0])">
        <rect :x="canvas.x" :y="canvas.y" :width="canvas.w" :height="canvas.h" fill="#ffffff" />
        <path :d="surface" fill="#ececea" />
        <g v-for="(c, i) in swatches" :key="c">
          <rect v-if="i === 0" x="77" :y="7 + i * 7" width="7" height="7" fill="#17181c" />
          <rect x="78" :y="8 + i * 7" width="5" height="5" :fill="c" />
        </g>
        <Frog :x="19" :y="20" draw />
      </g>

      <!-- 2: Melody Loom. -->
      <g v-if="shows(1)" :style="run(played[1])">
        <!-- Alone on a phone the crop ends at the timeline, so the notes under it stay on the long strip. -->
        <g v-if="!alone" class="wt5s-notes">
          <rect
            v-for="(n, i) in notes"
            :key="i"
            :x="n.x"
            :y="n.y"
            :width="n.w"
            height="2"
            :fill="violet.fold"
            :style="{ '--i': i }"
          />
        </g>
        <Frog :x="104" :y="20" :drawing="frogCroak" />
        <g class="wt5s-wave">
          <rect
            v-for="(b, i) in bars"
            :key="i"
            :x="b.x"
            :y="b.y"
            width="1"
            :height="b.h"
            :fill="violet.sheet"
            :style="{ '--i': i }"
          />
        </g>
      </g>

      <!-- 3: PatchWorkShop. -->
      <g v-if="pondShows" :style="run(played[2])">
        <template v-if="shows(2)">
          <rect
            v-for="s in openSlots"
          :key="`slot-${s.key}`"
          :x="s.x + 1"
          :y="s.y + 1"
          width="6"
          height="6"
          fill="none"
          stroke="#d6d6d1"
          stroke-width="0.4"
          shape-rendering="geometricPrecision"
        />
        <rect
          v-for="t in openTiles"
          :key="t.key"
          :class="{ 'wt5s-drop': t.drop }"
          :x="t.x"
          :y="t.y"
          :width="t.full ? 8 : 7"
          :height="t.full ? 8 : 7"
          :fill="t.fill"
        />
        </template>
        <rect v-for="r in ripples" :key="r.x" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="pond.ripple" />
        <g v-for="p in pads" :key="p.key">
          <path :d="p.shadow" :fill="pond.deep" />
          <path :d="p.leaf" :fill="pond.leaf" />
          <path :d="p.edge" :fill="pond.leafEdge" />
        </g>
        <g v-for="(r, i) in reeds" :key="i">
          <path :d="r.stalk" :fill="pond.stalk" />
          <path :d="r.head" :fill="pond.head" />
        </g>
        <Frog v-if="shows(2)" :x="240" :y="22" />
      </g>

      <!-- 4: Godot. -->
      <g v-if="shows(3)" :style="run(played[3])">
        <path class="wt5s-landing" :d="landing.leaf" :fill="pond.stalk" opacity="0.4" />
        <rect
          v-for="(d, i) in arc"
          :key="i"
          class="wt5s-dot"
          :x="d.x"
          :y="d.y"
          width="1"
          height="1"
          fill="#17181c"
          :style="{ '--i': i }"
        />
        <g class="wt5s-hop">
          <Frog :x="airborne.x" :y="airborne.y" :drawing="frogLeap" />
        </g>
      </g>

      <!-- 5: Backstitch. -->
      <g v-if="shows(4)" :style="run(played[4])">
        <Frog :x="mine.x" :y="mine.y" />
        <g class="wt5s-carry">
          <g :transform="`translate(${theirs.x + frogWidth} 0) scale(-1 1)`">
            <Frog :palette="blueFrog" :y="theirs.y" />
          </g>
          <g :transform="`translate(${mate.x} ${mate.y}) scale(0.45)`">
            <path v-for="(part, i) in mateParts" :key="i" :d="part.d" :fill="part.fill" />
          </g>
        </g>
        <g class="wt5s-you" :transform="`translate(${you.x} ${you.y}) scale(0.45)`">
          <path v-for="(part, i) in youParts" :key="i" :d="part.d" :fill="part.fill" />
        </g>
      </g>
    </svg>

    <span
      v-for="t in tags"
      :key="t.key"
      class="wt5s-tag"
      :class="`wt5s-tag-${t.key}`"
      aria-hidden="true"
      :style="{ ...t.style, ...run(played[4]) }"
      >{{ t.label }}</span
    >
  </div>
</template>

<style scoped>
.wt5s-frame {
  position: relative;
}

.wt5s {
  display: block;
  width: 100%;
  height: 100%;
}

.wt5s * {
  transform-box: fill-box;
}

/* 2: the notes are written, then the bars rise from the centre line, one after another. */
.wt5s-notes rect {
  transform-origin: left;
  animation: wt5s-write 0.4s var(--k2-ease) both;
  animation-delay: calc(var(--i) * 90ms);
  animation-play-state: var(--wt5-run);
}

.wt5s-wave rect {
  transform-origin: center;
  animation: wt5s-bar 0.5s var(--k2-ease) both;
  animation-delay: calc(0.3s + var(--i) * 35ms);
  animation-play-state: var(--wt5-run);
}

/* 3: the last tiles drop into place. */
.wt5s-drop {
  animation: wt5s-drop 0.5s var(--k2-ease) both;
  animation-play-state: var(--wt5-run);
}

.wt5s-drop:nth-child(odd) {
  animation-delay: 0.15s;
}

/* 4: the jump from the small pad, its trail drawn behind it, the shadow growing under it. */
.wt5s-hop {
  animation: wt5s-hop 0.7s cubic-bezier(0.3, 0, 0.3, 1) 0.2s both;
  animation-play-state: var(--wt5-run);
}

.wt5s-dot {
  animation: wt5s-in 0.15s linear both;
  animation-delay: calc(0.2s + var(--i) * 60ms);
  animation-play-state: var(--wt5-run);
}

.wt5s-landing {
  transform-origin: center;
  animation: wt5s-grow 0.6s var(--k2-ease) 0.3s both;
  animation-play-state: var(--wt5-run);
}

/* 5: the teammate brings their friend in. */
.wt5s-carry {
  animation: wt5s-carry 1s var(--k2-ease) 0.2s both;
  animation-play-state: var(--wt5-run);
}

.wt5s-tag {
  position: absolute;
  padding: 2px 7px;
  border-radius: 4px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
  pointer-events: none;
}

.wt5s-tag-mate {
  animation: wt5s-in 0.3s var(--k2-ease) 1.1s both;
  animation-play-state: var(--wt5-run);
}

@container kit-section (min-width: 1024px) {
  .wt5s-tag {
    padding: 3px 9px;
    font-size: 15px;
    line-height: 20px;
  }
}

@keyframes wt5s-in {
  from {
    opacity: 0;
  }
}

@keyframes wt5s-write {
  from {
    transform: scaleX(0);
  }
}

@keyframes wt5s-bar {
  from {
    transform: scaleY(0.1);
  }
}

@keyframes wt5s-grow {
  from {
    transform: scaleX(0.3);
    opacity: 0;
  }
}

@keyframes wt5s-drop {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
}

@keyframes wt5s-hop {
  0% {
    transform: translate(-40px, 26px);
  }
  50% {
    transform: translate(-20px, -8px);
  }
  100% {
    transform: translate(0, 0);
  }
}

@keyframes wt5s-carry {
  0% {
    transform: translate(30px, -30px);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  65% {
    transform: translate(2px, -8px);
  }
  100% {
    transform: translate(0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wt5s-frame *,
  .wt5s-tag {
    animation: none !important;
  }
}
</style>
