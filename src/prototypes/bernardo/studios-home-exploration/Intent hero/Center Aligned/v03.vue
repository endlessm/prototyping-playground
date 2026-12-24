<!-- @studio-id j37742xxg8b03tga -->
<!-- Work wall: v01 with Learn changed. Learn's skills are B Wave v11's cards on the inside of a curved wall that drifts and can be dragged, small in the centre and large at the sides. A picked card comes forward as v11's open card. Play, Teach and Make keep v01's turntable. -->
<script setup lang="ts">
import BelowHero from '../_below/BelowHero.vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import FocusCard from '../_intent/FocusCard.vue'
import IntentCopy from '../_intent/IntentCopy.vue'
import IntentStage from '../_intent/IntentStage.vue'
import IntentSwitch from '../_intent/IntentSwitch.vue'
import LearnWall from '../_intent/LearnWall.vue'
import OfferDetail from '../_intent/OfferDetail.vue'
import OfferSpotlight from '../_intent/OfferSpotlight.vue'
import Reticle from '../_intent/Reticle.vue'
import { pad, useIntentHero } from '../_intent/hero'
import { origamiSkills } from '../_intent/origami'

const {
  intentId,
  intent,
  offers,
  selected,
  away,
  calm,
  choose,
  select,
  returned,
  firstStep,
} = useIntentHero('learn', { learn: origamiSkills })

// Learn shows its skills as a gallery of cards. The other choices keep the turntable.
const learning = computed(() => intentId.value === 'learn')
const gallery = ref<InstanceType<typeof LearnWall>>()
const cardPlace = (id: string) => gallery.value?.placeOf(id) ?? null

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
// The spin that holds the picked piece at the front, while one is picked.
let target: number | null = null
let frameId = 0
let last = 0
let drag: {
  x: number
  spin: number
  moved: boolean
  lastX: number
  time: number
  speed: number
} | null = null
let dragged = false

// The turn nearest to where the ring is now, so it never unwinds a whole lap.
const nearest = (angle: number) =>
  angle + Math.round((spin - angle) / 360) * 360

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

function pick(id: string, laps = 0) {
  if (dragged) return
  if (selected.value?.id === id) return select(null)
  // The gallery brings its own card forward. The turntable turns the piece to the front first.
  if (!learning.value) {
    const index = offers.value.findIndex((offer) => offer.id === id)
    target = nearest(-index * slice.value) - laps * 360
  }
  select(id)
}

