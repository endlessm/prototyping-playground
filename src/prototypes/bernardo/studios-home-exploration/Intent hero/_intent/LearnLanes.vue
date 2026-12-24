<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Offer } from './offers'
import SkillCard from './SkillCard.vue'

// Learn's cards in two tilted lanes that slide past each other, one each way. A lane can be dragged or scrolled
// sideways by hand, then picks its slide up again. The lanes wait while someone is choosing.
const props = defineProps<{
  skills: Offer[]
  selectedId?: string
  away: Set<string>
  calm: boolean
}>()
const emit = defineEmits<{ pick: [id: string] }>()

// Every measure is a pixel of the 1216px hero frame.
const frameWidth = 1216
const top = 414
const height = 400
const cardWidth = 296
const cardHeight = 146
const gap = 16
const laneGap = 14
// How far the lanes run past the frame's sides, so the tilt never shows their ends.
const overhang = 30
const tilt = 2
// Units a lane slides each second, and the seconds it waits after being moved by hand.
const speed = 32
const rest = 0.8

const pitch = cardWidth + gap
const lanes = computed(() => {
  const half = Math.ceil(props.skills.length / 2)
  return [props.skills.slice(0, half), props.skills.slice(half)]
})

const root = ref<HTMLElement>()
const hovered = ref(false)
const focused = ref(false)
const grabbing = ref(false)
const belts: (HTMLElement | null)[] = []
// Each lane's place along its own list, and when it may slide again. The second starts half a card along, so
// the two rows don't line up.
const runs = [
  { place: 0, resumeAt: 0, direction: 1 },
  { place: pitch / 2, resumeAt: 0, direction: -1 },
]

let unit = 1
let frameId = 0
let last = 0
let observer: ResizeObserver | undefined
let drag: { lane: number; x: number; place: number; moved: boolean } | null =
  null
let dragged = false

function tick(now: number) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
  last = now
  const waiting =
    props.calm || hovered.value || focused.value || !!props.selectedId
  lanes.value.forEach((lane, index) => {
    const run = runs[index]!
    const belt = belts[index]
    if (!belt) return
    const whole = lane.length * pitch
    if (!waiting && !drag && now >= run.resumeAt) {
      run.place += run.direction * speed * dt
      run.place = ((run.place % whole) + whole) % whole
    }
    // Each list is drawn three times: the middle one is the list itself, with a spare on either side.
    belt.style.transform = `translate3d(${(-(run.place + whole) * unit).toFixed(2)}px, 0, 0)`
  })
  frameId = requestAnimationFrame(tick)
}

function choose(id: string) {
  if (!dragged) emit('pick', id)
}

function move(lane: number, place: number) {
  const whole = lanes.value[lane]!.length * pitch
  runs[lane]!.place = ((place % whole) + whole) % whole
  runs[lane]!.resumeAt = performance.now() + rest * 1000
}

// A card reached with the keyboard may be outside the frame: its lane jumps to put it in the middle. The place may
// be before the list's start here, which the spare copy on the left covers, so the focused card itself is the one shown.
function reveal(lane: number, index: number, event: FocusEvent) {
  if (!(event.target as HTMLElement).matches(':focus-visible')) return
  runs[lane]!.place =
    index * pitch - overhang - (frameWidth - cardWidth) / 2
}

function grab(lane: number, event: PointerEvent) {
  if (props.selectedId || event.button !== 0) return
  drag = { lane, x: event.clientX, place: runs[lane]!.place, moved: false }
  window.addEventListener('pointermove', pull)
  window.addEventListener('pointerup', release, { once: true })
}

function pull(event: PointerEvent) {
  if (!drag) return
  const distance = event.clientX - drag.x
  if (!drag.moved && Math.abs(distance) < 6) return
  drag.moved = true
  grabbing.value = true
  move(drag.lane, drag.place - distance / unit)
}

function release() {
  window.removeEventListener('pointermove', pull)
  if (drag?.moved) {
    // The click that ends a drag must not pick the card under the pointer.
    dragged = true
    window.setTimeout(() => (dragged = false))
  }
  drag = null
  grabbing.value = false
}

// A sideways scroll on a trackpad or wheel moves the lane under it.
function scroll(lane: number, event: WheelEvent) {
  if (props.selectedId || Math.abs(event.deltaX) <= Math.abs(event.deltaY))
    return
  event.preventDefault()
  move(lane, runs[lane]!.place + event.deltaX / unit)
}

