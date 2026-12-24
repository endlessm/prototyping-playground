<!-- @studio-id mdcqcpxf7yp51e1x -->
<!-- The sentence is the switch: pick a word and a wave of that world's colour opens from it across the hero, bringing a scene of its own. Play is game covers dealt on a table, Learn is skill cards on two belts, Teach is one training card, Make is bounties beside the tools. -->
<script setup lang="ts">
import BelowHero from '../_below/BelowHero.vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import FocusSheet from '../_intent/FocusSheet.vue'
import IntentStage from '../_intent/IntentStage.vue'
import WaveLayer from '../_intent/WaveLayer.vue'
import WaveLearn from '../_intent/WaveLearn.vue'
import WaveMake from '../_intent/WaveMake.vue'
import WavePlay from '../_intent/WavePlay.vue'
import WaveTeach from '../_intent/WaveTeach.vue'
import { games } from '../_intent/games'
import { useIntentHero } from '../_intent/hero'
import { intentList, intents, type IntentId } from '../_intent/offers'

// Play picks among the game covers and Learn among the skills. Teach and Make have nothing to bring forward.
const { intentId, intent, selected, away, calm, choose, select, returned } =
  useIntentHero('learn', { play: games, teach: [], make: [] })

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

onMounted(() => (frameId = requestAnimationFrame(tick)))
onBeforeUnmount(() => cancelAnimationFrame(frameId))
</script>

<template>
  <IntentStage
    :accent="intent.accent"
    :grid="false"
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
          @done="settle(layer.key)"
        >
          <WavePlay
            v-if="layer.intent === 'play'"
            :selected-id="lit(layer)"
            :away="away"
            @pick="pick"
          />
          <WaveLearn
            v-else-if="layer.intent === 'learn'"
            :selected-id="lit(layer)"
            :away="away"
            @pick="pick"
          />
          <WaveTeach v-else-if="layer.intent === 'teach'" />
          <WaveMake v-else />
        </WaveLayer>
      </div>
    </template>

    <div class="pane">
      <p class="eyebrow">Welcome to the Workshop</p>
      <p :id="labelId" class="prompt">I want to</p>
      <div
        ref="words"
        class="words"
        role="radiogroup"
        :aria-labelledby="labelId"
        @keydown.up.prevent="step(-1)"
        @keydown.left.prevent="step(-1)"
        @keydown.down.prevent="step(1)"
        @keydown.right.prevent="step(1)"
      >
        <button
          v-for="item in intentList"
          :key="item.id"
          type="button"
          role="radio"
          class="word"
          :data-intent="item.id"
          :aria-checked="intentId === item.id"
          :tabindex="intentId === item.id ? 0 : -1"
          @click="open(item.id, $event.currentTarget as HTMLElement)"
        >
          <span>{{ item.label.toLowerCase() }}</span>
        </button>
      </div>
      <Transition name="swap" mode="out-in">
        <div :key="intentId" class="pitch">
          <p class="lede">{{ pitch[intentId].line }}</p>
          <UButton
            class="all"
            size="xl"
            color="neutral"
            variant="outline"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ pitch[intentId].all }}
          </UButton>
        </div>
      </Transition>
    </div>

    <FocusSheet
      :offer="selected"
      :back="pitch[intentId].back"
      :calm="calm"
      :from="placeOf"
      @close="select(null)"
      @returned="returned"
    />
  </IntentStage>
  <BelowHero />
</template>

<style scoped>
.field {
  --look-x: 0;
  --look-y: 0;
  position: absolute;
  inset: 0;
}

.pane {
  position: absolute;
  top: calc(var(--u) * 76);
  left: calc(var(--u) * 84);
  width: calc(var(--u) * 380);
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

.words {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: calc(var(--u) * 2);
}

.word {
  padding: 0;
  border: 0;
  background: none;
  color: #c3ccd9;
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 62);
  font-weight: 800;
  line-height: calc(var(--u) * 64);
  letter-spacing: calc(var(--u) * -1.2);
  cursor: pointer;
  transition:
    color 0.25s ease-out,
    translate 0.45s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.word:hover {
  color: #8594ab;
  translate: calc(var(--u) * 6) 0;
}

.word[aria-checked='true'] {
  translate: calc(var(--u) * 12) 0;
}

.word[aria-checked='true'] span {
  background: linear-gradient(90deg, #ff6900, #ec0a57);
  background-clip: text;
  color: transparent;
}

.word:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 4px;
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
    opacity 0.35s ease-out,
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.swap-leave-active {
  transition: opacity 0.14s ease-in;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(calc(var(--u) * 10));
}

.swap-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .word {
    transition-duration: 0.01s;
  }
}
</style>
