<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Offer } from './offers'
import SkillCard from './SkillCard.vue'

// Learn's cards on the inside of a curved wall, seen from its middle: small and far in the centre, large and turned
// inward at the sides. It drifts on its own, can be dragged, and holds a picked card in the centre.
const props = defineProps<{
  skills: Offer[]
  selectedId?: string
  away: Set<string>
  calm: boolean
}>()
const emit = defineEmits<{ pick: [id: string] }>()

// Every measure is a pixel of the 1216px hero frame.
const frameWidth = 1216
const top = 426
const height = 364
const cardWidth = 264
const cardHeight = 343
const gap = 18
// The wall is a circle of this radius, turning on an axis this far behind the screen, seen from this far in front.
const radius = 640
const depth = 60
const perspective = 820
// Past this angle from the centre a card is behind the hero's edge; it fades out over the last stretch before it.
const reach = 1.78
const fade = 0.14
// Units of wall that pass each second while nobody touches it.
const drift = 24
const pop = 44

const pitch = cardWidth + gap
// The skills twice over, so the wall is longer than what shows and never runs out.
const strip = computed(() =>
  [0, 1].flatMap((copy) =>
    props.skills.map((skill) => ({ skill, copy, key: `${copy}-${skill.id}` })),
  ),
)
const length = computed(() => strip.value.length * pitch)

const stage = ref<HTMLElement>()
const hovered = ref(false)
const grabbing = ref(false)
const cards: (HTMLElement | null)[] = []
const angles: number[] = []

let unit = 1
let shift = 0
let velocity = 0
// Where the wall is heading while a card is picked or focused.
let target: number | null = null
let frameId = 0
let last = 0
let started = 0
let observer: ResizeObserver | undefined
let drag: {
  x: number
  shift: number
  moved: boolean
  lastX: number
  time: number
  speed: number
} | null = null
let dragged = false

const clamp = (value: number) => Math.max(0, Math.min(1, value))
// A place on the wall measured from the centre of the view, the short way round.
const fromCentre = (place: number) => {
  const whole = length.value
  return ((((place + whole / 2) % whole) + whole) % whole) - whole / 2
}
const placeAt = (index: number) =>
  fromCentre(index * pitch + pitch / 2 + shift)

function tick(now: number) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
  last = now
  started ||= now
  if (drag?.moved) {
    // The pointer sets the place.
  } else if (target !== null) {
    shift += (target - shift) * Math.min(1, dt * 5)
  } else {
    const cruise = props.calm || hovered.value ? 0 : -drift
    velocity += (cruise - velocity) * Math.min(1, dt * 2.2)
    shift += velocity * dt
  }
  // The wall builds from its centre outward.
  const built = props.calm ? 1 : clamp((now - started - 120) / 1300)
  strip.value.forEach((_, index) => {
    const card = cards[index]
    if (!card) return
    const angle = placeAt(index) / radius
    angles[index] = angle
    const side = Math.abs(angle)
    const arrived = clamp((built * 1.1 - side / reach) / 0.12)
    const shown = clamp((reach - side) / fade) * arrived
    card.style.setProperty('--shown', shown.toFixed(3))
    card.style.pointerEvents = shown < 0.5 ? 'none' : ''
    card.style.transform = `translateZ(${(-depth * unit).toFixed(1)}px) rotateY(${(-angle).toFixed(4)}rad) translateZ(${(
      -radius *
      unit *
      (1 + 0.25 * (1 - arrived))
    ).toFixed(1)}px)`
  })
  frameId = requestAnimationFrame(tick)
}

// Turns the wall the short way until this card faces the viewer.
function bring(index: number) {
  target = shift - placeAt(index)
}

function nearest(id: string) {
  let best = -1
  strip.value.forEach((item, index) => {
    if (item.skill.id !== id) return
    if (best < 0 || Math.abs(placeAt(index)) < Math.abs(placeAt(best)))
      best = index
  })
  return best
}

function choose(id: string) {
  if (!dragged) emit('pick', id)
}

// A card reached with the keyboard may be round the back: it comes to the front.
function reveal(index: number, event: FocusEvent) {
  if ((event.target as HTMLElement).matches(':focus-visible')) bring(index)
}

function settle() {
  if (!props.selectedId) target = null
}

