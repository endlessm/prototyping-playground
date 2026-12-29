<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// The hero's background: a field of small squares, diamonds and dots that swell and shrink in slow waves. The waves
// change figure every few seconds, and the shapes near the pointer grow. Most are a pale grey; a few carry the colours
// of the five skill domains. A page can set the grey with `--mosaic-grey`.
const props = defineProps<{
  width: number
  height: number
  // Where the words end: the field fades out a little below this line.
  low: number
  running: boolean
  still: boolean
}>()

// The app's domain colours (`getDomainColor` in the app's Profile/utils.ts): Game Design, Art, Go to Market,
// Engineering, Management & Production.
const DOMAINS = ['cyan', 'purple', 'green', 'orange', 'rose']
const COLOURED = 0.06
// The width of the longest headline.
const WORDS = 860
const FIGURE_SECONDS = 5
const BLEND_SECONDS = 1
const FRAME_MS = 1000 / 30

type Cell = { x: number; y: number; far: number; angle: number; shape: 'square' | 'diamond' | 'dot' }
type Figure = (cell: Cell, t: number) => number

const canvas = ref<HTMLCanvasElement>()
const tall = () => Math.min(props.height, props.low + 120)

const { sin, cos } = Math
// Each figure gives a cell a height between -1 and 1 at a moment.
const figures: Figure[] = [
  (c, t) => sin((c.far / Math.max(middle.x, middle.y)) * 15 + c.angle - t),
  (c, t) => sin((c.x / middle.x) * 5 + t) * cos((c.y / middle.y) * 2.5 + t / 2),
  (c, t) => sin((c.x + 30 * sin(c.y * 0.02 + t)) * 0.04) * sin((c.y + 50 * t) * 0.04),
  (c, t) => sin(c.far * 0.05 - t * 5),
  (c, t) => sin(c.y * 0.05 + c.x * 0.005 + t * 2),
  (c, t) => sin(c.angle * 3 + t * 3),
  (c, t) => (sin(c.x * 0.02 + t) + sin(c.y * 0.02 + t) + sin((c.x + c.y) * 0.02 + t) + sin(c.far * 0.02 - t)) / 4,
  (c, t) => sin(c.y * 0.05 + t * 4 + 50 * Math.floor(c.x / 40)),
]

const middle = { x: 1, y: 1 }
const pointer = { x: 0, y: 0, pull: 0, target: 0 }
let context: CanvasRenderingContext2D | null = null
let groups: { colour: string; cells: Cell[] }[] = []
let size = 0
let frame = 0
let last = 0
let time = 0

const smooth = (from: number, to: number, value: number) => {
  const part = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return part * part * (3 - 2 * part)
}

