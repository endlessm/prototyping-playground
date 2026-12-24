<!-- @studio-id 242rxnnazpzdqy4c -->
<!-- Every logo texture in one place: the logo never moves or changes size, only its material swaps. A random run, with repeats, that speeds up as it goes and always ends on Clay, which holds before the next run. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import amber from './_assets/logo-amber-crystal.webp'
import botanical from './_assets/logo-botanical.webp'
import circuit from './_assets/logo-circuit-board.webp'
import clay from './_assets/logo-clay.webp'
import cyberpunk from './_assets/logo-cyberpunk.webp'
import embroidery from './_assets/logo-embroidery.webp'
import wood from './_assets/logo-enchanted-wood.webp'
import fur from './_assets/logo-fur.webp'
import glass from './_assets/logo-glass.webp'
import glossy from './_assets/logo-glossy-inflated.webp'
import gold from './_assets/logo-gold-balloon.webp'
import ice from './_assets/logo-ice.webp'
import knit from './_assets/logo-knit.webp'
import overgrown from './_assets/logo-overgrown.webp'
import pillow from './_assets/logo-pillow.webp'
import pixel from './_assets/logo-pixel-fragments.webp'
import felt from './_assets/logo-plush-felt.webp'
import rope from './_assets/logo-rope.webp'
import gradient from './_assets/logo-soft-gradient.webp'
import tron from './_assets/logo-tron.webp'
import voxel from './_assets/logo-voxel.webp'
import patchwork from './_assets/logo-patchwork.webp'
import origami from './_assets/logo-origami.webp'
import lowPoly from './_assets/logo-low-poly.webp'
import blueprint from './_assets/logo-blueprint.webp'
import bricks from './_assets/logo-bricks.webp'
import gummy from './_assets/logo-gummy.webp'
import chrome from './_assets/logo-liquid-chrome.webp'
import ceramic from './_assets/logo-ceramic.webp'
import neon from './_assets/logo-neon.webp'
import sprinkles from './_assets/logo-sprinkles.webp'

