<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSection } from '../_kit/motion'
import { mixed as skills } from './r2-skills'

// v07's wheel: the 13 pieces on the rim of one very large paper disc that turns a step at a time. The piece at the
// top is the largest and its name, domain and what you make are set under it, on the disc, which takes that
// domain's paper. Pointing at or focusing a piece turns it to the top; the wheel waits while pointed at.
const { running, reduced } = useSection()

const count = skills.length
const step = 360 / count
const dwell = 4000
const travel = 1000

const stage = ref<HTMLElement>()
const width = ref(1200)
// The wheel's angle in steps; it only grows or shrinks by whole steps, and the pieces follow it continuously.
// It opens on a skill whose outcome speaks for the whole platform rather than for one game.
const turn = ref(Math.max(0, skills.findIndex((s) => s.id === 'aesthetics')))
const pointed = ref(false)
const focused = ref(false)

// `marks`: each piece's size by its distance from the top, in steps. On desktop the side pieces stay 200px or more.
const geometry = computed(() => {
  const w = width.value
  if (w >= 1024) return { piece: 330, radius: 680, top: 190, name: 'lg', marks: [1, 0.63, 0.61, 0.5], caption: 40, lift: 16 }
  if (w >= 640) return { piece: 216, radius: 480, top: 136, name: 'md', marks: [1, 0.72, 0.62, 0.5], caption: 40, lift: 14 }
  return { piece: 156, radius: 300, top: 92, name: 'sm', marks: [1, 0.5, 0.46, 0.4], caption: 18, lift: 10 }
})

const sizeAt = (d: number) => {
  const marks = geometry.value.marks
  const a = Math.abs(d)
  if (a >= 3) return marks[3]
  const i = Math.floor(a)
  return marks[i] + (marks[i + 1] - marks[i]) * (a - i)
}

const current = computed(() => ((Math.round(turn.value) % count) + count) % count)
const skill = computed(() => skills[current.value])

const placed = computed(() => {
  const { piece, radius, top, lift } = geometry.value
  const cx = width.value / 2
  const cy = top + radius
  return skills.map((s, i) => {
    // The piece's distance from the top in steps, taken the short way round.
    let d = (((i - turn.value) % count) + count) % count
    if (d > count / 2) d -= count
    const angle = (d * step * Math.PI) / 180
    const x = cx + radius * Math.sin(angle)
    // The piece arriving at the top rises a little clear of the rim, and settles back as it leaves.
    const y = cy - radius * Math.cos(angle) - lift * Math.max(0, 1 - Math.abs(d))
    const scale = sizeAt(d)
    const fade = Math.max(0, Math.min(1, (3.2 - Math.abs(d)) / 0.8))
    return {
      s,
      i,
      style: {
        width: `${piece}px`,
        height: `${piece}px`,
        transform: `translate3d(${x - piece / 2}px, ${y - piece / 2}px, 0) scale(${scale})`,
        opacity: fade,
        zIndex: 20 - Math.round(Math.abs(d) * 2),
        pointerEvents: fade > 0 ? ('auto' as const) : ('none' as const),
      },
    }
  })
})

// Turning: one eased move from where the wheel is to the target, in about a second, never a bounce.
let frame = 0
let timer: ReturnType<typeof setTimeout> | undefined
function turnTo(target: number, instant = false) {
  cancelAnimationFrame(frame)
  frame = 0
  if (instant || reduced.value) {
    turn.value = target
    return
  }
  const from = turn.value
  const distance = target - from
  const length = travel * Math.min(1.6, Math.max(1, Math.abs(distance) * 0.6))
  const begin = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - begin) / length)
    turn.value = from + distance * (1 - Math.pow(1 - t, 4))
    if (t < 1) frame = requestAnimationFrame(tick)
    else {
      frame = 0
      schedule()
    }
  }
  frame = requestAnimationFrame(tick)
}

// The nearest whole turn that brings piece `i` to the top.
function bring(i: number, instant = false) {
  const base = Math.round(turn.value)
  let d = (((i - base) % count) + count) % count
  if (d > count / 2) d -= count
  clearTimeout(timer)
  turnTo(base + d, instant)
}

const waiting = computed(() => !running.value || pointed.value || focused.value)
function schedule() {
  clearTimeout(timer)
  if (waiting.value) return
  timer = setTimeout(() => turnTo(Math.round(turn.value) + 1), dwell)
}
watch(waiting, schedule)

let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(() => (width.value = stage.value?.clientWidth ?? width.value))
  if (stage.value) observer.observe(stage.value)
  schedule()
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  clearTimeout(timer)
})

