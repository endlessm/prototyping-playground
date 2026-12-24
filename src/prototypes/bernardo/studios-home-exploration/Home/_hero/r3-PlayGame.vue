<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { GridMetrics } from './r3-grid'

// Play's game (v08), over the whole hero: a square bounces around the grid and off everything solid on it (the
// words, the actions, the menu, the cards), which it nudges and never harms. The grid cell under the cursor is a
// bumper to steer it with. Small lit squares wait on the grid; catching ten ends a round and starts a faster one.
// With no cursor it plays by itself.
const props = defineProps<{
  metrics: GridMetrics
  running: boolean
  // The grid's own ring around a point, when a square is caught.
  ripple: (x: number, y: number, cells?: number) => void
}>()

const canvas = ref<HTMLCanvasElement>()
const caught = ref(0)
const round = ref(1)
const bumped = ref(false)

const ROUND = 10
const BALL = 16
const SPEED = 290
const GEMS = 8

interface Box {
  x: number
  y: number
  w: number
  h: number
  part?: HTMLElement
  nudged?: number
}

interface Gem {
  box: Box
  born: number
}

interface Bit {
  x: number
  y: number
  vx: number
  vy: number
  born: number
}

let context: CanvasRenderingContext2D | null = null
let area: HTMLElement | null = null
let solids: Box[] = []
let gems: Gem[] = []
let bits: Bit[] = []
let trail: { x: number; y: number }[] = []
let bumper: Box | null = null
// The bumper appeared on top of the square: it lets the square out before it starts to count.
let bumperWaits = false
let bumperHit = 0
let paints = { from: '#000', to: '#000' }
const ball = { x: 0, y: 0, vx: 0, vy: 0, boost: 0 }
let frameId = 0
let last = 0
let measured = 0

const overlap = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y

function speed() {
  return SPEED * (1 + 0.12 * (round.value - 1)) * (1 + ball.boost)
}

// Everything the square bounces off, in the hero's own coordinates.
function measure() {
  if (!area) return
  const from = area.getBoundingClientRect()
  solids = [...area.querySelectorAll<HTMLElement>('[data-solid], [role="tablist"]')].map((part) => {
    const box = part.getBoundingClientRect()
    return { x: box.left - from.left, y: box.top - from.top, w: box.width, h: box.height, part }
  })
  const style = getComputedStyle(canvas.value!)
  paints = { from: style.getPropertyValue('--g7-from').trim(), to: style.getPropertyValue('--g7-to').trim() }
}

function cellBox(col: number, row: number): Box {
  const { cell, x0 } = props.metrics
  return { x: x0 + col * cell, y: row * cell, w: cell, h: cell }
}

// A small square in a free quarter of a cell, away from the hero's faded edges.
function gem(now: number): Gem | null {
  const { width, height, cell, x0 } = props.metrics
  const half = cell / 2
  for (let attempt = 0; attempt < 30; attempt++) {
    const x = x0 + Math.floor(Math.random() * ((width - x0) / half)) * half
    const y = Math.floor(Math.random() * (height / half)) * half
    const box = { x: x + 1, y: y + 1, w: half - 1, h: half - 1 }
    if (x < cell || x > width - cell * 1.5 || y < half || y > height - cell * 2.5) continue
    const room = { x: x - 10, y: y - 10, w: half + 20, h: half + 20 }
    if (solids.some((solid) => overlap(room, solid)) || gems.some((other) => overlap(room, other.box))) continue
    return { box, born: now }
  }
  return null
}

function serve() {
  const { cell, x0 } = props.metrics
  ball.x = x0 + cell * 3.5
  ball.y = cell * 4.5
  const angle = -Math.PI / 4 + (Math.random() - 0.5) * 0.4
  ball.vx = Math.cos(angle)
  ball.vy = Math.sin(angle)
  trail = []
}

// The square's new heading after a bounce: a little off true, and never close to straight along a line, so it
// can't settle into one loop.
function steer() {
  const turn = (Math.random() - 0.5) * 0.14
  const x = ball.vx * Math.cos(turn) - ball.vy * Math.sin(turn)
  const y = ball.vx * Math.sin(turn) + ball.vy * Math.cos(turn)
  const least = 0.3
  ball.vx = Math.sign(x || 1) * Math.max(Math.abs(x), least)
  ball.vy = Math.sign(y || 1) * Math.max(Math.abs(y), least)
  const length = Math.hypot(ball.vx, ball.vy)
  ball.vx /= length
  ball.vy /= length
}

