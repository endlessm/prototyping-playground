<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ChoiceId } from './content'

// The hero's only decoration: one thin line that runs across the page with a small orange ball rolling along it.
// It is the ground under the words, flat in the middle, and plays at their two sides. Each choice bends it another way: Play bounces,
// Learn draws wide loops, Contribute links small ones, Teach is a steady wave. The colour never changes.
const props = defineProps<{
  choice: ChoiceId
  width: number
  height: number
  // How far down the line lies.
  low: number
  running: boolean
  still: boolean
}>()

// One formula draws every shape, a trochoid: `turns` across the page, `tall` in pixels, and `curl`, which is 1 for
// bounces with a sharp foot, 0 for a wave and below -1 for loops.
interface Shape {
  turns: number
  tall: number
  curl: number
}
const shapes: Record<ChoiceId, Shape> = {
  play: { turns: 11, tall: 40, curl: 1 },
  learn: { turns: 7, tall: 46, curl: -2.6 },
  contribute: { turns: 15, tall: 28, curl: -2.6 },
  teach: { turns: 8, tall: 22, curl: 0 },
}

const POINTS = 720
const TAIL = 5
const LAP_MS = 16000
const MORPH_MS = 900

const line = ref('')
const tail = ref<string[]>([])
const ball = ref({ x: 0, y: 0 })

const shape = { ...shapes[props.choice] }
let from = { ...shape }
let morph = 1
let lap = 0.12
let last = 0
let frame = 0
let xs: number[] = []
let ys: number[] = []
let far: number[] = []

const smooth = (t: number) => t * t * (3 - 2 * t)
const clamp = (t: number) => Math.min(1, Math.max(0, t))

function bend() {
  const { width, low } = props
  // A phone has no room beside the words: the line ripples under them instead.
  const narrow = width < 760
  const turns = narrow ? shape.turns / 2 : shape.turns
  const tall = narrow ? 9 : shape.tall
  const step = width / (2 * Math.PI * turns)
  xs = []
  ys = []
  far = [0]
  for (let i = 0; i <= POINTS; i++) {
    const u = -0.06 + (1.12 * i) / POINTS
    const side = narrow ? 1 : smooth(clamp((Math.abs(u - 0.5) - 0.24) / 0.2))
    const angle = 2 * Math.PI * turns * (u - 0.5)
    xs.push(u * width - shape.curl * step * side * Math.sin(angle))
    ys.push(low - tall * side * (1 - Math.cos(angle)))
    if (i) far.push(far[i - 1]! + Math.hypot(xs[i]! - xs[i - 1]!, ys[i]! - ys[i - 1]!))
  }
  line.value = trace(0, POINTS)
}

function trace(start: number, end: number) {
  let d = ''
  for (let i = Math.max(0, start); i <= end; i++) d += `${d ? 'L' : 'M'}${xs[i]!.toFixed(1)} ${ys[i]!.toFixed(1)}`
  return d
}

function indexAt(distance: number) {
  let lowest = 0
  let highest = POINTS
  while (lowest < highest) {
    const middle = (lowest + highest) >> 1
    if (far[middle]! < distance) lowest = middle + 1
    else highest = middle
  }
  return lowest
}

function roll() {
  const total = far[POINTS]!
  const distance = lap * total
  const at = Math.max(1, indexAt(distance))
  const share = (distance - far[at - 1]!) / (far[at]! - far[at - 1]! || 1)
  ball.value = {
    x: xs[at - 1]! + (xs[at]! - xs[at - 1]!) * share,
    y: ys[at - 1]! + (ys[at]! - ys[at - 1]!) * share,
  }
  // The tail is cut in pieces, each fainter than the one before the ball.
  const cuts = Array.from({ length: TAIL + 1 }, (_, i) => indexAt(Math.max(0, distance - (i * 150) / TAIL)))
  tail.value = cuts.slice(1).map((cut, i) => trace(cut, i ? cuts[i]! : at - 1) + (i ? '' : `L${ball.value.x} ${ball.value.y}`))
}

function tick(now: number) {
  const passed = Math.min(50, now - (last || now))
  last = now
  if (morph < 1) {
    morph = Math.min(1, morph + passed / MORPH_MS)
    const to = shapes[props.choice]
    const eased = 1 - (1 - morph) ** 4
    shape.turns = from.turns + (to.turns - from.turns) * eased
    shape.tall = from.tall + (to.tall - from.tall) * eased
    shape.curl = from.curl + (to.curl - from.curl) * eased
    bend()
  }
  lap = (lap + passed / LAP_MS) % 1
  roll()
  frame = requestAnimationFrame(tick)
}

function start() {
  cancelAnimationFrame(frame)
  last = 0
  if (props.running) frame = requestAnimationFrame(tick)
}

function settle() {
  Object.assign(shape, shapes[props.choice])
  morph = 1
}

watch(
  () => props.choice,
  () => {
    if (props.still) {
      settle()
      redraw()
      return
    }
    from = { ...shape }
    morph = 0
  },
)

function redraw() {
  if (!props.width) return
  bend()
  roll()
}

watch(() => [props.width, props.low], redraw)
watch(() => props.running, start)
onMounted(() => {
  redraw()
  start()
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <svg class="line" :width="width" :height="height" fill="none" aria-hidden="true">
    <path :d="line" stroke="var(--ui-border-accented)" stroke-width="1.5" />
    <path
      v-for="(piece, index) in tail"
      :key="index"
      :d="piece"
      stroke="var(--ui-primary)"
      stroke-width="2"
      :opacity="1 - index / TAIL"
    />
    <circle :cx="ball.x" :cy="ball.y" r="7" fill="var(--ui-primary)" />
  </svg>
</template>

<style scoped>
.line {
  position: absolute;
  z-index: -1;
  top: 0;
  left: 0;
  max-width: none;
  pointer-events: none;
  mask-image: linear-gradient(to right, transparent, #000 9%, #000 91%, transparent);
}
</style>
