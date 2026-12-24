<!-- @studio-id 5vdyhaw7adf02vqc -->
<!-- Card index: v05's list as ruled index cards in a file, tabs staggered along the top. Clicking a tab pulls that card to the front; the word, line and button sit on its blue rules beside the red margin. -->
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
import FocusSheet from '../_intent/FocusSheet.vue'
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
  'Wave v09 card index',
  {
    hero: {
      width: [1440, 1216, 1920, 8],
      height: [760, 600, 960, 10],
      textLeft: [120, 40, 320, 1],
      textTop: [116, 40, 260, 1],
      wordSize: [62, 40, 96, 1],
      textSwap: [450, 0, 1200, 10],
    },
    learnColumns: {
      columns: [2, 1, 5, 1],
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

const hero = computed(() => dials.value.hero)
const learnLook = computed(() => {
  const columns = dials.value.learnColumns
  const cards = dials.value.learnCards
  return {
    ...columns,
    ...cards,
    left: columns.start,
    width: Math.max(160, hero.value.width - columns.rightMargin - columns.start),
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

// How far behind the front card each card sits: the order they were last picked in.
const picked = ref<IntentId[]>([
  intentId.value,
  ...intentList.map((item) => item.id).filter((id) => id !== intentId.value),
])
watch(intentId, (id) => {
  picked.value = [id, ...picked.value.filter((other) => other !== id)]
})
const depthOf = (id: IntentId) => picked.value.indexOf(id)

onMounted(() => (frameId = requestAnimationFrame(tick)))
onBeforeUnmount(() => cancelAnimationFrame(frameId))
</script>

<template>
  <div class="page origami">
  <Sidebar />
  <div class="content">
  <IntentStage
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
      <div class="file">
        <div
          ref="words"
          class="tabs"
          role="radiogroup"
          :aria-labelledby="labelId"
        @keydown.up.prevent="step(-1)"
        @keydown.left.prevent="step(-1)"
        @keydown.down.prevent="step(1)"
        @keydown.right.prevent="step(1)"
        >
          <button
            v-for="(item, i) in intentList"
            :key="item.id"
            class="tab"
            :class="{ front: intentId === item.id }"
            type="button"
            role="radio"
            :data-intent="item.id"
            :aria-checked="intentId === item.id"
            :tabindex="intentId === item.id ? 0 : -1"
            :style="{
              '--accent': item.accent,
              '--slot': i,
              '--depth': depthOf(item.id),
            }"
            @click="open(item.id, $event.currentTarget as HTMLElement)"
          >
            <UIcon :name="item.icon" class="tab-icon" />
            {{ item.label }}
          </button>
        </div>
        <div
          v-for="item in intentList"
          :key="item.id"
          class="card"
          :class="{ front: intentId === item.id }"
          :style="{ '--accent': item.accent, '--depth': depthOf(item.id) }"
          :inert="intentId !== item.id"
        >
          <p class="card-word">{{ item.label.toLowerCase() }}</p>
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

    <div class="wide">
      <FocusSheet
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
.origami :deep(*:not(.skill, .well)),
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

.pane {
  position: absolute;
  top: calc(var(--u) * var(--text-top));
  left: calc(var(--u) * var(--text-left));
  width: calc(var(--u) * 500);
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

.file {
  position: relative;
  height: calc(var(--u) * 300);
  margin-top: calc(var(--u) * 20);
}

.tabs {
  position: absolute;
  inset: 0 0 auto;
  height: calc(var(--u) * 40);
}

/* Each card's tab sits at its own place along the top, as in a real file. */
.tab {
  position: absolute;
  top: calc(var(--u) * var(--depth) * -7);
  left: calc(var(--slot) * 24%);
  z-index: calc(10 - var(--depth));
  display: flex;
  width: 24%;
  height: calc(var(--u) * 40);
  align-items: center;
  gap: calc(var(--u) * 6);
  padding: 0 calc(var(--u) * 12);
  border: 1px solid #dfe3ea;
  border-bottom: 0;
  background: color-mix(in oklab, #fff, #e8ecf2 calc(var(--depth) * 30%));
  color: #7b8798;
  font-size: calc(var(--u) * 14);
  font-weight: 700;
  cursor: pointer;
  transition:
    top 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.2s ease-out,
    background-color 0.3s ease-out;
}

.tab:hover {
  color: var(--ui-text-highlighted);
}

.tab.front {
  background: #fff;
  color: var(--ui-text-highlighted);
}

.tab:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}

.tab-icon {
  flex: none;
  color: var(--accent);
  font-size: calc(var(--u) * 16);
}

/* A ruled index card: blue lines on the text's own rhythm, a red line under the heading. */
.card {
  --rule: calc(var(--u) * 26);
  position: absolute;
  inset: calc(var(--u) * 39) 0 0;
  z-index: calc(9 - var(--depth));
  padding: calc(var(--u) * 18) calc(var(--u) * 22) calc(var(--u) * 20) calc(var(--u) * 56);
  border: 1px solid #dfe3ea;
  background:
    linear-gradient(90deg, transparent calc(var(--u) * 40), #f3a6a6 calc(var(--u) * 40) calc(var(--u) * 41.5), transparent calc(var(--u) * 41.5)),
    linear-gradient(transparent calc(var(--u) * 70), #ef8f8f calc(var(--u) * 70) calc(var(--u) * 71.5), transparent calc(var(--u) * 71.5)),
    repeating-linear-gradient(
      transparent 0 calc(var(--rule) - 1px),
      #d5e2f3 calc(var(--rule) - 1px) var(--rule)
    )
    0 calc(var(--u) * 71.5) / 100% calc(100% - calc(var(--u) * 71.5)) no-repeat,
    #fff;
  box-shadow: 0 calc(var(--u) * 18) calc(var(--u) * 30) calc(var(--u) * -22) rgb(15 23 42 / 0.35);
  translate: 0 calc(var(--u) * var(--depth) * -7);
  transition: translate 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.card:not(.front) > * {
  visibility: hidden;
}

.card.front {
  animation: pull 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes pull {
  from {
    translate: 0 calc(var(--u) * -26);
  }
}

.card-word {
  margin: 0;
  height: calc(var(--u) * 52);
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 46);
  font-weight: 800;
  line-height: calc(var(--u) * 52);
  letter-spacing: calc(var(--u) * -1.4);
}

.card .lede {
  margin-top: calc(var(--u) * 20);
  line-height: var(--rule);
}

.card .all {
  margin-top: calc(var(--u) * 16);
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

@media (prefers-reduced-motion: reduce) {
  .tab,
  .card {
    transition-duration: 0.01s;
  }

  .card.front {
    animation: none;
  }
}
</style>