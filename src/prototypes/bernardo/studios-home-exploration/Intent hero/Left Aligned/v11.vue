<!-- @studio-id b4dd2bszw2ztr8xd -->
<!-- Thread, with a roomier skill card: the same card as v10 with smaller words, more white space and a bigger illustration. No illustration casts a shadow, on the card or on the belts. -->
<script lang="ts">
// A guest's home: signed out, so the sidebar offers Log in and Sign up.
export const system = { user: null }
</script>

<script setup lang="ts">
import BelowHero from '../_below/BelowHero.vue'
import Sidebar from '../_shell/Sidebar.vue'
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  watch,
} from 'vue'
import FocusCard from '../_intent/FocusCard.vue'
import IntentStage from '../_intent/IntentStage.vue'
import WaveLayer from '../_intent/WaveLayer.vue'
import WaveLearnTall from '../_intent/WaveLearnTall.vue'
import WaveMake from '../_intent/WaveMake.vue'
import WavePlay from '../_intent/WavePlay.vue'
import WaveTeach from '../_intent/WaveTeach.vue'
import { games } from '../_intent/games'
import { useIntentHero } from '../_intent/hero'
import { intentList, intents, type IntentId } from '../_intent/offers'
import { origamiSkills as skills } from '../_intent/origami'
import { useDials } from '../../../../../systems/endless-studios/runtime/dials'

// Live controls for this exploration. Learn's columns, motion and cards, the wave, and the hero's frame.
const replays = ref(0)
const dials = useDials(
  'Wave v11 card',
  {
    card: {
      width: [574, 420, 760, 2],
      padding: [40, 12, 80, 1],
      art: [280, 160, 400, 4],
      artColumn: [256, 140, 380, 4],
      gap: [16, 0, 60, 1],
      title: [24, 14, 40, 0.5],
      body: [13.5, 10, 20, 0.5],
      label: [10, 8, 16, 0.5],
      bob: true,
      outline: true,
    },
    hero: {
      textLeft: [120, 40, 320, 1],
      textTop: [116, 40, 260, 1],
      wordSize: [72, 40, 110, 1],
      textSwap: [450, 0, 1200, 10],
    },
    fit: {
      // The page width at which the hero draws at scale baseScale.
      baseWidth: [1440, 1024, 2560, 8],
      baseScale: [0.85, 0.5, 1.2, 0.01],
      // How much of a wider page goes to bigger type, the rest to room for more columns.
      growth: [0.5, 0, 1, 0.05],
      minScale: [0.75, 0.5, 1, 0.01],
      maxScale: [1.15, 1, 1.6, 0.01],
      cardWidth: [300, 200, 440, 4],
      maxColumns: [4, 1, 6, 1],
    },
    learnColumns: {
      start: [740, 440, 960, 4],
      rightMargin: [96, 0, 240, 4],
      gap: [20, 0, 48, 1],
      secondsPerCard: [9, 2, 30, 0.5],
      alternate: true,
      offset: [120, 0, 320, 4],
      fade: [16, 0, 40, 1],
      pauseOnHover: true,
    },
    learnCards: {
      radius: [11, 0, 48, 1],
      padding: [12, 0, 32, 1],
      art: [76, 40, 100, 1],
      wellTint: [0, 0, 30, 1],
      showDomain: true,
      showMakes: false,
      nameSize: [18, 12, 28, 1],
    },
    hover: {
      lift: [4, 0, 20, 1],
      scale: [1.02, 1, 1.15, 0.01],
      tilt: [-6, -20, 20, 1],
    },
    entrance: {
      duration: [600, 0, 1600, 10],
      stagger: [70, 0, 300, 5],
      replay: { type: 'action', label: 'Replay' },
    },
    wave: {
      curve: { type: 'easing', duration: 0.95, ease: [0.3, 0, 0.15, 1] },
      ring: true,
    },
  },
  (action) => {
    if (action.endsWith('replay')) replays.value++
  },
)

