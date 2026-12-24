<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useSection } from '../_kit/motion'
import { papers, type PaperId } from '../_kit2/tokens'
import animation from './art/origami/animation.webp'
import narrative from './art/origami/narrative.webp'
import gameFeel from './art/origami/game-feel.webp'
import music from './art/origami/music.webp'
import progression from './art/origami/progression.webp'
import qa from './art/origami/qa.webp'

// Closing CTA v04: one square of paper folds itself, corner by corner, into an origami skill, holds, opens flat
// again, and folds the next skill from a sheet of its colour. `hurry` (Start Today pointed at or focused) cuts
// the hold short: the next fold comes at once. Under reduced motion it rests on the first finished piece.
const props = withDefaults(defineProps<{ hurry?: boolean }>(), { hurry: false })

// Each sheet is the colour the piece is mostly folded from, so the paper reads as becoming it.
// It opens on the headphones: the strongest silhouette of the six and not a book (the first round's book was
// disliked).
const pieces: { name: string; art: string; paper: PaperId }[] = [
  { name: 'Music & Sound', art: music, paper: 'plum' },
  { name: 'Quality Assurance & Playtesting', art: qa, paper: 'berry' },
  { name: 'Game Feel & UX', art: gameFeel, paper: 'cobalt' },
  { name: 'Progression & Motivation', art: progression, paper: 'butter' },
  { name: 'Animation & Effects', art: animation, paper: 'plum' },
  { name: 'Narrative & Storytelling', art: narrative, paper: 'leaf' },
]

// The steps and how long each one stays. 0 flat, 1 creased, 2–5 one more corner folded each, 6 the finished
// piece, 7 back to the folded square, 8 open flat, 9 the next colour comes over the sheet.
const durations = [700, 650, 620, 620, 620, 760, 5200, 560, 700, 520]
const held = 6

const { running, reduced } = useSection()
// It arrives finished, holds a little longer the first time, then opens and folds the next one.
const step = ref(held)
let first = true
const index = ref(0)
// The colour change at step 9 is a fade; going back to step 0 swaps the colours under it without one.
const swapping = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const piece = computed(() => pieces[index.value]!)
const next = computed(() => pieces[(index.value + 1) % pieces.length]!)
const shown = computed(() => (reduced.value ? held : step.value))

const look = computed(() => ({
  '--cc4f-front': papers[piece.value.paper].sheet,
  '--cc4f-back': papers[piece.value.paper].paper,
  '--cc4f-turn': papers[piece.value.paper].fold,
  '--cc4f-crease': papers[piece.value.paper].ink,
  '--cc4f-next': papers[next.value.paper].sheet,
}))

function advance() {
  if (step.value === durations.length - 1) {
    swapping.value = true
    index.value = (index.value + 1) % pieces.length
    step.value = 0
    requestAnimationFrame(() => requestAnimationFrame(() => (swapping.value = false)))
  } else {
    step.value += 1
  }
  schedule()
}

function schedule() {
  clearTimeout(timer)
  if (!running.value) return
  const wait = first && step.value === held ? 6500 : durations[step.value]!
  first = false
  timer = setTimeout(advance, wait)
}

// Off screen it goes back to the finished piece, so nobody returns to a half-folded sheet.
watch(
  running,
  (on) => {
    if (on) return schedule()
    clearTimeout(timer)
    step.value = held
    first = true
  },
  { immediate: true },
)
watch(
  () => props.hurry,
  (hurry) => {
    if (hurry && running.value && step.value === held) advance()
  },
)
onBeforeUnmount(() => clearTimeout(timer))

const corners = ['tl', 'br', 'tr', 'bl'] as const
</script>

<template>
  <figure
    class="cc4f"
    :class="[`cc4f-step-${shown}`, { 'cc4f-swapping': swapping, 'cc4f-still': reduced }]"
    :style="look"
    role="img"
    :aria-label="`A square of paper folds itself into each skill in turn. Now: ${piece.name}.`"
  >
    <div class="cc4f-stage">
      <div class="cc4f-turn">
        <div class="cc4f-sheet">
          <span class="cc4f-base" />
          <span
            v-for="(corner, order) in corners"
            :key="corner"
            class="cc4f-flap"
            :class="[`cc4f-flap-${corner}`, { 'cc4f-down': shown >= order + 2 && shown <= 7 }]"
          >
            <span class="cc4f-face cc4f-front" />
            <span class="cc4f-face cc4f-back" />
          </span>
          <svg class="cc4f-creases" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 0.5 L99.5 50 L50 99.5 L0.5 50 Z" />
          </svg>
          <span class="cc4f-next" />
        </div>
      </div>
      <img
        v-for="(each, at) in pieces"
        :key="each.name"
        class="cc4f-piece"
        :class="{ 'cc4f-current': at === index }"
        :src="each.art"
        alt=""
        draggable="false"
      />
    </div>
  </figure>
</template>

<style scoped>
.cc4f {
  display: grid;
  justify-items: center;
  gap: 20px;
  width: 100%;
  margin: 0;
}

/* 560 × 500: the finished piece is drawn up to 520px wide, the flat sheet 460px square, so both read as the
   same paper. */
.cc4f-stage {
  position: relative;
  width: min(100%, 560px);
  aspect-ratio: 560 / 500;
  perspective: 1600px;
}