// Each picture was generated on its own, so the logo sits slightly differently in each. `fit` moves and scales
// each one onto Clay's outline (measured from the pictures' outlines), so the ring never jumps between styles.
const textures = [
  { name: 'Clay', art: clay, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Puffy pillow', art: pillow, fit: { scale: 1.0, x: 0.0, y: 0.85 } },
  { name: 'Glass', art: glass, fit: { scale: 1.015, x: -0.48, y: 0.0 } },
  { name: 'Knit', art: knit, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Botanical', art: botanical, fit: { scale: 1.015, x: 0.48, y: -0.85 } },
  { name: 'Pixel fragments', art: pixel, fit: { scale: 1.085, x: 1.44, y: -0.85 } },
  { name: 'Cyberpunk', art: cyberpunk, fit: { scale: 1.015, x: -0.48, y: -0.85 } },
  { name: 'Overgrown', art: overgrown, fit: { scale: 0.965, x: 0.0, y: 2.55 } },
  { name: 'Embroidery', art: embroidery, fit: { scale: 1.02, x: 0.0, y: -0.85 } },
  { name: 'Ice', art: ice, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Enchanted wood', art: wood, fit: { scale: 1.02, x: 0.48, y: 0.85 } },
  { name: 'Glossy inflated', art: glossy, fit: { scale: 1.0, x: 0.0, y: -0.85 } },
  { name: 'Gold balloon', art: gold, fit: { scale: 1.03, x: 0.96, y: -1.7 } },
  { name: 'Plush felt', art: felt, fit: { scale: 1.02, x: 0.0, y: -0.85 } },
  { name: 'Rope', art: rope, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Circuit board', art: circuit, fit: { scale: 1.015, x: -0.48, y: 0.0 } },
  { name: 'Soft gradient', art: gradient, fit: { scale: 1.045, x: 0.0, y: 0.0 } },
  { name: 'Fur', art: fur, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Amber crystal', art: amber, fit: { scale: 1.015, x: -0.48, y: 0.0 } },
  { name: 'Voxel', art: voxel, fit: { scale: 1.015, x: -0.48, y: 0.0 } },
  { name: 'Tron', art: tron, fit: { scale: 1.03, x: -0.48, y: 0.85 } },
  { name: 'Patchwork', art: patchwork, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Origami', art: origami, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Low poly', art: lowPoly, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Blueprint', art: blueprint, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Bricks', art: bricks, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Gummy', art: gummy, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Liquid chrome', art: chrome, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Ceramic', art: ceramic, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
  { name: 'Neon', art: neon, fit: { scale: 1.02, x: 0.0, y: 0.0 } },
  { name: 'Sprinkles', art: sprinkles, fit: { scale: 1.0, x: 0.0, y: 0.0 } },
]

const CLAY = 0
const STEPS = 64
const SLOWEST = 520
const FASTEST = 55
const HOLD = 2600

// A random run where repeats are fine but never twice in a row, and Clay always lands last.
function makeRun() {
  const run: number[] = []
  for (let i = 0; i < STEPS - 1; i++) {
    let next = Math.floor(Math.random() * textures.length)
    while (next === run[i - 1] || (i === STEPS - 2 && next === CLAY)) {
      next = Math.floor(Math.random() * textures.length)
    }
    run.push(next)
  }
  run.push(CLAY)
  return run
}

const run = ref(makeRun())
const step = ref(STEPS - 1)
const ready = ref(false)
const playing = ref(true)
const calm = ref(false)
let timer = 0

const index = computed(() => run.value[step.value]!)
const current = computed(() => textures[index.value]!)

// Each swap is a little quicker than the one before; Clay, at the end, holds.
function holdFor(i: number) {
  if (i === STEPS - 1) return HOLD
  if (calm.value) return 900
  const t = i / (STEPS - 2)
  return Math.round(SLOWEST * (FASTEST / SLOWEST) ** (t * t * 0.6 + t * 0.4))
}

function advance() {
  if (step.value === STEPS - 1) {
    run.value = makeRun()
    step.value = 0
  } else {
    step.value++
  }
}

function schedule() {
  clearTimeout(timer)
  if (!playing.value) return
  timer = window.setTimeout(() => {
    advance()
    schedule()
  }, holdFor(step.value))
}

function toggle() {
  playing.value = !playing.value
  schedule()
}

function onKey(event: KeyboardEvent) {
  if (event.code !== 'Space') return
  event.preventDefault()
  toggle()
}

onMounted(async () => {
  calm.value = matchMedia('(prefers-reduced-motion: reduce)').matches
  // Every picture is decoded before the run starts, so no swap ever shows an empty frame.
  await Promise.all(
    textures.map((t) => {
      const img = new Image()
      img.src = t.art
      return img.decode().catch(() => undefined)
    }),
  )
  ready.value = true
  schedule()
  addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  removeEventListener('keydown', onKey)
})
</script>

<template>
  <main class="stage">
    <div class="reel">
      <img
        v-for="(texture, i) in textures"
        :key="texture.name"
        class="art"
        :class="{ on: i === index }"
        :style="{
          transform: `translate(${texture.fit.x}%, ${texture.fit.y}%) scale(${texture.fit.scale})`,
        }"
        :src="texture.art"
        width="1672"
        height="941"
        :alt="i === index ? `The Endless logo in ${texture.name.toLowerCase()}` : ''"
        :aria-hidden="i !== index"
      />
    </div>

    <footer v-if="ready" class="bar">
      <span class="name">{{ current.name }}</span>
      <UButton
        :icon="playing ? 'i-lucide-pause' : 'i-lucide-play'"
        color="neutral"
        variant="ghost"
        size="sm"
        square
        :aria-label="playing ? 'Pause' : 'Play'"
        @click="toggle"
      />
    </footer>
  </main>
</template>

<style scoped>
.stage {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: hidden;
  background: #fff;
  color: #0f172a;
}

.reel {
  display: grid;
  width: min(86vw, 960px);
}

/* All styles are stacked in one spot; only the visible one changes, with no motion between them. */
.art {
  grid-area: 1 / 1;
  width: 100%;
  height: auto;
  visibility: hidden;
  user-select: none;
  -webkit-user-drag: none;
}

.art.on {
  visibility: visible;
}

.bar {
  position: absolute;
  right: 24px;
  bottom: 20px;
  left: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-sans);
  font-size: 14px;
}

.name {
  font-weight: 600;
}
</style>