// The hero fills the page. Its design units scale with the page's width, but slower than it, so a wider page
// gets slightly bigger type and cards and, with the room left over, another column of skills.
const content = ref<HTMLElement>()
const page = ref({ width: 1372, height: 900 })
let watcher: ResizeObserver | undefined
function measure() {
  if (!content.value) return
  page.value = {
    width: content.value.clientWidth,
    height: window.innerHeight,
  }
}
const scale = computed(() => {
  const fit = dials.value.fit
  const ratio = page.value.width / fit.baseWidth
  const grown = fit.baseScale * (1 + (ratio - 1) * fit.growth)
  return Math.min(fit.maxScale, Math.max(fit.minScale, grown))
})
const hero = computed(() => ({
  ...dials.value.hero,
  width: Math.round(page.value.width / scale.value),
  height: Math.round(
    Math.min(1100, Math.max(620, page.value.height / scale.value)),
  ),
}))
// The open card sits in the middle of the room right of the menu, at the size the Card dials give it in pixels.
// The open card's own sizes, from the Card group of the panel.
const cardLook = computed(() => {
  const card = dials.value.card
  return {
    '--card-width': card.width,
    '--card-pad': card.padding,
    '--card-art': card.art,
    '--card-art-column': card.artColumn,
    '--card-gap': card.gap,
    '--card-title': card.title,
    '--card-body': card.body,
    '--card-label': card.label,
    '--card-outline': card.outline ? 1 : 0,
  }
})
const learnLook = computed(() => {
  const columns = dials.value.learnColumns
  const cards = dials.value.learnCards
  const fit = dials.value.fit
  const room = Math.max(
    fit.cardWidth,
    hero.value.width - columns.rightMargin - columns.start,
  )
  const count = Math.min(
    fit.maxColumns,
    Math.max(1, Math.floor((room + columns.gap) / (fit.cardWidth + columns.gap))),
  )
  const width = count * fit.cardWidth + (count - 1) * columns.gap + 24
  return {
    ...columns,
    ...cards,
    columns: count,
    left: hero.value.width - columns.rightMargin - width,
    width,
    hoverLift: dials.value.hover.lift,
    hoverScale: dials.value.hover.scale,
    hoverTilt: dials.value.hover.tilt,
    enter: dials.value.entrance.duration,
    enterStagger: dials.value.entrance.stagger,
  }
})
// The wave's curve, whichever way the panel describes it.
const wave = computed(() => {
  const curve = dials.value.wave.curve
  if (curve.type === 'easing')
    return {
      duration: curve.duration * 1000,
      easing: `cubic-bezier(${curve.ease.join(', ')})`,
    }
  return {
    duration: (curve.visualDuration ?? 0.95) * 1000,
    easing: 'cubic-bezier(0.3, 0, 0.15, 1)',
  }
})
// Play, Teach, Make and the open card were drawn for the 1216 × 680 hero: they move with its extra room.
const wideShift = computed(() => ({
  x: (hero.value.width - 1216) * 0.82,
  y: (hero.value.height - 680) / 2,
}))
const frame = computed(() => ({
  '--shift-x': wideShift.value.x,
  '--shift-y': wideShift.value.y,
  '--text-left': hero.value.textLeft,
  '--text-top': hero.value.textTop,
  '--word-size': hero.value.wordSize,
  '--text-swap': `${hero.value.textSwap}ms`,
}))

// Play picks among the game covers and Learn among the skills. Teach and Make have nothing to bring forward.
const { intentId, intent, selected, away, calm, choose, select, returned } =
  useIntentHero('learn', {
    play: games,
    learn: skills,
    teach: [],
    make: [],
  })

interface Layer {
  key: number
  intent: IntentId
  origin: { x: number; y: number } | null
}

// What the column says for each choice, and its one button: the way to everything behind that choice.
const pitch: Record<IntentId, { line: string; all: string; back: string }> = {
  play: {
    line: 'Our own games and the ones learners are making. Find one you love, then see how it was made.',
    all: 'See all games',
    back: 'All games',
  },
  learn: {
    line: '13 skills go into every game. Each one starts with a one-hour workshop where you make one real thing.',
    all: 'See all programs',
    back: 'All 13 skills',
  },
  teach: {
    line: 'A training and a playbook for every program, so your first session is ready before it starts.',
    all: 'See all programs',
    back: '',
  },
  make: {
    line: 'Tools that run in your browser, and bounties on the games the community is making.',
    all: 'See all tools',
    back: '',
  },
}

// Each choice's word is painted in a gradient that starts from its own colour.
const ink: Record<IntentId, [string, string]> = {
  play: ['#f43f5e', '#fb923c'],
  learn: ['#ff6900', '#facc15'],
  teach: ['#3b82f6', '#a855f7'],
  make: ['#16a34a', '#06b6d4'],
}

