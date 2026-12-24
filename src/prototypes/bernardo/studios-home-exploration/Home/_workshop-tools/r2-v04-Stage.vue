<script setup lang="ts">
import { computed } from 'vue'
import Frog from './r2-Frog.vue'
import { blueFrog, frogRows, frogSwatches, frogWidth, greenFrog } from './r2-frog'
import { checker, croakBars, lilyPad, pond, reed } from './r2-pond'

// v04's one picture. Each pass (1 draw, 2 sound, 3 scene, 4 play, 5 share) adds its layer to the same pond.
// `replay` changes when a pass is chosen, so its moment plays again; `croaking` shakes the wave while the croak plays.
const props = defineProps<{ pass: number; replay: number; croaking?: boolean; label: string }>()

// Where the frog sits: on the near pad, then, once the game runs, on the far one.
const near = { x: 20, y: 29 }
const far = { x: 67, y: 33 }

const padNear = lilyPad(40.5, 57, 22, 4)
const padFar = lilyPad(87.5, 61, 21, 4)
const surface = checker(14, 23, 54, 38)
const reeds = [reed(5, 58, 20, 1), reed(9, 60, 13, 1), reed(111, 63, 22, -1), reed(115, 65, 15, -1)]

const swatches = frogSwatches(greenFrog)

// The croak's bars, centred on the frog's mouth.
const bars = croakBars.map((h, i) => ({ x: 66 + i * 3, y: 43 - Math.max(1, h) / 2, h: Math.max(1, h) }))

const ripples = [
  { x: 14, y: 69, w: 5 },
  { x: 60, y: 70, w: 7 },
  { x: 98, y: 71, w: 4 },
  { x: 34, y: 72, w: 6 },
  { x: 66, y: 51, w: 4 },
  { x: 100, y: 52, w: 3 },
  { x: 2, y: 50, w: 3 },
]

// The hop's arc, as dots from the near pad to the far one.
const arc = Array.from({ length: 7 }, (_, i) => {
  const t = (i + 1) / 8
  return { x: Math.round(40 + (88 - 40) * t), y: Math.round(26 - Math.sin(Math.PI * t) * 12 + (30 - 26) * t) }
})

// In the finished game the frog is caught mid-hop above its pad, croaking at its new friend: the earlier passes
// (its sound, the game running) stay visible in the still.
const lift = 7
const frogAt = computed(() => (props.pass === 5 ? { x: far.x, y: far.y - lift } : props.pass >= 4 ? far : near))
const hopShadow = lilyPad(87.5, 58.5, 8, 1)
// The croak beside the frog's mouth, as seven pixel bars.
const smallCroak = [1, 3, 5, 2, 4, 2, 1].map((h, i) => ({ x: 58 + i * 2, y: 40 - Math.floor(h / 2), h }))

// The teammate's cursor and name, one object, just left of the friend and pointing at it.
const cursorAt = { x: near.x - 2, y: near.y + 1 }

// On a phone, two small clusters of cattails at the picture's edges keep it a composed miniature.
const phoneReeds = [reed(4, 60, 14, 1), reed(116, 62, 10, -1)]

// A plain arrow pointer in the teammate's colour.
const cursorParts = frogRows({ ...greenFrog, o: '#9c1145', b: pond.cursor }, [
  'o........',
  'oo.......',
  'obo......',
  'obbo.....',
  'obbbo....',
  'obbbbo...',
  'obbbbbo..',
  'obbbbbbo.',
  'obbbbbbbo',
  'obbbbbooo',
  'obboobo..',
  'obo.obbo.',
  'oo..obbo.',
  '.....oo..',
]).flatMap((row) => row.parts)

// The rings the friend makes when it lands.
const rings = [
  { x: 13, y: 59, w: 3 },
  { x: 65, y: 59, w: 3 },
  { x: 8, y: 62, w: 4 },
  { x: 69, y: 62, w: 4 },
]
</script>

