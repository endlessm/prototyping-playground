<script setup lang="ts">
import { ref, watch } from 'vue'
import { useSection } from '../_kit/motion'
import aesthetics from './art/origami/aesthetics.webp'
import core from './art/origami/core.webp'
import gameFeel from './art/origami/game-feel.webp'
import music from './art/origami/music.webp'
import narrative from './art/origami/narrative.webp'
import project from './art/origami/project.webp'
import publishing from './art/origami/publishing.webp'
import qa from './art/origami/qa.webp'
import systems from './art/origami/systems.webp'
// Copies with their loose bits (sparkles, speed dashes, sound marks, diamonds) masked out and the trophy's handle
// holes opened, so every piece is one object standing on the ground.
import animation from './r2-art/animation.webp'
import marketing from './r2-art/marketing.webp'
import optimization from './r2-art/optimization.webp'
import progression from './r2-art/progression.webp'

// Closing CTA v06: the 13 origami skills as one still life, like a class photo: a back row of the large pieces
// rising to the rocket, and a front row of the small ones standing on a shared ground line over the back row's
// feet. Each piece overlaps its neighbours by 20px or more; the smallest stand partly behind the large ones. The
// phone has its own, tighter arrangement. They settle once when the section is first seen, back row first.
// Pointing at one lifts it and names it; `lift` (Start Today pointed at or focused) raises the rocket.
const props = withDefaults(defineProps<{ lift?: boolean }>(), { lift: false })

// A stage for each width, in px: the desktop one 800 × 404, the phone's 400 × 270.
const desk = { width: 800, height: 404 }
const phone = { width: 400, height: 270 }

interface Piece {
  name: string
  art: string
  // Its picture's width over height.
  ratio: number
  // Left edge, ground line (from the top) and width on each stage, and its place front to back.
  d: [number, number, number]
  p: [number, number, number]
  z: number
}

const backD = 314
const frontD = 390
const backP = 182
const frontP = 244

// Three leads at the back (the headphones, the storefront and the rocket, the peak); the front row a little
// narrower, its feet staggered by a few px so it reads as people standing, not a shelf.
const placed: Piece[] = [
  { name: 'Animation & Effects', art: animation, ratio: 838 / 955, d: [720, backD, 80], p: [348, backP - 10, 52], z: 3 },
  { name: 'Project & Workflow Management', art: project, ratio: 992 / 761, d: [0, backD, 128], p: [-6, backP, 100], z: 2 },
  { name: 'Progression & Motivation', art: progression, ratio: 847 / 883, d: [672, backD, 118], p: [306, backP + 6, 76], z: 2 },
  { name: 'Music & Sound', art: music, ratio: 944 / 856, d: [78, backD, 245], p: [48, backP, 130], z: 3 },
  { name: 'Optimization & Performance', art: optimization, ratio: 657 / 961, d: [515, backD, 205], p: [244, backP - 12, 120], z: 4 },
  { name: 'Publishing & Distribution', art: publishing, ratio: 744 / 740, d: [292, backD, 265], p: [142, backP, 135], z: 5 },
  { name: 'Narrative & Storytelling', art: narrative, ratio: 1167 / 778, d: [70, frontD, 145], p: [0, frontP, 96], z: 10 },
  { name: 'Game Feel & UX', art: gameFeel, ratio: 884 / 789, d: [619, frontD, 102], p: [330, frontP, 70], z: 10 },
  { name: 'Aesthetics & Visual Design', art: aesthetics, ratio: 1008 / 790, d: [193, frontD - 12, 122], p: [72, frontP, 84], z: 11 },
  { name: 'Marketing', art: marketing, ratio: 787 / 841, d: [543, frontD, 98], p: [296, frontP, 64], z: 11 },
  { name: 'Core Gameplay & Mechanics', art: core, ratio: 943 / 945, d: [293, frontD - 20, 108], p: [136, frontP, 76], z: 12 },
  { name: 'Gameplay & Systems Programming', art: systems, ratio: 881 / 839, d: [457, frontD - 8, 108], p: [242, frontP, 74], z: 12 },
  { name: 'Quality Assurance & Playtesting', art: qa, ratio: 794 / 817, d: [379, frontD - 16, 100], p: [192, frontP, 70], z: 13 },
]