function grab(event: PointerEvent) {
  if (learning.value || selected.value || event.button !== 0) return
  drag = {
    x: event.clientX,
    spin,
    moved: false,
    lastX: event.clientX,
    time: event.timeStamp,
    speed: 0,
  }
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
  drag.speed =
    (((event.clientX - drag.lastX) * degreesPerPixel) / elapsed) * 1000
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
  scene.value
    ?.querySelector<HTMLElement>(`[data-offer="${id}"] img`)
    ?.getBoundingClientRect() ?? null

// A click on the empty hero puts Learn's open card back.
function dismiss(event: MouseEvent) {
  if (!learning.value || !selected.value) return
  const on = (event.target as HTMLElement).closest(
    '[data-offer], .forward, button, a',
  )
  if (!on) select(null)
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
  <IntentStage
    class="hero-clip"
    :accent="intent.accent"
    :height="800"
    @click="dismiss"
  >
    <div
      ref="scene"
      class="scene"
      :class="{ focused: selected, grabbing, idle: learning }"
      @pointerdown="grab"
    >
      <Transition
        name="turn"
        mode="out-in"
        :duration="{ enter: 1300, leave: 220 }"
      >
        <div v-if="!learning" :key="intent.id" class="turntable">
          <button
            v-for="(offer, i) in offers"
            :key="offer.id"
            type="button"
            class="orb"
            :class="{ away: away.has(offer.id) }"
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
              <img :src="offer.art" alt="" draggable="false" />
            </span>
          </button>
        </div>
      </Transition>
    </div>
    <Transition name="gallery">
      <LearnWall
        v-if="learning"
        ref="gallery"
        :skills="offers"
        :selected-id="selected?.id"
        :away="away"
        :calm="calm"
        @pick="pick"
      />
    </Transition>
    <Reticle
      class="at-front"
      :class="{ gone: selected || learning }"
      :x="510"
      :y="592"
      :size="196"
      :label="frontLabel"
    />
    <p class="eyebrow">Welcome to the Workshop</p>
    <IntentSwitch
      class="at-switch"
      :model-value="intentId"
      @update:model-value="choose"
    />
    <OfferSpotlight
      :offer="learning ? null : selected"
      :x="372"
      :y="318"
      :size="270"
      :calm="calm"
      :from="placeOf"
      @returned="returned"
    />
    <div class="focus">
      <FocusCard
        :offer="learning ? selected : null"
        :back="intent.all"
        :calm="calm"
        :from="cardPlace"
        @close="select(null)"
        @returned="returned"
      />
    </div>
    <Transition name="swap" mode="out-in">
      <OfferDetail
        v-if="selected && !learning"
        :key="selected.id"
        class="at-detail"
        :offer="selected"
        :back="intent.all"
        @close="select(null)"
      />
      <IntentCopy
        v-else-if="!selected"
        :key="intent.id"
        class="at-copy"
        :intent="intent"
        @primary="pick(firstStep(), intentId === 'learn' ? 1 : 0)"
      />
    </Transition>
  </IntentStage>
  <BelowHero />
</template>

<style scoped>
@property --dim {
  syntax: '<number>';
  inherits: true;
  initial-value: 1;
}

.scene {
  --spin: 0deg;
  position: absolute;
  inset: 0;
  perspective: calc(var(--u) * 2000);
  perspective-origin: 50% 70%;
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

/* Tabbing to a card that is out of sight must not scroll the hero sideways: the gallery brings the card in. */
.hero-clip.hero {
  overflow: clip;
}

/* Learn shows its gallery instead, so the empty turntable lets the pointer through. */
.scene.idle {
  pointer-events: none;
}

.gallery-leave-active {
  transition: opacity 0.22s ease-in;
}

.gallery-leave-to {
  opacity: 0;
}

/* Learn's open card, as in B Wave v11: Figtree, 6px corners and the soft ring, in the middle of the hero. */
.focus {
  --font-sans: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-heading: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  position: absolute;
  inset: calc(var(--u) * 110) 0 0;
  font-family: var(--font-sans);
  pointer-events: none;
}

.focus :deep(*),
.focus :deep(*)::before,
.focus :deep(*)::after {
  border-radius: 6px !important;
}

.focus :deep(.forward) {
  left: 50%;
  translate: -50% -50%;
  pointer-events: auto;
  box-shadow:
    0 0 0 calc(var(--u) * 6) color-mix(in srgb, var(--accent) 14%, transparent),
    0 calc(var(--u) * 30) calc(var(--u) * 70) #0f172a2e,
    0 calc(var(--u) * 4) calc(var(--u) * 12) #0f172a0f;
}

.turntable {
  --dim: 1;
  position: absolute;
  top: 70%;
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
  --dim: 0.4;
  transform: translateY(calc(var(--u) * 30)) rotateX(-12deg)
    scale3d(0.92, 0.92, 0.92);
}

/* Each piece turns back to face the viewer, and fades and blurs as it goes round the back. */
.orb {
  --angle: calc(var(--a) + var(--spin));
  --depth: cos(var(--angle));
  position: absolute;
  top: calc(var(--u) * -68);
  left: calc(var(--u) * -68);
  width: calc(var(--u) * 136);
  height: calc(var(--u) * 136);
  padding: 0;
  border: 0;
  border-radius: 24%;
  background: none;
  cursor: pointer;
  opacity: calc((0.3 + 0.35 * (var(--depth) + 1)) * var(--dim));
  filter: blur(calc((1 - var(--depth)) * var(--u) * 1.3));
  transform: rotateY(var(--angle)) translateZ(calc(var(--u) * 430))
    rotateY(calc(var(--angle) * -1)) rotateX(12deg);
}

.orb:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.face {
  display: block;
  width: 100%;
  height: 100%;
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
  filter: drop-shadow(0 calc(var(--u) * 14) calc(var(--u) * 12) #0d142924);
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

.eyebrow {
  position: absolute;
  top: calc(var(--u) * 36);
  left: 50%;
  margin: 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 14);
  font-weight: 500;
  white-space: nowrap;
  translate: -50% 0;
}

.at-switch {
  top: calc(var(--u) * 68);
  left: 50%;
  translate: -50% 0;
}

.at-copy {
  position: absolute;
  top: calc(var(--u) * 160);
  left: 50%;
  width: calc(var(--u) * 680);
  translate: -50% 0;
}

/* The copy sits over the scene: only its buttons take the pointer. */
.at-copy {
  pointer-events: none;
}

.at-copy :deep(button),
.at-copy :deep(a) {
  pointer-events: auto;
}

.at-detail {
  position: absolute;
  top: calc(var(--u) * 176);
  left: calc(var(--u) * 540);
  width: calc(var(--u) * 520);
}

.swap-leave-active {
  transition: opacity 0.16s ease-in;
}

.swap-leave-to {
  opacity: 0;
}

@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(calc(var(--u) * 40)) scale(0.4) rotate(-14deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .face {
    animation: none;
  }

  .turntable {
    transition: none;
  }
}
</style>
