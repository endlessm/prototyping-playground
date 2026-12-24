<!-- @studio-id 8hrdggbk8283pwtq -->
<!-- Spindle: one vertical line runs down the middle of the hero. The choices stack on it, a circle rides it to the picked word, and the ring of offers turns around it. B Wave's pieces: the colour wave from the picked word, the open card, the origami look and the guest sidebar. -->
<script lang="ts">
// A guest's home: signed out, so the sidebar offers Log in and Sign up.
export const system = { user: null }
</script>

<script setup lang="ts">
import BelowHero from '../_below/BelowHero.vue'
import Sidebar from '../_shell/Sidebar.vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import FocusCard from '../_intent/FocusCard.vue'
import IntentStage from '../_intent/IntentStage.vue'
import Reticle from '../_intent/Reticle.vue'
import WaveLayer from '../_intent/WaveLayer.vue'
import { games } from '../_intent/games'
import { pad, useIntentHero } from '../_intent/hero'
import { intentList, intents, type IntentId } from '../_intent/offers'
import { origamiSkills } from '../_intent/origami'

// The hero's frame in design units, and where things sit on the axis that runs down its middle.
const H = 960
const firstRow = 132
const row = 72
const gap = 20
const pitchTop = firstRow + 4 * (row + gap) + 4
const pitchBottom = pitchTop + 128
const hub = 752

// Play deals the game covers and Learn the origami skills. Teach and Make keep their clay pieces.
const { intentId, intent, offers, selected, away, calm, choose, select, returned } =
  useIntentHero('learn', { play: games, learn: origamiSkills })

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
    back: 'All of Teach',
  },
  make: {
    line: 'Tools that run in your browser, and bounties on the games the community is making.',
    all: 'See all tools',
    back: 'All of Make',
  },
}

const ink: Record<IntentId, [string, string]> = {
  play: ['#f43f5e', '#fb923c'],
  learn: ['#ff6900', '#facc15'],
  teach: ['#3b82f6', '#a855f7'],
  make: ['#16a34a', '#06b6d4'],
}

// The line hides behind the words and the pitch, so it shows as short links between them and as the spindle below.
const at = (y: number) => `${((y / H) * 100).toFixed(2)}%`
const axisMask = computed(() => {
  const stops = ['transparent 0%', `#000 ${at(12)}`, `#000 ${at(28)}`, `transparent ${at(32)}`]
  for (let i = 0; i < 4; i++) {
    const top = firstRow + i * (row + gap)
    stops.push(`transparent ${at(top - gap + 2)}`, `#000 ${at(top - gap + 4)}`, `#000 ${at(top - 4)}`, `transparent ${at(top - 2)}`)
  }
  stops.push(`transparent ${at(pitchBottom + 6)}`, `#000 ${at(pitchBottom + 18)}`, `#000 ${at(H - 80)}`, 'transparent 100%')
  return `linear-gradient(${stops.join(', ')})`
})

const place = computed(() => intentList.findIndex((item) => item.id === intentId.value))
const pulses = ref(0)
watch(intentId, () => pulses.value++)

// The colour wave, as in B Wave: each pick opens a new layer from its word over the last.
interface Layer {
  key: number
  intent: IntentId
  origin: { x: number; y: number } | null
}
const field = ref<HTMLElement>()
const words = ref<HTMLElement>()
const layers = ref<Layer[]>([{ key: 0, intent: intentId.value, origin: null }])
let keys = 0
const labelId = useId()

function open(id: IntentId, word: HTMLElement) {
  if (id === intentId.value || !field.value) return
  const box = field.value.getBoundingClientRect()
  const from = word.getBoundingClientRect()
  choose(id)
  target = null
  layers.value.push({
    key: ++keys,
    intent: id,
    origin: { x: from.left + from.width / 2 - box.left, y: from.top + from.height / 2 - box.top },
  })
}

function settle(key: number) {
  layers.value = layers.value.filter((layer) => layer.key >= key)
}

function step(by: number) {
  const next = intentList[(place.value + by + intentList.length) % intentList.length]!
  const word = words.value?.querySelector<HTMLElement>(`[data-intent="${next.id}"]`)
  if (!word) return
  open(next.id, word)
  nextTick(() => word.focus())
}