function grab(event: PointerEvent) {
  if (props.selectedId || event.button !== 0) return
  drag = {
    x: event.clientX,
    shift,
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
  target = null
  // Cards in the centre are far away and move less than the pointer, so the wall travels a little further than it.
  const travel = 1.3 / unit
  const elapsed = Math.max(1, event.timeStamp - drag.time)
  drag.speed = (((event.clientX - drag.lastX) * travel) / elapsed) * 1000
  drag.lastX = event.clientX
  drag.time = event.timeStamp
  shift = drag.shift + distance * travel
}

function release() {
  window.removeEventListener('pointermove', pull)
  if (drag?.moved) {
    velocity = Math.max(-1600, Math.min(1600, drag.speed))
    // The click that ends a drag must not pick the card under the pointer.
    dragged = true
    window.setTimeout(() => (dragged = false))
  }
  drag = null
  grabbing.value = false
}

// Where a skill's card sits on screen right now, or null while it is out of sight.
function placeOf(id: string) {
  const index = nearest(id)
  const card = cards[index]
  if (!card || Math.abs(angles[index] ?? reach) > reach - fade) return null
  return card.getBoundingClientRect()
}

watch(
  () => props.selectedId,
  (id) => {
    velocity = 0
    if (!id) return (target = null)
    const index = nearest(id)
    if (index >= 0) bring(index)
  },
)

function measure() {
  if (stage.value) unit = stage.value.clientWidth / frameWidth || 1
}

onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (stage.value) observer.observe(stage.value)
  frameId = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frameId)
  observer?.disconnect()
  window.removeEventListener('pointermove', pull)
  window.removeEventListener('pointerup', release)
})

defineExpose({ placeOf })
</script>

<template>
  <div
    ref="stage"
    class="learn-wall"
    :class="{ dimmed: selectedId, grabbing }"
    :style="{
      '--wall-u': 'var(--u)',
      '--wall-top': top,
      '--wall-height': height,
      '--wall-view': perspective,
      '--card-w': cardWidth,
      '--card-h': cardHeight,
      '--card-scale': cardWidth / 300,
      '--pop': pop,
    }"
    @pointerdown="grab"
  >
    <div class="wall-world">
      <div
        v-for="(item, index) in strip"
        :key="item.key"
        :ref="(element) => (cards[index] = element as HTMLElement | null)"
        class="wall-slot"
        :class="{ away: away.has(item.skill.id) }"
        :aria-hidden="item.copy ? true : undefined"
        @pointerenter="hovered = true"
        @pointerleave="hovered = false"
      >
        <div class="wall-pop">
          <SkillCard
            :skill="item.skill"
            :tabindex="item.copy ? -1 : undefined"
            :aria-pressed="selectedId === item.skill.id"
            @click="choose(item.skill.id)"
            @focus="reveal(index, $event)"
            @blur="settle"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.learn-wall {
  position: absolute;
  top: calc(var(--u) * var(--wall-top));
  right: 0;
  left: 0;
  height: calc(var(--u) * var(--wall-height));
  perspective: calc(var(--u) * var(--wall-view));
  perspective-origin: 50% 50%;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  transition:
    opacity 0.4s ease-out,
    filter 0.4s ease-out;
}

.learn-wall.grabbing {
  cursor: grabbing;
}

.learn-wall.dimmed {
  opacity: 0.28;
  filter: blur(calc(var(--u) * 2.5));
  cursor: default;
}

.wall-world {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  transform-style: preserve-3d;
}

/* The card is drawn at its own 300-unit width and sized down to the slot. */
.wall-slot {
  --u: calc(var(--wall-u) * var(--card-scale));
  --skill-lift: 0px;
  --skill-scale: 1;
  position: absolute;
  top: calc(var(--wall-u) * var(--card-h) / -2);
  left: calc(var(--wall-u) * var(--card-w) / -2);
  width: calc(var(--wall-u) * var(--card-w));
  height: calc(var(--wall-u) * var(--card-h));
  transform-style: preserve-3d;
}

.wall-pop {
  width: 100%;
  height: 100%;
  opacity: var(--shown, 0);
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
}

/* A card under the pointer steps off the wall, toward the viewer. */
.wall-slot:hover .wall-pop,
.wall-slot:focus-within .wall-pop {
  transform: translateZ(calc(var(--wall-u) * var(--pop)));
}

.wall-slot.away .wall-pop {
  visibility: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .learn-wall,
  .wall-pop {
    transition: none;
  }
}
</style>