const pct = (value: number, of: number) => `${((value / of) * 100).toFixed(3)}%`

const pieces = placed.map((piece) => ({
  ...piece,
  rocket: piece.art === optimization,
  style: {
    zIndex: piece.z,
    aspectRatio: piece.ratio,
    '--cc6p-dl': pct(piece.d[0], desk.width),
    '--cc6p-db': pct(desk.height - piece.d[1], desk.height),
    '--cc6p-dw': pct(piece.d[2], desk.width),
    '--cc6p-pl': pct(piece.p[0], phone.width),
    '--cc6p-pb': pct(phone.height - piece.p[1], phone.height),
    '--cc6p-pw': pct(piece.p[2], phone.width),
    '--cc6p-row': piece.z < 10 ? 0 : 1,
  },
}))

const { reduced, onScreen } = useSection()
const settled = ref(false)
watch(
  [onScreen, reduced],
  () => {
    if (reduced.value || onScreen.value) settled.value = true
  },
  { immediate: true },
)

const pointed = ref<string>()
</script>

<template>
  <div
    class="cc6p"
    :class="{ 'cc6p-settled': settled, 'cc6p-still': reduced, 'cc6p-lift': props.lift }"
  >
    <ul class="cc6p-group" aria-label="The 13 skills, as origami pieces">
      <li
        v-for="piece in pieces"
        :key="piece.name"
        class="cc6p-piece"
        :class="{ 'cc6p-rocket': piece.rocket }"
        :style="piece.style"
        @pointerenter="pointed = piece.name"
        @pointerleave="pointed = undefined"
      >
        <img :src="piece.art" :alt="piece.name" draggable="false" />
      </li>
    </ul>
    <p class="cc6p-name" aria-hidden="true">{{ pointed }}</p>
  </div>
</template>

<style scoped>
.cc6p {
  position: relative;
  padding-block: 12px;
}

.cc6p-group {
  position: relative;
  aspect-ratio: 400 / 270;
  margin: 0;
  padding: 0;
  list-style: none;
}

.cc6p-piece {
  position: absolute;
  bottom: var(--cc6p-pb);
  left: var(--cc6p-pl);
  width: var(--cc6p-pw);
  opacity: 0;
  transform: translateY(20px);
  transition:
    transform 0.5s var(--k2-ease),
    opacity 0.4s var(--k2-ease);
  transition-delay: calc(var(--cc6p-row) * 120ms);
}

/* One soft contact shadow where the piece meets the ground. */
.cc6p-piece::after {
  position: absolute;
  right: 10%;
  bottom: -5px;
  left: 10%;
  height: 10px;
  background: radial-gradient(closest-side, rgb(23 24 28 / 0.16), rgb(23 24 28 / 0));
  content: '';
  pointer-events: none;
}

.cc6p-settled .cc6p-piece {
  opacity: 1;
  transform: none;
}

.cc6p-piece img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom;
  transition: transform 0.3s var(--k2-ease);
  user-select: none;
}

@media (hover: hover) {
  .cc6p-settled .cc6p-piece:hover {
    z-index: 20 !important;
    transition-delay: 0s;
  }

  .cc6p-piece:hover img {
    transform: translateY(-10px) rotate(-3deg);
  }
}

.cc6p-rocket img {
  transition-duration: 0.4s;
}

.cc6p-lift .cc6p-rocket img {
  transform: translateY(-24px);
}

.cc6p-name {
  display: none;
}

.cc6p-still .cc6p-piece,
.cc6p-still .cc6p-piece img {
  transition: none;
}

@container kit-section (min-width: 1024px) {
  .cc6p {
    /* Room under the group for the name of the piece pointed at. */
    padding: 0 0 44px;
  }

  .cc6p-group {
    aspect-ratio: 800 / 404;
  }

  .cc6p-piece {
    bottom: var(--cc6p-db);
    left: var(--cc6p-dl);
    width: var(--cc6p-dw);
  }

  .cc6p-name {
    position: absolute;
    bottom: 0;
    left: 0;
    display: block;
    min-height: 24px;
    margin: 0;
    color: var(--k2-text);
    font-size: 15px;
    font-weight: 600;
    line-height: 24px;
  }
}
</style>