// What the square hits gives a little and comes back.
function nudge(solid: Box, dx: number, dy: number, now: number) {
  if (!solid.part || now - (solid.nudged ?? 0) < 240) return
  solid.nudged = now
  solid.part.animate([{ translate: `${dx * 4}px ${dy * 4}px` }, { translate: '0 0' }], {
    duration: 320,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
  })
}

function step(dt: number, now: number) {
  const { width, height } = props.metrics
  const me: Box = { x: ball.x, y: ball.y, w: BALL, h: BALL }
  const walls = bumper && !bumperWaits ? [...solids, bumper] : solids
  if (bumper && bumperWaits && !overlap(me, bumper)) bumperWaits = false
  const pace = speed()
  let bounced = false

  me.x += ball.vx * pace * dt
  for (const solid of walls) {
    if (!overlap(me, solid)) continue
    me.x = ball.vx > 0 ? solid.x - BALL : solid.x + solid.w
    nudge(solid, Math.sign(ball.vx), 0, now)
    if (solid === bumper) bump(now)
    ball.vx = -ball.vx
    bounced = true
    break
  }
  me.y += ball.vy * pace * dt
  for (const solid of walls) {
    if (!overlap(me, solid)) continue
    me.y = ball.vy > 0 ? solid.y - BALL : solid.y + solid.h
    nudge(solid, 0, Math.sign(ball.vy), now)
    if (solid === bumper) bump(now)
    ball.vy = -ball.vy
    bounced = true
    break
  }
  if (me.x < 0 || me.x > width - BALL) {
    me.x = Math.max(0, Math.min(width - BALL, me.x))
    ball.vx = -ball.vx
    bounced = true
  }
  // The floor is above the hero's faded last row, so the square never fades out of sight.
  const floor = height - props.metrics.cell * 0.75 - BALL
  if (me.y < 0 || me.y > floor) {
    me.y = Math.max(0, Math.min(floor, me.y))
    ball.vy = -ball.vy
    bounced = true
  }
  if (bounced) steer()
  ball.x = me.x
  ball.y = me.y
  ball.boost = Math.max(0, ball.boost - dt * 0.5)

  trail.push({ x: ball.x, y: ball.y })
  if (trail.length > 7) trail.shift()

  for (const one of gems) {
    if (!overlap(me, one.box)) continue
    gems = gems.filter((other) => other !== one)
    const x = one.box.x + one.box.w / 2
    const y = one.box.y + one.box.h / 2
    for (let index = 0; index < 8; index++) {
      const angle = (index / 8) * Math.PI * 2 + Math.random() * 0.5
      bits.push({ x, y, vx: Math.cos(angle) * 120, vy: Math.sin(angle) * 120, born: now })
    }
    caught.value += 1
    if (caught.value >= ROUND) {
      caught.value = 0
      round.value += 1
      props.ripple(x, y, 14)
    } else props.ripple(x, y, 3)
    break
  }
  bits = bits.filter((bit) => now - bit.born < 500)
  if (gems.length < GEMS && Math.random() < dt * 2) {
    const next = gem(now)
    if (next) gems.push(next)
  }
}

function bump(now: number) {
  bumperHit = now
  ball.boost = 0.5
  bumped.value = true
}

function draw(now: number) {
  if (!context) return
  const { width, height } = props.metrics
  context.clearRect(0, 0, width, height)

  if (bumper) {
    const lit = Math.max(0, 1 - (now - bumperHit) / 300)
    context.globalAlpha = 0.16 + lit * 0.3
    context.fillStyle = paints.from
    context.fillRect(bumper.x + 1, bumper.y + 1, bumper.w - 1, bumper.h - 1)
    context.globalAlpha = 0.7
    context.strokeStyle = paints.from
    context.lineWidth = 1.5
    context.strokeRect(bumper.x + 0.75, bumper.y + 0.75, bumper.w - 0.5, bumper.h - 0.5)
  }

  context.fillStyle = paints.to
  for (const one of gems) {
    const age = Math.min((now - one.born) / 300, 1)
    const breath = 0.62 + 0.14 * Math.sin((now - one.born) / 420)
    const inset = ((1 - age) * one.box.w) / 2
    context.globalAlpha = breath * age
    context.fillRect(one.box.x + inset, one.box.y + inset, one.box.w - inset * 2, one.box.h - inset * 2)
  }

  for (const bit of bits) {
    const age = (now - bit.born) / 500
    context.globalAlpha = (1 - age) * 0.8
    const far = 1 - (1 - age) ** 2
    context.fillRect(bit.x + bit.vx * far * 0.5 - 3, bit.y + bit.vy * far * 0.5 - 3, 6, 6)
  }

  context.fillStyle = paints.from
  trail.forEach((spot, index) => {
    const size = BALL * (0.4 + (0.5 * index) / trail.length)
    context!.globalAlpha = (0.28 * (index + 1)) / trail.length
    context!.fillRect(spot.x + (BALL - size) / 2, spot.y + (BALL - size) / 2, size, size)
  })
  context.globalAlpha = 1
  const shade = context.createLinearGradient(ball.x, ball.y, ball.x + BALL, ball.y + BALL)
  shade.addColorStop(0, paints.from)
  shade.addColorStop(1, paints.to)
  context.fillStyle = shade
  context.fillRect(Math.round(ball.x), Math.round(ball.y), BALL, BALL)
}

