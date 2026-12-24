<!-- @studio-id tpsvyt0ww3wa08xf -->
<!-- Compact switch: v04 with a smaller I want to switch that still stands out. Only the picked choice shows its icon, and it is painted in that choice's own colours with a glow of the same colour under the pill. The copy and the content under it move up into the room that frees. -->
<script setup lang="ts">
import BelowHero from '../_below/BelowHero.vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import FocusCard from '../_intent/FocusCard.vue'
import IntentCopy from '../_intent/IntentCopy.vue'
import IntentStage from '../_intent/IntentStage.vue'
import IntentSwitch from '../_intent/IntentSwitch.vue'
import LearnLanes from '../_intent/LearnLanes.vue'
import WaveMake from '../_intent/WaveMake.vue'
import WavePlay from '../_intent/WavePlay.vue'
import WaveTeach from '../_intent/WaveTeach.vue'
import { games } from '../_intent/games'
import { useIntentHero } from '../_intent/hero'
import type { IntentId } from '../_intent/offers'
import { origamiSkills } from '../_intent/origami'

// Learn picks among the skills and Play among the game covers. Teach and Make have nothing to bring forward.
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
} = useIntentHero('learn', {
  play: games,
  learn: origamiSkills,
  teach: [],
  make: [],
})

// What B Wave v11 says under these three choices, which is what its content shows.
const pitch: Partial<Record<IntentId, { line: string; alt: string }>> = {
  play: {
    line: 'Our own games and the ones learners are making. Find one you love, then see how it was made.',
    alt: 'See all games',
  },
  teach: {
    line: 'A training and a playbook for every program, so your first session is ready before it starts.',
    alt: 'See all programs',
  },
  make: {
    line: 'Tools that run in your browser, and bounties on the games the community is making.',
    alt: 'See all tools',
  },
}
const copy = computed(() => ({ ...intent.value, ...pitch[intentId.value] }))

const learning = computed(() => intentId.value === 'learn')
const room = ref<HTMLElement>()
const gallery = ref<InstanceType<typeof LearnLanes>>()

function pick(id: string) {
  select(selected.value?.id === id ? null : id)
}

// The hero's main button takes the choice's first step: a skill at random for Learn, Threadbare for Play.
function begin() {
  if (offers.value.length) pick(firstStep())
}

// Where the picked skill or game sits right now, for the open card to grow out of.
function placeOf(id: string) {
  if (learning.value) return gallery.value?.placeOf(id) ?? null
  return (
    room.value
      ?.querySelector<HTMLElement>(`[data-offer="${id}"]`)
      ?.getBoundingClientRect() ?? null
  )
}

// A click on the empty hero puts the open card back.
function dismiss(event: MouseEvent) {
  if (!selected.value) return
  const on = (event.target as HTMLElement).closest(
    '[data-offer], .forward, button, a',
  )
  if (!on) select(null)
}

// Play, Teach and Make lean a little toward the pointer, as in v11.
const look = { x: 0, y: 0, toX: 0, toY: 0 }
let frameId = 0

function follow(event: PointerEvent) {
  if (calm.value || !room.value) return
  const box = room.value.getBoundingClientRect()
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
  room.value?.style.setProperty('--look-x', look.x.toFixed(3))
  room.value?.style.setProperty('--look-y', look.y.toFixed(3))
  frameId = requestAnimationFrame(tick)
}

onMounted(() => (frameId = requestAnimationFrame(tick)))
onBeforeUnmount(() => cancelAnimationFrame(frameId))
</script>

<template>
  <IntentStage
    class="hero-clip"
    :accent="intent.accent"
    :height="800"
    @click="dismiss"
    @pointermove="follow"
    @pointerleave="rest"
  >
    <div ref="room" class="room">
      <Transition name="world" mode="out-in">
        <LearnLanes
          v-if="learning"
          ref="gallery"
          :skills="offers"
          :selected-id="selected?.id"
          :away="away"
          :calm="calm"
          @pick="pick"
        />
        <div v-else :key="intentId" class="world">
          <WavePlay
            v-if="intentId === 'play'"
            low
            :selected-id="selected?.id"
            :away="away"
            @pick="pick"
          />
          <WaveTeach v-else-if="intentId === 'teach'" low />
          <WaveMake v-else low />
        </div>
      </Transition>
    </div>
    <p class="eyebrow">Welcome to the Workshop</p>
    <IntentSwitch
      compact
      class="at-switch"
      :model-value="intentId"
      @update:model-value="choose"
    />
    <div class="focus">
      <FocusCard
        :offer="selected"
        :back="intent.all"
        :calm="calm"
        :from="placeOf"
        @close="select(null)"
        @returned="returned"
      />
    </div>
    <Transition name="swap" mode="out-in">
      <IntentCopy
        v-if="!selected"
        :key="intent.id"
        class="at-copy"
        :intent="copy"
        @primary="begin"
      />
    </Transition>
  </IntentStage>
  <BelowHero />
</template>

<style scoped>
/* Tabbing to a card that is out of sight must not scroll the hero sideways: the gallery brings the card in. */
.hero-clip.hero {
  overflow: clip;
}

/* The smaller switch frees room at the top: the content rises with the copy. */
.room {
  --look-x: 0;
  --look-y: 0;
  position: absolute;
  inset: 0;
  translate: 0 calc(var(--u) * -14);
}

.world {
  position: absolute;
  inset: 0;
}

.world-leave-active {
  transition: opacity 0.2s ease-in;
}

.world-leave-to {
  opacity: 0;
}

/* B Wave v11's content keeps its look: Figtree and 6px corners. Learn's cards carry their own. */
.world,
.focus {
  --font-sans: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-heading: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  font-family: var(--font-sans);
}

.world :deep(*),
.world :deep(*)::before,
.world :deep(*)::after,
.focus :deep(*),
.focus :deep(*)::before,
.focus :deep(*)::after {
  border-radius: 6px !important;
}

/* The open card, with v11's soft ring, in the middle of the hero. */
.focus {
  position: absolute;
  inset: calc(var(--u) * 110) 0 0;
  pointer-events: none;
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
  top: calc(var(--u) * 66);
  left: 50%;
  translate: -50% 0;
}

/* The copy sits over the room: only its buttons take the pointer. */
.at-copy {
  position: absolute;
  top: calc(var(--u) * 138);
  left: 50%;
  width: calc(var(--u) * 680);
  translate: -50% 0;
  pointer-events: none;
}

.at-copy :deep(button),
.at-copy :deep(a) {
  pointer-events: auto;
}

.swap-leave-active {
  transition: opacity 0.16s ease-in;
}

.swap-leave-to {
  opacity: 0;
}
</style>