/* The sheet as a whole: it turns into the piece at step 6 and back at step 7. */
.cc4f-turn {
  position: absolute;
  top: 4.1%;
  left: 9%;
  width: 82%;
  aspect-ratio: 1;
  transition:
    transform 0.6s var(--k2-ease),
    opacity 0.45s var(--k2-ease);
  transform-style: preserve-3d;
}

.cc4f-step-6 .cc4f-turn {
  opacity: 0;
  transform: scale(0.5) rotate(45deg);
}

.cc4f-sheet {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}

.cc4f-base,
.cc4f-face,
.cc4f-next {
  position: absolute;
  inset: 0;
}

.cc4f-base {
  background: var(--cc4f-front);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
}

.cc4f-flap {
  position: absolute;
  inset: 0;
  transition: transform 0.6s var(--k2-ease);
  transform-style: preserve-3d;
}

.cc4f-face {
  backface-visibility: hidden;
}

.cc4f-front {
  background: var(--cc4f-front);
}

/* The other side of the paper is pale, lit a little from the corner it came from. */
.cc4f-back {
  transform: rotateY(180deg);
}

/* Each corner folds over the line between its two edge midpoints, towards the viewer, onto the centre. */
.cc4f-flap-tl {
  transform-origin: 25% 25%;
}

.cc4f-flap-tl .cc4f-front {
  clip-path: polygon(0 0, 50.4% 0, 0 50.4%);
}

.cc4f-flap-tl .cc4f-back {
  background: linear-gradient(135deg, var(--cc4f-turn), var(--cc4f-back) 70%);
  clip-path: polygon(100% 0, 49.6% 0, 100% 50.4%);
}

.cc4f-flap-tl.cc4f-down {
  transform: translateZ(1px) rotate3d(1, -1, 0, -180deg);
}

.cc4f-flap-br {
  transform-origin: 75% 75%;
}

.cc4f-flap-br .cc4f-front {
  clip-path: polygon(100% 100%, 49.6% 100%, 100% 49.6%);
}

.cc4f-flap-br .cc4f-back {
  background: linear-gradient(-45deg, var(--cc4f-turn), var(--cc4f-back) 70%);
  clip-path: polygon(0 100%, 50.4% 100%, 0 49.6%);
}

.cc4f-flap-br.cc4f-down {
  transform: translateZ(2px) rotate3d(1, -1, 0, 180deg);
}

.cc4f-flap-tr {
  transform-origin: 75% 25%;
}

.cc4f-flap-tr .cc4f-front {
  clip-path: polygon(100% 0, 100% 50.4%, 49.6% 0);
}

.cc4f-flap-tr .cc4f-back {
  background: linear-gradient(45deg, var(--cc4f-back) 30%, var(--cc4f-turn));
  clip-path: polygon(0 0, 0 50.4%, 50.4% 0);
}

.cc4f-flap-tr.cc4f-down {
  transform: translateZ(3px) rotate3d(1, 1, 0, -180deg);
}

.cc4f-flap-bl {
  transform-origin: 25% 75%;
}

.cc4f-flap-bl .cc4f-front {
  clip-path: polygon(0 100%, 0 49.6%, 50.4% 100%);
}

.cc4f-flap-bl .cc4f-back {
  background: linear-gradient(-135deg, var(--cc4f-back) 30%, var(--cc4f-turn));
  clip-path: polygon(100% 100%, 100% 49.6%, 49.6% 100%);
}

.cc4f-flap-bl.cc4f-down {
  transform: translateZ(4px) rotate3d(1, 1, 0, 180deg);
}

/* The creases show for a moment before the first fold, as a hand would press them. */
.cc4f-creases {
  position: absolute;
  inset: 0;
  overflow: visible;
  opacity: 0;
  transform: translateZ(6px);
  transition: opacity 0.4s var(--k2-ease);
  pointer-events: none;
}

.cc4f-creases path {
  fill: none;
  stroke: var(--cc4f-crease);
  stroke-opacity: 0.45;
  stroke-width: 0.5;
  vector-effect: non-scaling-stroke;
}

.cc4f-step-1 .cc4f-creases {
  opacity: 1;
}

/* The next colour comes over the open sheet, then becomes the sheet. */
.cc4f-next {
  background: var(--cc4f-next);
  opacity: 0;
  transform: translateZ(8px);
  transition: opacity 0.45s var(--k2-ease);
}

.cc4f-step-9 .cc4f-next {
  opacity: 1;
}

.cc4f-swapping .cc4f-next,
.cc4f-swapping .cc4f-flap,
.cc4f-swapping .cc4f-turn {
  transition: none;
}

.cc4f-piece {
  position: absolute;
  top: 3%;
  z-index: 2;
  left: 3.6%;
  width: 92.8%;
  height: 94%;
  object-fit: contain;
  opacity: 0;
  transform: scale(0.72) rotate(-8deg);
  transition:
    transform 0.6s var(--k2-ease),
    opacity 0.4s var(--k2-ease);
  pointer-events: none;
  user-select: none;
}

.cc4f-step-6 .cc4f-current {
  opacity: 1;
  transform: none;
  transition-delay: 0.12s;
}


.cc4f-still * {
  transition: none !important;
}
</style>