function frame(now: number) {
  frameId = requestAnimationFrame(frame)
  // The words can change size (a font arriving, a card lifting), so what is solid is read again twice a second.
  if (now - measured > 500) {
    measured = now
    measure()
  }
  const dt = Math.min((now - last) / 1000, 0.032)
  last = now
  step(dt, now)
  draw(now)
}

function start() {
  if (frameId || !context) return
  last = performance.now()
  frameId = requestAnimationFrame(frame)
}

function stop() {
  cancelAnimationFrame(frameId)
  frameId = 0
}

function resize() {
  const element = canvas.value
  if (!element) return
  const { width, height } = props.metrics
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  context = element.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  measure()
  gems = gems.filter((one) => one.box.y < height - props.metrics.cell * 2)
}

// The cell under the cursor is the bumper, unless something solid is there already.
function point(event: PointerEvent) {
  if (!area || event.pointerType === 'touch') return
  const { cell, x0 } = props.metrics
  const from = area.getBoundingClientRect()
  const next = cellBox(Math.floor((event.clientX - from.left - x0) / cell), Math.floor((event.clientY - from.top) / cell))
  if (solids.some((solid) => overlap(next, solid))) return (bumper = null)
  if (bumper && bumper.x === next.x && bumper.y === next.y) return
  bumper = next
  bumperWaits = overlap({ x: ball.x, y: ball.y, w: BALL, h: BALL }, next)
}

function leave() {
  bumper = null
}

onMounted(() => {
  area = canvas.value?.closest<HTMLElement>('section') ?? null
  resize()
  serve()
  area?.addEventListener('pointermove', point, { passive: true })
  area?.addEventListener('pointerleave', leave, { passive: true })
  if (props.running) start()
})
onBeforeUnmount(() => {
  stop()
  area?.removeEventListener('pointermove', point)
  area?.removeEventListener('pointerleave', leave)
})

watch(() => props.metrics, resize)
watch(
  () => props.running,
  (running) => (running ? start() : stop()),
)
</script>

<template>
  <canvas ref="canvas" class="pg-canvas" aria-hidden="true" />
  <p class="pg-score" data-solid :style="{ left: `${metrics.menuX - metrics.cell * 5}px` }">
    <span class="pg-hint">{{ bumped ? `Round ${round}` : 'Bump the square with your cursor' }}</span>
    <span class="pg-pips" role="img" :aria-label="`${caught} of ${ROUND} squares caught`">
      <i v-for="pip in ROUND" :key="pip" :class="{ 'pg-got': pip <= caught }" />
    </span>
  </p>
</template>

<style scoped>
.pg-canvas {
  position: absolute;
  z-index: 1;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* The score sits in the menu's row, in the five cells before the menu. */
.pg-score {
  position: absolute;
  top: var(--g7-cell);
  display: none;
  width: calc(var(--g7-cell) * 5);
  height: var(--g7-cell);
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  margin: 0;
  padding-inline: 12px;
  animation: pg-show 0.4s ease-out 0.6s both;
}

.pg-hint {
  color: var(--ui-text-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 16px;
}

.pg-pips {
  display: flex;
  gap: 4px;
}

.pg-pips i {
  width: 10px;
  height: 10px;
  background: color-mix(in oklab, var(--g7-from) 16%, var(--ui-bg));
  transition:
    background-color 0.2s ease,
    scale 0.2s cubic-bezier(0.23, 1, 0.32, 1);
}

.pg-pips .pg-got {
  background: var(--g7-from);
  scale: 1.15;
}

@keyframes pg-show {
  from {
    opacity: 0;
  }
}

/* Only where there is a cursor to play with, and room beside the menu. */
@media (hover: hover) and (pointer: fine) {
  @container g8 (min-width: 1320px) {
    .pg-score {
      display: flex;
    }
  }
}
</style>