// The turntable, from v01: it cruises, slows under the pointer, can be dragged, and holds a picked piece at the front.
const scene = ref<HTMLElement>()
const front = ref(0)
const hovered = ref(false)
const grabbing = ref(false)
const slice = computed(() => 360 / offers.value.length)
const frontLabel = computed(() => {
  const index = front.value % offers.value.length
  return `${pad(index + 1)} · ${offers.value[index]!.short}`
})

const degreesPerPixel = 0.18
let spin = 0
let velocity = 0
let target: number | null = null
let frameId = 0
let last = 0
let drag: { x: number; spin: number; moved: boolean; lastX: number; time: number; speed: number } | null = null
let dragged = false

const nearest = (angle: number) => angle + Math.round((spin - angle) / 360) * 360

function tick(now: number) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
  last = now
  if (drag?.moved) {
    // The pointer sets the spin.
  } else if (target !== null) {
    spin += (target - spin) * Math.min(1, dt * 5)
  } else {
    const cruise = calm.value || hovered.value ? 0 : -7
    velocity += (cruise - velocity) * Math.min(1, dt * 2.2)
    spin += velocity * dt
  }
  scene.value?.style.setProperty('--spin', `${spin.toFixed(2)}deg`)
  const count = offers.value.length
  const index = ((Math.round(-spin / slice.value) % count) + count) % count
  if (index !== front.value) front.value = index
  frameId = requestAnimationFrame(tick)
}

function pick(id: string) {
  if (dragged) return
  if (selected.value?.id === id) return select(null)
  const index = offers.value.findIndex((offer) => offer.id === id)
  target = nearest(-index * slice.value)
  select(id)
}

function grab(event: PointerEvent) {
  if (selected.value || event.button !== 0) return
  drag = { x: event.clientX, spin, moved: false, lastX: event.clientX, time: event.timeStamp, speed: 0 }
  window.addEventListener('pointermove', pull)
  window.addEventListener('pointerup', release, { once: true })
}

function pull(event: PointerEvent) {
  if (!drag) return
  const distance = event.clientX - drag.x
  if (!drag.moved && Math.abs(distance) < 6) return
  drag.moved = true
  grabbing.value = true
  const elapsed = Math.max(1, event.timeStamp - drag.time)
  drag.speed = (((event.clientX - drag.lastX) * degreesPerPixel) / elapsed) * 1000
  drag.lastX = event.clientX
  drag.time = event.timeStamp
  spin = drag.spin + distance * degreesPerPixel
}

function release() {
  window.removeEventListener('pointermove', pull)
  if (drag?.moved) {
    velocity = Math.max(-240, Math.min(240, drag.speed))
    // The click that ends a drag must not pick the piece under the pointer.
    dragged = true
    window.setTimeout(() => (dragged = false))
  }
  drag = null
  grabbing.value = false
}

const placeOf = (id: string) =>
  scene.value?.querySelector<HTMLElement>(`[data-offer="${id}"] .face`)?.getBoundingClientRect() ?? null

function dismiss(event: MouseEvent) {
  if (!selected.value) return
  if (!(event.target as HTMLElement).closest('[data-offer], .forward')) select(null)
}

watch(selected, (offer) => {
  if (offer) return
  target = null
  velocity = 0
})

onMounted(() => (frameId = requestAnimationFrame(tick)))
onBeforeUnmount(() => {
  cancelAnimationFrame(frameId)
  window.removeEventListener('pointermove', pull)
  window.removeEventListener('pointerup', release)
})
</script>