const labelId = useId()
const field = ref<HTMLElement>()
const words = ref<HTMLElement>()
const layers = ref<Layer[]>([{ key: 0, intent: intentId.value, origin: null }])
let keys = 0
let frameId = 0
const look = { x: 0, y: 0, toX: 0, toY: 0 }

const top = computed(() => layers.value[layers.value.length - 1]!)
const lit = (layer: Layer) =>
  layer.key === top.value.key ? selected.value?.id : undefined

function open(id: IntentId, word: HTMLElement) {
  if (id === intentId.value || !field.value) return
  const box = field.value.getBoundingClientRect()
  const from = word.getBoundingClientRect()
  choose(id)
  layers.value.push({
    key: ++keys,
    intent: id,
    origin: {
      x: from.left + from.width / 2 - box.left,
      y: from.top + from.height / 2 - box.top,
    },
  })
}

// Once a wave has covered the hero, the worlds under it can go.
function settle(key: number) {
  layers.value = layers.value.filter((layer) => layer.key >= key)
}

function step(by: number) {
  const index = intentList.findIndex((item) => item.id === intentId.value)
  const next = intentList[(index + by + intentList.length) % intentList.length]!
  const word = words.value?.querySelector<HTMLElement>(
    `[data-intent="${next.id}"]`,
  )
  if (!word) return
  open(next.id, word)
  nextTick(() => word.focus())
}

function pick(id: string) {
  select(selected.value?.id === id ? null : id)
}

function dismiss(event: MouseEvent) {
  if (!selected.value) return
  if (!(event.target as HTMLElement).closest('[data-offer]')) select(null)
}

// A skill is drawn twice on its belt: the flight starts from the copy nearest the middle of the hero.
function placeOf(id: string) {
  const scene = field.value
  if (!scene) return null
  const box = scene.getBoundingClientRect()
  const middle = box.top + box.height / 2
  const away = (card: DOMRect) => Math.abs(card.top + card.height / 2 - middle)
  return (
    [...scene.querySelectorAll<HTMLElement>(`[data-offer="${id}"]`)]
      .map((card) => card.getBoundingClientRect())
      .sort((a, b) => away(a) - away(b))[0] ?? null
  )
}

function follow(event: PointerEvent) {
  if (calm.value || !field.value) return
  const box = field.value.getBoundingClientRect()
  look.toX = ((event.clientX - box.left) / box.width - 0.5) * 2
  look.toY = ((event.clientY - box.top) / box.height - 0.5) * 2
}

function rest() {
  look.toX = 0
  look.toY = 0
}

function tick() {
  look.x += (look.toX - look.x) * 0.08
  look.y += (look.toY - look.y) * 0.08
  field.value?.style.setProperty('--look-x', look.x.toFixed(3))
  field.value?.style.setProperty('--look-y', look.y.toFixed(3))
  frameId = requestAnimationFrame(tick)
}

// The circle on the line rides to the picked choice; once it arrives, a ring grows out of it.
const place = computed(() =>
  intentList.findIndex((item) => item.id === intentId.value),
)
const pulses = ref(0)
watch(intentId, () => pulses.value++)

onMounted(() => {
  frameId = requestAnimationFrame(tick)
  measure()
  watcher = new ResizeObserver(measure)
  if (content.value) watcher.observe(content.value)
  window.addEventListener('resize', measure)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frameId)
  watcher?.disconnect()
  window.removeEventListener('resize', measure)
})
</script>

