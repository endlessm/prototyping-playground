<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// The hero's quiet background: DomainMosaic's squares, diamonds and dots, kept to the two sides. They shrink to nothing
// before they reach the menu and the words, and breathe in one long, slow wave. A page can set the grey with
// `--mosaic-grey`.
const props = defineProps<{
  width: number
  height: number
  // Where the words end: the field fades out a little below this line.
  low: number
  running: boolean
  still: boolean
}>()

// The app's domain colours: Game Design, Art, Go to Market, Engineering, Management & Production.
const DOMAINS = ['cyan', 'purple', 'green', 'orange', 'rose']
const COLOURED = 0.03
const CELL = 20
// Half the room kept clear at the middle: beside the menu, then beside the longest headline.
const MENU = 270
const WORDS = 400
// How far the shapes take to grow to full size, from the clear room outwards.
const GROW = 320
const FRAME_MS = 1000 / 30

type Cell = { x: number; y: number; room: number; shape: 'square' | 'diamond' | 'dot' }

const canvas = ref<HTMLCanvasElement>()
const tall = () => Math.min(props.height, props.low + 60)

let context: CanvasRenderingContext2D | null = null
let groups: { colour: string; cells: Cell[] }[] = []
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

  const style = getComputedStyle(canvas.value)
  const grey = style.getPropertyValue('--mosaic-grey').trim() ? '--mosaic-grey' : '--color-slate-100'
  groups = [grey, ...DOMAINS.map((name) => `--color-${name}-200`)].map((name) => ({
    colour: style.getPropertyValue(name).trim(),
    cells: [],
  }))
  // The columns are counted from the middle, so the two sides mirror each other's edges.
  const columns = Math.ceil(width / 2 / CELL)
  for (let row = 0; row * CELL < height; row++) {
    const y = (row + 0.5) * CELL
    const clear = MENU + (WORDS - MENU) * smooth(40, 180, y)
    for (let column = -columns; column < columns; column++) {
      const away = (column + 0.5) * CELL
      const room = smooth(clear, clear + GROW, Math.abs(away))
      if (room < 0.02) continue
      const [form, tint] = chance(column + 500, row)
      const group = tint < COLOURED ? 1 + Math.floor((tint / COLOURED) * DOMAINS.length) : 0
      groups[group]!.cells.push({
        x: width / 2 + away,
        y,
        room,
        shape: form > 0.6 ? 'dot' : form > 0.3 ? 'diamond' : 'square',
      })
    }
  }
  draw()
}

function draw() {
  if (!context) return
  context.clearRect(0, 0, props.width, props.height)
  for (const { colour, cells } of groups) {
    context.fillStyle = colour
    context.beginPath()
    for (const cell of cells) {
      const level =
        0.6 * Math.sin(cell.x * 0.007 + cell.y * 0.009 - time * 0.4) +
        0.4 * Math.sin(cell.x * 0.004 - cell.y * 0.012 + time * 0.25)
      const side = CELL * cell.room * (0.18 + 0.6 * smooth(-0.9, 0.9, level))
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
  time += Math.min(100, passed) / 1000
  draw()
}

function start() {
  cancelAnimationFrame(frame)
  last = 0
  if (context && props.running) frame = requestAnimationFrame(tick)
}

watch(() => [props.width, props.height, props.low], layOut, { flush: 'post' })
watch(() => props.running, start)
onMounted(() => {
  context = canvas.value!.getContext('2d')
  layOut()
  start()
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <div class="mosaic" :class="{ still }" :style="{ height: `${tall()}px` }" aria-hidden="true">
    <canvas ref="canvas" class="size-full" />
  </div>
</template>

<style scoped>
.mosaic {
  position: absolute;
  z-index: -1;
  inset: 0 0 auto;
  pointer-events: none;
  mask-image: linear-gradient(to bottom, #000 30%, transparent);
  animation: arrive 1.6s ease-out both;
}

.still {
  animation: none;
}

@keyframes arrive {
  from {
    opacity: 0;
  }
}
</style>