<template>
  <div class="page origami">
    <Sidebar />
    <div class="content">
      <IntentStage
        :accent="intent.accent"
        :height="H"
        :grid="false"
        :style="{
          '--first-row': firstRow,
          '--row': row,
          '--gap': gap,
          '--pitch-top': pitchTop,
          '--hub': hub,
        }"
        @click="dismiss"
      >
        <template #back>
          <div ref="field" class="field">
            <WaveLayer
              v-for="layer in layers"
              :key="layer.key"
              :accent="intents[layer.intent].accent"
              :origin="layer.origin"
              :calm="calm"
              :inert="layer.key !== layers[layers.length - 1]!.key"
              mesh
              @done="settle(layer.key)"
            />
          </div>
          <span class="axis" :style="{ maskImage: axisMask }" aria-hidden="true" />
        </template>

        <div
          ref="scene"
          class="scene"
          :class="{ focused: selected, grabbing }"
          @pointerdown="grab"
        >
          <Transition name="turn" mode="out-in" :duration="{ enter: 1300, leave: 220 }">
            <div :key="intent.id" class="turntable">
              <button
                v-for="(offer, i) in offers"
                :key="offer.id"
                type="button"
                class="orb"
                :class="{ away: away.has(offer.id), cover: offer.cover }"
                :style="{ '--a': `${i * slice}deg`, '--i': i }"
                :data-offer="offer.id"
                :aria-label="offer.name"
                :aria-pressed="selected?.id === offer.id"
                @click="pick(offer.id)"
                @pointerenter="hovered = true"
                @pointerleave="hovered = false"
                @focus="hovered = true"
                @blur="hovered = false"
              >
                <span class="face">
                  <img
                    :src="offer.art"
                    alt=""
                    draggable="false"
                    :style="{ objectPosition: offer.artPosition }"
                  />
                </span>
              </button>
            </div>
          </Transition>
        </div>

        <Reticle
          class="at-front"
          :class="{ gone: selected }"
          :x="510"
          :y="hub + 34"
          :size="196"
          :label="frontLabel"
        />

        <div class="column">
          <p class="eyebrow">Welcome to the Workshop</p>
          <p :id="labelId" class="prompt">I want to</p>
          <div
            ref="words"
            class="stack"
            role="radiogroup"
            :aria-labelledby="labelId"
            @keydown.up.prevent="step(-1)"
            @keydown.left.prevent="step(-1)"
            @keydown.down.prevent="step(1)"
            @keydown.right.prevent="step(1)"
          >
            <span class="bead" :style="{ '--at': place, '--accent': intent.accent }" aria-hidden="true">
              <span v-if="pulses" :key="pulses" class="bead-pulse" />
            </span>
            <button
              v-for="item in intentList"
              :key="item.id"
              class="word"
              type="button"
              role="radio"
              :data-intent="item.id"
              :aria-checked="intentId === item.id"
              :tabindex="intentId === item.id ? 0 : -1"
              :style="{ '--from': ink[item.id][0], '--to': ink[item.id][1] }"
              @click="open(item.id, $event.currentTarget as HTMLElement)"
            >
              {{ item.label.toLowerCase() }}
            </button>
          </div>
          <Transition name="swap" mode="out-in">
            <div :key="intentId" class="pitch">
              <p class="lede">{{ pitch[intentId].line }}</p>
              <UButton
                class="all"
                size="lg"
                color="neutral"
                variant="outline"
                trailing-icon="i-lucide-arrow-right"
              >
                {{ pitch[intentId].all }}
              </UButton>
            </div>
          </Transition>
        </div>

        <div class="focus">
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
@property --dim {
  syntax: '<number>';
  inherits: true;
  initial-value: 1;
}

/* Origami, as in B Wave: Figtree everywhere and 6px corners. */
.origami {
  --font-sans: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-heading: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  font-family: var(--font-sans);
}

.origami :deep(*:not(.bead, .bead-pulse)),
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
  position: absolute;
  inset: 0;
}

/* The one line everything hangs on: thin, solid, fading at its ends, broken where words sit over it. */
.axis {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  background: #c2cbd8;
  pointer-events: none;
}

.column {
  position: absolute;
  top: calc(var(--u) * 40);
  left: 50%;
  width: calc(var(--u) * 560);
  translate: -50% 0;
  text-align: center;
  pointer-events: none;
}

.column :deep(button),
.column button {
  pointer-events: auto;
}

.eyebrow {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 14);
  font-weight: 500;
}

.prompt {
  margin: calc(var(--u) * 10) 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 28);
  font-weight: 700;
  line-height: calc(var(--u) * 34);
}

.stack {
  position: absolute;
  top: calc(var(--u) * (var(--first-row) - 40));
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(var(--u) * var(--gap));
}

.word {
  height: calc(var(--u) * var(--row));
  padding: 0 calc(var(--u) * 8);
  border: 0;
  background: linear-gradient(100deg, var(--from), var(--to));
  background-clip: text;
  color: transparent;
  opacity: 0.4;
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 64);
  font-weight: 300;
  line-height: calc(var(--u) * var(--row));
  letter-spacing: calc(var(--u) * -1.4);
  cursor: pointer;
  transition:
    opacity 0.3s ease-out,
    font-weight 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    letter-spacing 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.word:hover {
  opacity: 0.75;
  font-weight: 450;
}