// The same field on every load: two steady random numbers for each cell.
function chance(column: number, row: number) {
  let n = Math.imul(column + 1, 374761393) ^ Math.imul(row + 1, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  n = (n ^ (n >>> 16)) >>> 0
  return [(n & 0xffff) / 0x10000, (n >>> 16) / 0x10000] as const
}

function layOut() {
  if (!canvas.value || !context) return
  const width = props.width
  const height = tall()
  const ratio = Math.min(devicePixelRatio || 1, 2)
  canvas.value.width = Math.round(width * ratio)
  canvas.value.height = Math.round(height * ratio)
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  size = Math.min(20, Math.max(13, Math.min(width, height) / 30))
  middle.x = width / 2
  middle.y = height / 2

  const style = getComputedStyle(canvas.value)
  const names = [300, 200].flatMap((shade) => DOMAINS.map((name) => `--color-${name}-${shade}`))
  const grey = style.getPropertyValue('--mosaic-grey').trim() ? '--mosaic-grey' : '--color-stone-100'
  groups = [grey, ...names].map((name) => ({
    colour: style.getPropertyValue(name).trim(),
    cells: [],
  }))
  for (let row = 0; row * size < height; row++) {
    for (let column = 0; column * size < width; column++) {
      const [form, tint] = chance(column, row)
      const x = (column + 0.5) * size
      const y = (row + 0.5) * size
      // Behind the words the colours go paler, so the text stays easy to read.
      const pale = Math.abs(x - middle.x) < WORDS / 2 && y < props.low ? DOMAINS.length : 0
      const group = tint < COLOURED ? 1 + pale + Math.floor((tint / COLOURED) * DOMAINS.length) : 0
      groups[group]!.cells.push({
        x,
        y,
        far: Math.hypot(x - middle.x, y - middle.y),
        angle: Math.atan2(y - middle.y, x - middle.x),
        shape: form > 0.6 ? 'dot' : form > 0.3 ? 'diamond' : 'square',
      })
    }
  }
  draw()
}

function draw() {
  if (!context) return
  const turn = Math.floor(time / FIGURE_SECONDS)
  const now = figures[turn % figures.length]!
  const before = figures[(turn + figures.length - 1) % figures.length]!
  const blend = turn === 0 ? 1 : smooth(0, BLEND_SECONDS, time % FIGURE_SECONDS)
  const t = time * 0.9
  const reach = size * 9

  context.clearRect(0, 0, props.width, props.height)
  for (const { colour, cells } of groups) {
    context.fillStyle = colour
    context.beginPath()
    for (const cell of cells) {
      let level = now(cell, t)
      if (blend < 1) level = before(cell, t) * (1 - blend) + level * blend
      if (pointer.pull > 0.01) {
        const near = 1 - Math.hypot(cell.x - pointer.x, cell.y - pointer.y) / reach
        if (near > 0) level += near * near * 1.6 * pointer.pull
      }
      const side = size * (0.1 + 0.75 * smooth(-0.6, 0.6, level))
      if (cell.shape === 'dot') {
        context.moveTo(cell.x + side * 0.45, cell.y)
        context.arc(cell.x, cell.y, side * 0.45, 0, Math.PI * 2)
      } else if (cell.shape === 'diamond') {
        const arm = side * 0.566
        context.moveTo(cell.x, cell.y - arm)
        context.lineTo(cell.x + arm, cell.y)
        context.lineTo(cell.x, cell.y + arm)
        context.lineTo(cell.x - arm, cell.y)
        context.closePath()
      } else {
        context.rect(cell.x - side / 2, cell.y - side / 2, side, side)
      }
    }
    context.fill()
  }
}

function tick(now: number) {
  frame = requestAnimationFrame(tick)
  const passed = now - (last || now - FRAME_MS)
  if (passed < FRAME_MS - 2) return
  last = now
  const step = Math.min(100, passed)
  time += step / 1000
  pointer.pull += (pointer.target - pointer.pull) * Math.min(1, step / 220)
  draw()
}

function start() {
  cancelAnimationFrame(frame)
  last = 0
  if (context && props.running) frame = requestAnimationFrame(tick)
}

function follow(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !props.running || !canvas.value) return
  const box = canvas.value.getBoundingClientRect()
  pointer.x = event.clientX - box.left
  pointer.y = event.clientY - box.top
  pointer.target = pointer.x > -40 && pointer.y < box.height + 40 ? 1 : 0
}
const letGo = () => (pointer.target = 0)

watch(() => [props.width, props.height, props.low], layOut, { flush: 'post' })
watch(() => props.running, start)
onMounted(() => {
  context = canvas.value!.getContext('2d')
  // Without motion: one frame of a figure that reads well still.
  if (props.still) time = 2.3
  layOut()
  start()
  addEventListener('pointermove', follow, { passive: true })
  document.documentElement.addEventListener('pointerleave', letGo)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  removeEventListener('pointermove', follow)
  document.documentElement.removeEventListener('pointerleave', letGo)
})
</script>

<template>
  <div class="mosaic" :style="{ height: `${tall()}px` }" aria-hidden="true">
    <canvas ref="canvas" class="size-full" />
  </div>
</template>

<style scoped>
.mosaic {
  position: absolute;
  z-index: -1;
  inset: 0 0 auto;
  pointer-events: none;
  mask-image: linear-gradient(to top, transparent, #000 120px);
  animation: arrive 1.6s ease-out both;
}

/* Full at the top, then fading downwards and fastest at the two sides. */
.mosaic canvas {
  mask-image:
    radial-gradient(circle at center top, #000, transparent 55%), linear-gradient(to bottom, #000, rgb(0 0 0 / 0.06) 90%);
}

@keyframes arrive {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mosaic {
    animation: none;
  }
}
</style>