function enterPiece(event: PointerEvent, i: number) {
  // Only a real movement of the mouse counts: a piece that slides under a resting pointer doesn't turn the wheel.
  if (event.pointerType !== 'mouse' || frame || i === current.value) return
  if (!event.movementX && !event.movementY) return
  bring(i)
}
function focusPiece(i: number) {
  focused.value = true
  bring(i)
}
function blur(event: FocusEvent) {
  if (!stage.value?.contains(event.relatedTarget as Node)) focused.value = false
}
function enterStage(event: PointerEvent) {
  if (event.pointerType === 'mouse') pointed.value = true
}
</script>

<template>
  <div
    ref="stage"
    class="lp7-stage"
    :class="`lp7-${geometry.name}`"
    :style="{
      '--lp7-top': `${geometry.top}px`,
      '--lp7-radius': `${geometry.radius}px`,
      '--lp7-piece': `${geometry.piece}px`,
      '--lp7-caption': `${geometry.caption}px`,
      '--lp7-disc': skill.paper.paper,
      '--lp7-ink': skill.paper.ink,
    }"
    @pointerenter="enterStage"
    @pointerleave="pointed = false"
  >
    <div class="lp7-disc" aria-hidden="true" />

    <ul class="lp7-pieces">
      <li
        v-for="p in placed"
        :key="p.s.id"
        class="lp7-piece"
        :class="{ 'lp7-top': p.i === current }"
        :style="p.style"
        tabindex="0"
        @pointermove="enterPiece($event, p.i)"
        @click="bring(p.i)"
        @focus="focusPiece(p.i)"
        @blur="blur"
      >
        <img :src="p.s.art" alt="" draggable="false" />
        <span class="lp7-sr">{{ p.s.name }}, {{ p.s.domainLabel }}. You make: {{ p.s.makes }}</span>
      </li>
    </ul>

    <div class="lp7-caption" aria-hidden="true">
      <Transition name="lp7-swap" mode="out-in">
        <div :key="skill.id" class="lp7-words">
          <p class="lp7-name">{{ skill.name }}</p>
          <p class="lp7-domain">{{ skill.domainLabel }}</p>
          <p class="lp7-makes">{{ skill.makes }}</p>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.lp7-stage {
  position: relative;
  height: 396px;
  overflow: clip;
}

/* The disc: its rim runs through the middle of the top piece. */
.lp7-disc {
  position: absolute;
  top: var(--lp7-top);
  left: 50%;
  width: calc(var(--lp7-radius) * 2);
  height: calc(var(--lp7-radius) * 2);
  border-radius: 50%;
  background: var(--lp7-disc);
  transform: translateX(-50%);
  transition: background-color 0.6s var(--k2-ease);
}

.lp7-pieces {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lp7-piece {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 50%;
  outline: none;
  cursor: pointer;
  transform-origin: center;
  will-change: transform;
}

.lp7-top {
  cursor: default;
}

/* Each piece stands on the bottom of its square, so wide and tall pieces keep the same distance to the caption. */
.lp7-piece img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: 50% 100%;
  pointer-events: none;
  user-select: none;
}

.lp7-piece:focus-visible {
  outline: 3px solid #17181c;
  outline-offset: 6px;
}

.lp7-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.lp7-caption {
  position: absolute;
  top: calc(var(--lp7-top) + var(--lp7-piece) / 2 + var(--lp7-caption));
  left: 50%;
  width: min(100% - 40px, 640px);
  text-align: center;
  transform: translateX(-50%);
}

.lp7-words {
  display: grid;
  justify-items: center;
  gap: 10px;
}

.lp7-name {
  max-width: 12em;
  margin: 0;
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.02;
  text-wrap: balance;
}

.lp7-domain {
  margin: 2px 0 0;
  color: var(--lp7-ink);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.lp7-makes {
  max-width: 26em;
  margin: 0;
  color: #17181c;
  font-size: 17px;
  line-height: 1.45;
  text-wrap: balance;
}

.lp7-md {
  height: 560px;
}

.lp7-md .lp7-name {
  font-size: 46px;
}

.lp7-lg {
  height: 660px;
}

/* The skill's name stays a step under the section's 60px title, so the paper piece leads; the domain is part of
   the display, the outcome reads quietly under it. */
.lp7-lg .lp7-name {
  max-width: 9em;
  font-size: 48px;
  line-height: 50px;
}

.lp7-lg .lp7-words {
  gap: 0;
}

.lp7-lg .lp7-domain {
  margin-top: 10px;
  font-size: 26px;
  line-height: 30px;
}

.lp7-lg .lp7-makes {
  margin-top: 14px;
  font-size: 18px;
  line-height: 26px;
}

/* The caption never goes blank: the old words leave at once and the new ones arrive from a light tint, while the
   piece reaches the top. */
.lp7-swap-enter-active {
  transition:
    opacity 0.32s var(--k2-ease),
    transform 0.4s var(--k2-ease);
}

.lp7-swap-enter-from {
  opacity: 0.35;
  transform: translateY(6px);
}

@media (prefers-reduced-motion: reduce) {
  .lp7-disc,
  .lp7-swap-enter-active {
    transition: none;
  }
}
</style>
