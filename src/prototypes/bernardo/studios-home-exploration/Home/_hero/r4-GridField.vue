<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { GridMetrics } from './r3-grid'
import { gradientSteps } from './r4-colors'

// The grid's lit cells (v09), on one canvas over the lines. While the hero is open, cells fade in and out in the
// colours of the choice's gradient, each at its own point between the two ends: whole cells, faint, and smaller
// squares inside a cell, stronger. `pulse` sends one ring of cells out from a point, and the colours change as the
// ring passes. `ripple` is a small ring around a point, for something that happens on the grid.
const props = withDefaults(
  defineProps<{
    metrics: GridMetrics
    // The two ends of the choice's gradient: any CSS colours, variables included.
    from: string
    to: string
    // False while the hero is off screen. Nothing moves then.
    running: boolean
    // Reduced motion: a still pattern, and a colour change with no pulse.
    still: boolean
    // How many cells are lit at once, 1 being v08's share of the grid.
    amount?: number
    // How fast a cell comes and goes, 1 being v08's pace.
    speed?: number
  }>(),
  { amount: 3, speed: 1.6 },
)

const canvas = ref<HTMLCanvasElement>()

// Positions count half cells from the first line, so a small square can sit in any quarter of a cell.
interface Spark {
  hx: number
  hy: number
  small: boolean
  peak: number
  // Where its colour sits between the gradient's two ends, as a step of the palette.
  tone: number
  born: number
  attack: number
  hold: number
  release: number
}

type Palette = string[]

interface Pulse {
  x: number
  y: number
  born: number
  // How far the ring goes, and how long it takes to get there.
  reach: number
  ms: number
  strength: number
  // A pulse changes the colours as it passes: the cells it hasn't reached keep `before`. A ripple leaves them alone.
  recolor: boolean
  before: Palette
}

// The share of the grid lit at once when `amount` is 1.
const DENSITY = 0.055
// How many colours the gradient is cut into.
const TONES = 8
// The ring reaches the farthest corner in this long, a little faster at first than at the end.
const PULSE_MS = 1100
const PULSE_SLOWING = 1.35
// How fast a cell goes dark again once the ring has passed. Short, so the ring stays a ring a few cells wide.
const PULSE_FADE_MS = 120

let context: CanvasRenderingContext2D | null = null
let sparks: Spark[] = []
let pulses: Pulse[] = []
let current: Palette = []
let frameId = 0
let lastFrame = 0
let lastDraw = 0
// The cells' own time: it runs faster or slower than the clock with `speed`, and stops while they are out of sight.
let clock = 0
let nextSpawn = 0
// The cell size the cells on screen were laid out for.
let laidCell = 0