<template>
  <div class="page origami">
  <Sidebar />
  <div ref="content" class="content">
  <IntentStage
    fluid
    :accent="intent.accent"
    :width="hero.width"
    :height="hero.height"
    :grid="false"
    :style="frame"
    @pointermove="follow"
    @pointerleave="rest"
  >
    <template #back>
      <div ref="field" class="field" @click="dismiss">
        <WaveLayer
          v-for="layer in layers"
          :key="layer.key"
          :accent="intents[layer.intent].accent"
          :origin="layer.origin"
          :calm="calm"
          :inert="layer.key !== top.key"
          :width="hero.width"
          :height="hero.height"
          :duration="wave.duration"
          :easing="wave.easing"
          :ring="dials.wave.ring"
          mesh
          @done="settle(layer.key)"
        >
          <WaveLearnTall
            v-if="layer.intent === 'learn'"
            :key="replays"
            :look="learnLook"
            :skills="skills"
            :selected-id="lit(layer)"
            :away="away"
            @pick="pick"
          />
          <div v-else class="wide">
            <WavePlay
              v-if="layer.intent === 'play'"
              :selected-id="lit(layer)"
              :away="away"
              @pick="pick"
            />
            <WaveTeach v-else-if="layer.intent === 'teach'" />
            <WaveMake v-else />
          </div>
        </WaveLayer>
      </div>
    </template>

    <div class="pane">
      <p class="eyebrow">Welcome to the Workshop</p>
      <p :id="labelId" class="prompt">I want to</p>
      <div
        ref="words"
        class="seam"
        role="radiogroup"
        :aria-labelledby="labelId"
        @keydown.up.prevent="step(-1)"
        @keydown.left.prevent="step(-1)"
        @keydown.down.prevent="step(1)"
        @keydown.right.prevent="step(1)"
      >
        <span
          class="bead"
          :style="{ '--at': place, '--accent': intent.accent }"
          aria-hidden="true"
        >
          <span v-if="pulses" :key="pulses" class="bead-pulse" />
        </span>
        <div
          v-for="item in intentList"
          :key="item.id"
          class="stop"
          :class="{ open: intentId === item.id }"
          :style="{ '--accent': item.accent }"
        >
          <button
            class="thread-word"
            type="button"
            role="radio"
            :data-intent="item.id"
            :aria-checked="intentId === item.id"
            :tabindex="intentId === item.id ? 0 : -1"
            :style="{ '--accent': item.accent, '--from': ink[item.id][0], '--to': ink[item.id][1] }"
            @click="open(item.id, $event.currentTarget as HTMLElement)"
          >
            {{ item.label.toLowerCase() }}
          </button>
          <div class="drop" :inert="intentId !== item.id">
            <div class="drop-inner">
              <div class="drop-text">
                <p class="lede">{{ pitch[item.id].line }}</p>
                <UButton
                  class="all"
                  size="lg"
                  color="neutral"
                  variant="outline"
                  trailing-icon="i-lucide-arrow-right"
                >
                  {{ pitch[item.id].all }}
                </UButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="focus" :class="{ still: !dials.card.bob }" :style="cardLook">
      <FocusCard
        :offer="selected"
        :back="pitch[intentId].back"
        :calm="calm"
        :from="placeOf"
        @close="select(null)"
        @returned="returned"
      />
    </div>
  </IntentStage>
  <BelowHero />
  </div>
  </div>
</template>

<style scoped>
/* Origami: Figtree everywhere and 6px corners on every piece the hero and the sections below it draw. */
.origami {
  --font-sans: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-heading: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  font-family: var(--font-sans);
}

/* Learn's cards and their wells follow the panel's radius dial instead. */
.origami :deep(*:not(.skill, .well, .bead, .bead-pulse)),
.origami :deep(*)::before,
.origami :deep(*)::after {
  border-radius: 6px !important;
}

.page {
  display: flex;
  min-height: 100vh;
  background: #fff;
}

.content {
  min-width: 0;
  flex: 1;
}

.field {
  --look-x: 0;
  --look-y: 0;
  position: absolute;
  inset: 0;
}

/* Play, Teach, Make and the open card were drawn for the 1216px hero: on the wider one they move right and down. */
.wide {
  position: absolute;
  inset: calc(var(--u) * var(--shift-y)) calc(var(--u) * var(--shift-x) * -1)
    calc(var(--u) * var(--shift-y) * -1) calc(var(--u) * var(--shift-x));
  pointer-events: none;
}

.wide > * {
  pointer-events: auto;
}

.focus {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: calc(var(--u) * (var(--text-left) + var(--word-size) * 7.4 + 40));
  pointer-events: none;
}

/* The card's own sizes are all in --u. One unit is one pixel here, so the Card dials read what the inspector reads. */
.focus :deep(.forward) {
  --u: 1px;
  left: 50%;
  translate: -50% -50%;
  pointer-events: auto;
  box-shadow:
    0 0 0 calc(var(--u) * 6 * var(--card-outline, 1))
      color-mix(in srgb, var(--accent) 14%, transparent),
    0 calc(var(--u) * 30) calc(var(--u) * 70) #0f172a2e,
    0 calc(var(--u) * 4) calc(var(--u) * 12) #0f172a0f;
}