<template>
  <div class="wt4s-frame">
  <svg
    class="wt4s"
    :class="`wt4s-pass-${pass}`"
    viewBox="0 12 120 63"
    shape-rendering="crispEdges"
    role="img"
    :aria-label="label"
  >
    <rect class="wt4s-ground" y="12" width="120" height="63" :fill="pass >= 3 ? pond.sky : pond.chalk" />

    <!-- 1: the drawing surface and the colours picked. -->
    <g v-if="pass === 1" :key="`draw-${replay}`" class="wt4s-fade">
      <rect x="14" y="23" width="54" height="38" fill="#ffffff" />
      <path :d="surface" fill="#ececea" />
      <g v-for="(c, i) in swatches" :key="c">
        <rect v-if="i === 0" x="74" :y="24 + i * 6" width="6" height="6" fill="#17181c" />
        <rect :x="75" :y="25 + i * 6" width="4" height="4" :fill="c" />
      </g>
    </g>

    <!-- 3: the pond, laid under the frog. -->
    <g v-if="pass >= 3" :key="`pond-${pass === 3 ? replay : 'kept'}`" :class="{ 'wt4s-lay': pass === 3 }">
      <g class="wt4s-water">
        <rect y="47" width="120" height="28" :fill="pond.water" />
        <rect y="66" width="120" height="9" :fill="pond.deep" />
      </g>
      <g class="wt4s-ripples" :class="{ 'wt4s-drift': pass >= 4 }">
        <rect v-for="r in ripples" :key="r.x" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="pond.ripple" />
      </g>
      <g class="wt4s-pad" style="--i: 0">
        <path :d="padNear.shadow" :fill="pond.deep" />
        <path :d="padNear.leaf" :fill="pond.leaf" />
        <path :d="padNear.edge" :fill="pond.leafEdge" />
      </g>
      <g class="wt4s-pad" style="--i: 1">
        <path :d="padFar.shadow" :fill="pond.deep" />
        <path :d="padFar.leaf" :fill="pond.leaf" />
        <path :d="padFar.edge" :fill="pond.leafEdge" />
      </g>
      <g v-for="(r, i) in reeds" :key="i" class="wt4s-reed" :style="{ '--i': i }">
        <path :d="r.stalk" :fill="pond.stalk" />
        <path :d="r.head" :fill="pond.head" />
      </g>
      <g v-for="(r, i) in phoneReeds" :key="`p${i}`" class="wt4s-reed wt4s-reed-phone" :style="{ '--i': i }">
        <path :d="r.stalk" :fill="pond.stalk" />
        <path :d="r.head" :fill="pond.head" />
      </g>
    </g>

    <!-- 2: the croak, as a wave from the frog's mouth. -->
    <g v-if="pass === 2" :key="`wave-${replay}`" class="wt4s-wave" :class="{ 'wt4s-croak': croaking }">
      <rect
        v-for="(b, i) in bars"
        :key="i"
        :x="b.x"
        :y="b.y"
        width="2"
        :height="b.h"
        :fill="pond.wave"
        :style="{ '--i': i }"
      />
    </g>

    <!-- 4: the hop's path, while the game runs in the editor. -->
    <g v-if="pass === 4" :key="`arc-${replay}`" class="wt4s-arc">
      <rect v-for="(d, i) in arc" :key="i" :x="d.x" :y="d.y" width="1" height="1" fill="#17181c" :style="{ '--i': i }" />
    </g>

    <!-- 5: the teammate's friend: it hops in from the cursor, turned to face the first frog, and lands with two
         rings on the water. -->
    <g v-if="pass === 5" :key="`rings-${replay}`" class="wt4s-rings">
      <rect v-for="r in rings" :key="`${r.x}-${r.y}`" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="pond.ripple" />
    </g>
    <!-- 5: the first frog's shadow on its pad while it is in the air, and its croak, kept from the sound pass. -->
    <g v-if="pass === 5" :key="`air-${replay}`" class="wt4s-air">
      <path :d="hopShadow.leaf" :fill="pond.stalk" opacity="0.45" />
      <rect v-for="(b, i) in smallCroak" :key="i" :x="b.x" :y="b.y" width="1" :height="b.h" :fill="pond.wave" />
    </g>
    <g v-if="pass === 5" :key="`friend-${replay}`" class="wt4s-carry">
      <g :transform="`translate(${near.x + frogWidth} 0) scale(-1 1)`">
        <Frog :palette="blueFrog" :y="near.y" />
      </g>
    </g>

    <g :key="`frog-${pass === 4 || pass === 1 ? replay : pass >= 4 ? 'far' : 'near'}`" :class="{ 'wt4s-hop': pass === 4, 'wt4s-lift': pass === 5 }">
      <Frog :x="frogAt.x" :y="frogAt.y" :draw="pass === 1" />
    </g>

    <!-- 4: Godot's selection handles around the frog. -->
    <g v-if="pass === 4" :key="`select-${replay}`" class="wt4s-select" :stroke="pond.godot" stroke-width="0.7" fill="none">
      <path :d="`M${far.x - 2} ${far.y + 3}v-5h5`" />
      <path :d="`M${far.x + 38} ${far.y - 2}h5v5`" />
      <path :d="`M${far.x + 43} ${far.y + 26}v5h-5`" />
      <path :d="`M${far.x + 3} ${far.y + 31}h-5v-5`" />
    </g>

    <!-- 5: the teammate's cursor brings the friend and stays beside it. Its name is set in HTML below, so it keeps
         a readable size on a phone. -->
    <g v-if="pass === 5" :key="`cursor-${replay}`" class="wt4s-cursor">
      <g :transform="`translate(${cursorAt.x} ${cursorAt.y}) scale(0.45)`">
        <path v-for="(part, i) in cursorParts" :key="i" :d="part.d" :fill="part.fill" />
      </g>
    </g>
  </svg>
  <span
    v-if="pass === 5"
    :key="`tag-${replay}`"
    class="wt4s-tag"
    aria-hidden="true"
    :style="{ right: `${((120 - (cursorAt.x - 1)) / 120) * 100}%`, top: `${((cursorAt.y - 1 - 12) / 63) * 100}%` }"
    >Teammate</span
  >
  </div>
</template>

<style scoped>
.wt4s {
  display: block;
  width: 100%;
  height: auto;
}