// Where a skill's card sits on screen right now: the copy nearest the middle, or null when none is in the frame.
function placeOf(id: string) {
  const frame = root.value?.getBoundingClientRect()
  if (!frame) return null
  const middle = frame.left + frame.width / 2
  const off = (card: DOMRect) => Math.abs(card.left + card.width / 2 - middle)
  const card = [
    ...root.value!.querySelectorAll<HTMLElement>(`[data-offer="${id}"]`),
  ]
    .map((element) => element.getBoundingClientRect())
    .sort((a, b) => off(a) - off(b))[0]
  if (!card || card.right < frame.left || card.left > frame.right) return null
  return card
}

function measure() {
  if (root.value) unit = root.value.clientWidth / frameWidth || 1
}

onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (root.value) observer.observe(root.value)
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
    ref="root"
    class="learn-lanes"
    :class="{ dimmed: selectedId, grabbing }"
    :style="{
      '--lanes-top': top,
      '--lanes-height': height,
      '--card-w': cardWidth,
      '--card-h': cardHeight,
      '--card-gap': gap,
      '--lane-gap': laneGap,
      '--overhang': overhang,
      '--tilt': `${tilt}deg`,
    }"
    @pointerenter="hovered = true"
    @pointerleave="hovered = false"
    @focusin="focused = true"
    @focusout="focused = false"
  >
    <div class="lanes-tilt">
      <div
        v-for="(lane, index) in lanes"
        :key="index"
        class="lane"
        @pointerdown="grab(index, $event)"
        @wheel="scroll(index, $event)"
      >
        <div
          :ref="(element) => (belts[index] = element as HTMLElement | null)"
          class="lane-belt"
        >
          <div
            v-for="copy in 3"
            :key="copy"
            class="lane-run"
            :class="{ spare: copy !== 2 }"
            :aria-hidden="copy !== 2 ? true : undefined"
          >
            <div
              v-for="(skill, place) in lane"
              :key="skill.id"
              class="lane-slot"
              :class="{ away: away.has(skill.id) }"
              :style="{ '--i': place }"
            >
              <SkillCard
                wide
                :skill="skill"
                :tabindex="copy !== 2 ? -1 : undefined"
                :aria-pressed="selectedId === skill.id"
                @click="choose(skill.id)"
                @focus="reveal(index, place, $event)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.learn-lanes {
  position: absolute;
  top: calc(var(--u) * var(--lanes-top));
  right: 0;
  left: 0;
  display: grid;
  align-content: center;
  height: calc(var(--u) * var(--lanes-height));
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 8%,
    #000 92%,
    transparent
  );
  transition:
    opacity 0.4s ease-out,
    filter 0.4s ease-out;
}

.learn-lanes.grabbing {
  cursor: grabbing;
}

.learn-lanes.dimmed {
  opacity: 0.28;
  filter: blur(calc(var(--u) * 2.5));
  cursor: default;
}

.lanes-tilt {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(var(--u) * var(--lane-gap));
  margin-inline: calc(var(--u) * var(--overhang) * -1);
  rotate: var(--tilt);
}

.lane-belt {
  display: flex;
  width: max-content;
  will-change: transform;
}

.lane-run {
  display: flex;
  flex: none;
  gap: calc(var(--u) * var(--card-gap));
  padding-right: calc(var(--u) * var(--card-gap));
}

/* The cards come in from the right, one after another. */
.lane-slot {
  flex: none;
  width: calc(var(--u) * var(--card-w));
  height: calc(var(--u) * var(--card-h));
  animation: lane-arrive 0.65s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  animation-delay: calc(var(--i) * 90ms + 100ms);
}

/* The spare copies would cross the frame on their way in, so they only fade in once the list has landed. */
.spare .lane-slot {
  animation: lane-appear 0.3s ease-out 0.9s both;
}

.lane-slot.away {
  visibility: hidden;
}

@keyframes lane-arrive {
  from {
    opacity: 0;
    transform: translateX(calc(var(--u) * 1000));
  }
}

@keyframes lane-appear {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .learn-lanes {
    transition: none;
  }

  .lane-slot,
  .spare .lane-slot {
    animation: none;
  }
}
</style>