.pane {
  position: absolute;
  top: calc(var(--u) * var(--text-top));
  left: calc(var(--u) * var(--text-left));
  width: calc(var(--u) * (var(--word-size) * 7.4));
}

.eyebrow {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 14);
  font-weight: 500;
}

.prompt {
  margin: calc(var(--u) * 22) 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 30);
  font-weight: 700;
  line-height: calc(var(--u) * 36);
}

/* The running stitch the choices hang on. */
.seam {
  position: relative;
  display: flex;
  flex-direction: column;
  margin-top: calc(var(--u) * 10);
  padding-left: calc(var(--u) * 34);
}

/* The thread: thin, solid, and fading out at both ends instead of stopping short. */
.seam::before {
  content: '';
  position: absolute;
  top: calc(var(--u) * -24);
  bottom: calc(var(--u) * -24);
  left: calc(var(--u) * 7.5);
  width: 1px;
  background: #cbd3de;
  mask-image: linear-gradient(transparent, #000 18%, #000 82%, transparent);
}

.stop {
  position: relative;
}

/* One word row is the word's own line box: 56 × 1.12. */
.bead {
  --row: calc(var(--word-size) * 1.12);
  position: absolute;
  top: 0;
  left: calc(var(--u) * 3);
  z-index: 1;
  width: calc(var(--u) * 10);
  height: calc(var(--u) * 10);
  border: calc(var(--u) * 1.5) solid var(--accent);
  border-radius: 50%;
  background: #fff;
  translate: 0 calc(var(--u) * (var(--at) * var(--row) + var(--row) / 2 - 5));
  transition:
    translate 0.55s cubic-bezier(0.34, 1.25, 0.64, 1),
    border-color 0.4s ease-out;
}

.bead-pulse {
  position: absolute;
  inset: calc(var(--u) * -1.5);
  border: calc(var(--u) * 1.5) solid var(--accent);
  border-radius: 50%;
  opacity: 0;
  animation: bead-pulse 1.2s cubic-bezier(0.25, 0.6, 0.35, 1) 0.4s;
}

@keyframes bead-pulse {
  0% {
    opacity: 0.85;
    scale: 1;
  }

  55% {
    opacity: 0.4;
  }

  100% {
    opacity: 0;
    scale: 4;
  }
}

.thread-word {
  display: block;
  padding: 0;
  border: 0;
  background: linear-gradient(100deg, var(--from), var(--to));
  background-clip: text;
  color: transparent;
  opacity: 0.45;
  font-family: var(--font-heading);
  font-size: calc(var(--u) * var(--word-size));
  font-weight: 300;
  line-height: 1.12;
  letter-spacing: calc(var(--u) * -1.4);
  cursor: pointer;
  transition:
    opacity 0.3s ease-out,
    font-weight 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    letter-spacing 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.thread-word:hover {
  opacity: 0.75;
  font-weight: 450;
}

.stop.open .thread-word {
  opacity: 1;
  font-weight: 800;
  letter-spacing: calc(var(--u) * -2);
}

.thread-word:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 4px;
}

.drop {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.stop.open .drop {
  grid-template-rows: 1fr;
}

.drop-inner {
  min-height: 0;
  overflow: hidden;
}

.drop-text {
  padding: calc(var(--u) * 14) 0 calc(var(--u) * 14);
  opacity: 0;
  transition: opacity 0.25s ease-out;
}

.stop.open .drop-text {
  opacity: 1;
  transition-delay: 0.25s;
}

.pitch {
  margin-top: calc(var(--u) * 22);
}

.lede {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 16);
  line-height: calc(var(--u) * 25);
}

.all {
  margin-top: calc(var(--u) * 18);
}

.swap-enter-active {
  transition:
    opacity calc(var(--text-swap) * 0.78) ease-out,
    transform var(--text-swap) cubic-bezier(0.22, 1, 0.36, 1);
}

.swap-leave-active {
  transition: opacity calc(var(--text-swap) * 0.3) ease-in;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(calc(var(--u) * 10));
}

.swap-leave-to {
  opacity: 0;
}

/* Bob off in the panel: the illustration stands still. */
.focus.still :deep(.piece .media img) {
  animation: none;
}

@media (prefers-reduced-motion: reduce) {
  .bead,
  .thread-word,
  .drop,
  .drop-text {
    transition-duration: 0.01s;
    transition-delay: 0s;
  }

  .bead-pulse {
    animation: none;
  }
}
</style>