.wt4s-ground {
  transition: fill 0.45s var(--k2-ease);
}

.wt4s * {
  transform-box: fill-box;
}

.wt4s-fade {
  animation: wt4s-in 0.3s var(--k2-ease) both;
}

/* 2: the bars rise from the centre line, one after another. */
.wt4s-wave rect {
  transform-origin: center;
  animation: wt4s-bar 0.5s var(--k2-ease) both;
  animation-delay: calc(var(--i) * 40ms);
}

.wt4s-croak rect {
  animation: wt4s-shake 0.24s ease-in-out 2 both;
  animation-delay: calc(var(--i) * 12ms);
}

/* 3: water rises, pads settle, reeds grow. */
.wt4s-lay .wt4s-water {
  animation: wt4s-rise 0.5s var(--k2-ease) both;
}

.wt4s-lay .wt4s-ripples {
  animation: wt4s-in 0.4s var(--k2-ease) 0.3s both;
}

.wt4s-lay .wt4s-pad {
  animation: wt4s-settle 0.45s var(--k2-ease) both;
  animation-delay: calc(0.2s + var(--i) * 120ms);
}

.wt4s-lay .wt4s-reed {
  transform-origin: bottom;
  animation: wt4s-grow 0.45s var(--k2-ease) both;
  animation-delay: calc(0.35s + var(--i) * 70ms);
}

/* 4: the game runs: the ripples drift, slowly and evenly. */
.wt4s-drift {
  animation: wt4s-drift 6s steps(6, end) infinite;
  animation-play-state: var(--kit-play, running);
}

.wt4s-hop {
  animation: wt4s-hop 0.7s cubic-bezier(0.3, 0, 0.3, 1) both;
}

.wt4s-arc rect {
  animation: wt4s-in 0.2s linear both;
  animation-delay: calc(0.1s + var(--i) * 70ms);
}

.wt4s-select {
  animation: wt4s-in 0.25s var(--k2-ease) 0.65s both;
}

/* 5: the friend comes in on the cursor and hops down onto the pad; the rings spread as it lands; the cursor
   stays to say who added it. */
.wt4s-carry {
  animation: wt4s-carry 1s var(--k2-ease) both;
}

.wt4s-cursor {
  animation: wt4s-bring 1s var(--k2-ease) both;
}

.wt4s-rings {
  animation: wt4s-in 0.3s var(--k2-ease) 0.85s both;
}

/* The first frog jumps up to greet the friend as it lands; its croak and shadow follow. */
.wt4s-lift {
  animation: wt4s-lift 0.5s var(--k2-ease) 0.8s both;
}

.wt4s-air {
  animation: wt4s-in 0.3s var(--k2-ease) 1s both;
}

.wt4s-frame {
  position: relative;
}

/* The teammate's name: a small flag beside the cursor, readable at every width. */
.wt4s-tag {
  position: absolute;
  padding: 2px 7px;
  border-radius: 4px;
  background: #d3205f;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
  animation: wt4s-in 0.3s var(--k2-ease) 0.7s both;
}

@container kit-section (min-width: 1024px) {
  .wt4s-tag {
    padding: 3px 9px;
    font-size: 15px;
    line-height: 20px;
  }
}

/* On a phone the four tall reeds would crowd the frogs: two small clusters at the edges stand in for them, and the
   teammate's name moves up into the sky above the friend's head. */
.wt4s-reed-phone {
  display: none;
}

@container kit-section (max-width: 639px) {
  .wt4s-reed {
    display: none;
  }

  .wt4s-reed.wt4s-reed-phone {
    display: inline;
  }

  .wt4s-tag {
    top: 13% !important;
    right: auto !important;
    left: 16px;
  }
}

@keyframes wt4s-in {
  from {
    opacity: 0;
  }
}

@keyframes wt4s-out {
  to {
    opacity: 0;
  }
}

@keyframes wt4s-bar {
  from {
    transform: scaleY(0.1);
  }
}

@keyframes wt4s-shake {
  50% {
    transform: scaleY(1.5);
  }
}

@keyframes wt4s-rise {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

@keyframes wt4s-settle {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}

@keyframes wt4s-grow {
  from {
    transform: scaleY(0);
  }
}

@keyframes wt4s-drift {
  to {
    transform: translateX(6px);
  }
}

@keyframes wt4s-hop {
  0% {
    transform: translate(-47px, -4px);
  }
  50% {
    transform: translate(-23px, -16px);
  }
  100% {
    transform: translate(0, 0);
  }
}

@keyframes wt4s-lift {
  from {
    transform: translateY(7px);
  }
}

@keyframes wt4s-carry {
  0% {
    transform: translate(46px, -26px);
  }
  65% {
    transform: translate(2px, -9px);
  }
  100% {
    transform: translate(0, 0);
  }
}

@keyframes wt4s-bring {
  0% {
    transform: translate(46px, -26px);
  }
  65% {
    transform: translate(2px, -9px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wt4s-ground {
    transition: none;
  }

  .wt4s *,
  .wt4s-tag {
    animation: none !important;
  }
}
</style>