let seed = 7
function random() {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

// The same cell always gets the same number, so a pulse has grain that doesn't flicker.
function grain(col: number, row: number, salt: number) {
  let h = Math.imul(col + 101, 374761393) ^ Math.imul(row + 211, 668265263) ^ Math.imul(salt + 1, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const smooth = (value: number) => value * value * (3 - 2 * value)

function size() {
  const { width, height, cell, x0 } = props.metrics
  return { cols: Math.ceil((width - x0) / cell), rows: Math.ceil(height / cell) }
}

function palette(from: string, to: string): Palette {
  return canvas.value ? gradientSteps(canvas.value, from, to, TONES) : current
}

// Cells light up along the sides and the bottom, and leave the middle to the words.
function weight(col: number, row: number) {
  const { width, height, cell, x0 } = props.metrics
  const side = Math.abs(x0 + (col + 0.5) * cell - width / 2) / (width / 2)
  const down = ((row + 0.5) * cell) / height
  const edge = clamp((side - 0.5) / 0.38) ** 1.4
  const bottom = clamp((down - 0.66) / 0.3) * 0.3
  return Math.max(edge, bottom, width < 760 ? 0.15 : 0.02)
}

function pickCell(): [number, number] {
  const { cols, rows } = size()
  let col = 0
  let row = 0
  for (let attempt = 0; attempt < 16; attempt++) {
    col = Math.floor(random() * cols)
    row = Math.floor(random() * rows)
    if (random() < weight(col, row)) break
  }
  return [col, row]
}

function spark(hx: number, hy: number, small: boolean, peak: number, born: number): Spark {
  return {
    hx,
    hy,
    small,
    peak,
    tone: Math.floor(random() * TONES),
    born,
    attack: 1400 + random() * 1400,
    hold: 1200 + random() * 4200,
    release: 2200 + random() * 1800,
  }
}

// One arrival: a few small squares stepping down a diagonal, or a whole cell with fainter neighbours.
function spawn(now: number) {
  const [col, row] = pickCell()
  if (random() < 0.38) {
    const count = 1 + Math.floor(random() * 3)
    const lean = random() < 0.5 ? 1 : -1
    let hx = col * 2 + (random() < 0.5 ? 0 : 1)
    let hy = row * 2 + (random() < 0.5 ? 0 : 1)
    for (let step = 0; step < count; step++) {
      sparks.push(spark(hx, hy, true, 0.2 + random() * 0.3, now + step * 260))
      hx += lean
      hy += 1
    }
    return
  }
  const peak = 0.1 + random() * 0.12
  sparks.push(spark(col * 2, row * 2, false, peak, now))
  const neighbours = Math.floor(random() * 3)
  for (let step = 0; step < neighbours; step++) {
    const across = random() < 0.5
    const way = random() < 0.5 ? 1 : -1
    sparks.push(
      spark(
        (col + (across ? way : 0)) * 2,
        (row + (across ? 0 : way)) * 2,
        false,
        peak * (0.3 + random() * 0.35),
        now + 300 + step * 250,
      ),
    )
  }
}

function target() {
  const { cols, rows } = size()
  return Math.max(4, Math.min(600, Math.round(cols * rows * DENSITY * props.amount)))
}

// Fills the grid as if it had been open for a while, so the first frame isn't empty.
function fill() {
  seed = 7
  sparks = []
  const goal = target()
  while (sparks.length < goal) {
    const before = sparks.length
    spawn(clock)
    for (let index = before; index < sparks.length; index++) {
      const one = sparks[index]!
      one.born = clock - one.attack - random() * one.hold
    }
  }
}

// 0 to 1 over a spark's life; -1 once it is over.
function level(one: Spark) {
  const age = clock - one.born
  if (age < 0) return 0
  if (age < one.attack) return smooth(age / one.attack)
  if (age < one.attack + one.hold) return 1
  const leaving = (age - one.attack - one.hold) / one.release
  return leaving < 1 ? 1 - smooth(leaving) : -1
}

function front(pulse: Pulse, now: number) {
  return pulse.reach * (1 - (1 - clamp((now - pulse.born) / pulse.ms)) ** PULSE_SLOWING)
}

// The lines stay clear: a whole cell fills the space between them, and a small square one quarter of it.
function fillCell(hx: number, hy: number, small: boolean) {
  const { cell, x0 } = props.metrics
  const half = Math.ceil((cell - 1) / 2)
  const col = Math.floor(hx / 2)
  const row = Math.floor(hy / 2)
  const x = x0 + col * cell + 1
  const y = row * cell + 1
  if (!small) return context!.fillRect(x, y, cell - 1, cell - 1)
  const right = hx - col * 2 === 1
  const low = hy - row * 2 === 1
  context!.fillRect(x + (right ? half : 0), y + (low ? half : 0), right ? cell - 1 - half : half, low ? cell - 1 - half : half)
}

function draw(now: number) {
  if (!context) return
  const { width, height, cell, x0 } = props.metrics
  context.clearRect(0, 0, width, height)

  const ring = pulses.findLast((pulse) => pulse.recolor)
  const radius = ring ? front(ring, now) : 0
  for (const one of sparks) {
    const alpha = level(one) * one.peak
    if (alpha <= 0.003) continue
    const x = x0 + (one.hx + (one.small ? 0.5 : 1)) * (cell / 2)
    const y = (one.hy + (one.small ? 0.5 : 1)) * (cell / 2)
    const colours = ring && Math.hypot(x - ring.x, y - ring.y) > radius ? ring.before : current
    context.fillStyle = colours[one.tone]!
    context.globalAlpha = alpha
    fillCell(one.hx, one.hy, one.small)
  }

  if (!pulses.length) return
  const { cols, rows } = size()
  for (const pulse of pulses) {
    const elapsed = now - pulse.born
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const far = Math.hypot(x0 + (col + 0.5) * cell - pulse.x, (row + 0.5) * cell - pulse.y) / pulse.reach
        if (far > 1) continue
        const hit = (1 - (1 - far) ** (1 / PULSE_SLOWING)) * pulse.ms
        const age = elapsed - hit
        if (age < 0) continue
        const alpha =
          pulse.strength * (1 - 0.5 * far) * (0.4 + 0.6 * grain(col, row, 0)) * Math.min(age / 40, 1) * Math.exp(-age / PULSE_FADE_MS)
        if (alpha < 0.004) continue
        context.fillStyle = current[Math.floor(grain(col, row, 3) * TONES)]!
        context.globalAlpha = alpha
        fillCell(col * 2, row * 2, false)
        const dice = grain(col, row, 1)
        if (dice < 0.88) continue
        context.globalAlpha = Math.min(0.6, alpha * 2.2)
        fillCell(col * 2 + (dice > 0.94 ? 1 : 0), row * 2 + (grain(col, row, 2) > 0.5 ? 1 : 0), true)
      }
    }
  }
}

function step(now: number) {
  sparks = sparks.filter((one) => level(one) >= 0)
  pulses = pulses.filter((pulse) => now - pulse.born < pulse.ms + PULSE_FADE_MS * 5)
  const goal = target()
  // Arrivals come as often as it takes to keep `goal` cells lit, each living about eight seconds of its own time.
  while (sparks.length < goal && clock >= nextSpawn) {
    spawn(clock)
    nextSpawn = Math.max(nextSpawn, clock - 400) + (9000 / goal) * (0.5 + random())
  }
}

function frame(now: number) {
  frameId = requestAnimationFrame(frame)
  clock += Math.min(now - lastFrame, 100) * props.speed
  lastFrame = now
  // The soft cells change slowly, so half the frames are enough for them. A pulse takes every frame.
  if (!pulses.length && now - lastDraw < 30) return
  lastDraw = now
  step(now)
  draw(now)
}

function stop() {
  if (!frameId) return
  cancelAnimationFrame(frameId)
  frameId = 0
}

function start() {
  if (frameId) return
  pulses = []
  lastFrame = performance.now()
  frameId = requestAnimationFrame(frame)
}

// The still pattern: every cell at its full strength.
function drawStill() {
  fill()
  for (const one of sparks) one.born = clock - one.attack
  draw(performance.now())
}

function sync() {
  if (!context) return
  if (props.still) {
    stop()
    drawStill()
  } else if (props.running) start()
  else stop()
}

function resize() {
  const element = canvas.value
  if (!element) return
  const { width, height, cell } = props.metrics
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  context = element.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  // A hero that grew taller, or lost a scrollbar's width, keeps its cells and its pulse. A new cell size starts over.
  if (laidCell !== cell) {
    laidCell = cell
    pulses = []
    fill()
  }
  if (props.still) drawStill()
  else draw(performance.now())
}

// A ring of cells out from a point, in the hero's own coordinates. Call it before the colours change: the cells
// the ring hasn't reached keep the colours they have now.
function pulse(x: number, y: number) {
  if (props.still || !frameId) return
  const { width, height } = props.metrics
  const reach = Math.max(Math.hypot(x, y), Math.hypot(width - x, y), Math.hypot(x, height - y), Math.hypot(width - x, height - y))
  pulses = [
    ...pulses.slice(-3),
    { x, y, born: performance.now(), reach, ms: PULSE_MS, strength: 0.34, recolor: true, before: current },
  ]
}

// A small ring around a point, `cells` cells wide, in the colours the grid already has.
function ripple(x: number, y: number, cells = 4) {
  if (props.still || !frameId) return
  pulses = [
    ...pulses.slice(-3),
    {
      x,
      y,
      born: performance.now(),
      reach: cells * props.metrics.cell,
      ms: 260 + cells * 40,
      strength: 0.3,
      recolor: false,
      before: current,
    },
  ]
}

defineExpose({ pulse, ripple })

onMounted(() => {
  current = palette(props.from, props.to)
  resize()
  sync()
})
onBeforeUnmount(stop)

watch(() => props.metrics, resize)
watch(() => [props.running, props.still], sync)
watch(
  () => [props.from, props.to],
  () => {
    current = palette(props.from, props.to)
    if (props.still) drawStill()
  },
)
watch(
  () => props.amount,
  () => {
    if (props.still) drawStill()
  },
)
</script>

<template>
  <canvas ref="canvas" class="gf-canvas" aria-hidden="true" />
</template>

<style scoped>
.gf-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
</style>