.word[aria-checked='true'] {
  opacity: 1;
  font-weight: 800;
  letter-spacing: calc(var(--u) * -2);
}

.word:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 4px;
}

/* The circle sits on the axis in the gap just above the picked word. */
.bead {
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 1;
  width: calc(var(--u) * 10);
  height: calc(var(--u) * 10);
  border: calc(var(--u) * 1.5) solid var(--accent);
  border-radius: 50%;
  background: #fff;
  translate: -50% calc(var(--u) * (var(--at) * (var(--row) + var(--gap)) - var(--gap) / 2 - 5));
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

.pitch {
  position: absolute;
  top: calc(var(--u) * (var(--pitch-top) - 40));
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lede {
  max-width: calc(var(--u) * 470);
  margin: 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 16);
  line-height: calc(var(--u) * 25);
  text-wrap: balance;
}

.all {
  margin-top: calc(var(--u) * 16);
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

/* The turntable turns around the axis, low in the hero. */
.scene {
  --spin: 0deg;
  position: absolute;
  inset: 0;
  perspective: calc(var(--u) * 2000);
  perspective-origin: 50% 78%;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
}

.scene.grabbing {
  cursor: grabbing;
}

.scene.focused {
  cursor: default;
}

.turntable {
  --dim: 1;
  position: absolute;
  top: calc(var(--u) * var(--hub));
  left: 50%;
  width: 0;
  height: 0;
  transform: rotateX(-12deg);
  transform-style: preserve-3d;
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    --dim 0.5s ease-out;
}

.focused .turntable {
  --dim: 0.35;
  transform: translateY(calc(var(--u) * 30)) rotateX(-12deg) scale3d(0.92, 0.92, 0.92);
}

.orb {
  --angle: calc(var(--a) + var(--spin));
  --depth: cos(var(--angle));
  --w: 136;
  --h: 136;
  position: absolute;
  top: calc(var(--u) * var(--h) / -2);
  left: calc(var(--u) * var(--w) / -2);
  width: calc(var(--u) * var(--w));
  height: calc(var(--u) * var(--h));
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  opacity: calc((0.3 + 0.35 * (var(--depth) + 1)) * var(--dim));
  filter: blur(calc((1 - var(--depth)) * var(--u) * 1.3));
  transform: rotateY(var(--angle)) translateZ(calc(var(--u) * 430))
    rotateY(calc(var(--angle) * -1)) rotateX(12deg);
}

/* Play's games are covers, taller than the pieces. */
.orb.cover {
  --w: 116;
  --h: 150;
}

.orb:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.face {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  transition: transform 0.35s cubic-bezier(0.34, 1.5, 0.64, 1);
  animation: arrive 0.7s cubic-bezier(0.34, 1.4, 0.64, 1) both;
  animation-delay: calc(var(--i) * 45ms);
}

.orb:hover .face,
.orb:focus-visible .face {
  transform: translateY(calc(var(--u) * -10)) scale(1.08);
}

.orb.away .face {
  visibility: hidden;
}

.face img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.orb.cover .face {
  box-shadow: 0 calc(var(--u) * 12) calc(var(--u) * 24) -12px #0f172a59;
}

.orb.cover .face img {
  object-fit: cover;
}

.turn-leave-active .face {
  transition:
    opacity 0.2s ease-in,
    transform 0.2s ease-in;
}

.turn-leave-to .face {
  opacity: 0;
  transform: scale(0.5);
}

.at-front {
  transition: opacity 0.3s ease-out;
}

.at-front.gone {
  opacity: 0;
}

/* The open card comes forward on the axis, over the ring. */
.focus {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.focus :deep(.forward) {
  --u: 1px;
  left: 50%;
  translate: -50% -50%;
  pointer-events: auto;
  box-shadow:
    0 0 0 6px color-mix(in srgb, var(--accent) 14%, transparent),
    0 30px 70px #0f172a2e,
    0 4px 12px #0f172a0f;
}

@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(calc(var(--u) * 40)) scale(0.4) rotate(-14deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .face,
  .bead-pulse {
    animation: none;
  }

  .turntable,
  .bead,
  .word {
    transition: none;
  }
}
</style>