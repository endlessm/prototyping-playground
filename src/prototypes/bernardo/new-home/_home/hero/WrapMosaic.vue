<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ChoiceId } from './content'

// The hero's background: DomainMosaic's squares, diamonds and dots, wrapped around the words. Each shape shrinks as it
// nears the menu, the headline, the line or the buttons, and none is drawn behind them, so the clear room is only as
// big as the text. A new choice reshapes that room. A page can set the grey with `--mosaic-grey` and the
// strength of the whole field with `--mosaic-opacity`.
const props = defineProps<{
  choice: ChoiceId
  width: number
  height: number
  // Where the words end: the field fades out a little below this line.
  low: number
  running: boolean
  still: boolean
}>()

// The app's domain colours: Game Design, Art, Go to Market, Engineering, Management & Production.
const DOMAINS = ['cyan', 'purple', 'green', 'orange', 'rose']
const COLOURED = 0.05
const TEXT = '[role="tab"], .title > span, .words p, .words a, .words button'
const FRAME_MS = 1000 / 30

type Cell = { x: number; y: number; room: number; target: number; shape: 'square' | 'diamond' | 'dot' }
type Box = { left: number; top: number; right: number; bottom: number }

const canvas = ref<HTMLCanvasElement>()
const tall = () => Math.min(props.height, props.low + 110)

let context: CanvasRenderingContext2D | null = null
let groups: { colour: string; cells: Cell[] }[] = []
let size = 20
let frame = 0
let last = 0
let time = 0
let timers: ReturnType<typeof setTimeout>[] = []
// The words can move without the hero changing size, as when a sidebar opens beside them.
const moved = new ResizeObserver(() => makeRoom(!props.running, true))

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

// The boxes of the words themselves, not of the blocks that hold them.
function textBoxes(): Box[] {
  const from = canvas.value!.getBoundingClientRect()
  const range = document.createRange()
  return [...canvas.value!.closest('.hero')!.querySelectorAll(TEXT)].map((element) => {
    if (!element.matches('a, button')) range.selectNodeContents(element)
    const box = element.matches('a, button') ? element.getBoundingClientRect() : range.getBoundingClientRect()
    return {
      left: box.left - from.left,
      top: box.top - from.top,
      right: box.right - from.left,
      bottom: box.bottom - from.top,
    }
  })
}

// `now` skips the easing; `ahead` skips it only where shapes must get out of the way.
function makeRoom(now = false, ahead = false) {
  if (!canvas.value) return
  const boxes = textBoxes()
  const phone = props.width < 760
  const clear = phone ? 8 : 14
  const grow = phone ? 50 : 100
  for (const { cells } of groups) {
    for (const cell of cells) {
      const away = Math.min(
        ...boxes.map((box) =>
          Math.hypot(
            Math.max(box.left - cell.x, 0, cell.x - box.right),
            Math.max(box.top - cell.y, 0, cell.y - box.bottom),
          ),
        ),
      )
      cell.target = smooth(clear, clear + grow, away)
      if (now || (ahead && cell.target < cell.room)) cell.room = cell.target
    }
  }
  if (now) draw()
}

function layOut() {
  if (!canvas.value || !context) return
  const width = props.width
  const height = tall()
  const ratio = Math.min(devicePixelRatio || 1, 2)
  canvas.value.width = Math.round(width * ratio)
  canvas.value.height = Math.round(height * ratio)
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  size = width < 760 ? 14 : 20

  const style = getComputedStyle(canvas.value)
  const grey = style.getPropertyValue('--mosaic-grey').trim() ? '--mosaic-grey' : '--color-slate-200'
  groups = [grey, ...DOMAINS.map((name) => `--color-${name}-300`)].map((name) => ({
    colour: style.getPropertyValue(name).trim(),
    cells: [],
  }))
  // The columns are counted from the middle, so the field stays centred on the words.
  const columns = Math.ceil(width / 2 / size)
  for (let row = 0; row * size < height; row++) {
    for (let column = -columns; column < columns; column++) {
      const [form, tint] = chance(column + 500, row)
      const group = tint < COLOURED ? 1 + Math.floor((tint / COLOURED) * DOMAINS.length) : 0
      groups[group]!.cells.push({
        x: width / 2 + (column + 0.5) * size,
        y: (row + 0.5) * size,
        room: 0,
        target: 0,
        shape: form > 0.6 ? 'dot' : form > 0.3 ? 'diamond' : 'square',
      })
    }
  }
  makeRoom(true)
}

function draw() {
  if (!context) return
  context.clearRect(0, 0, props.width, props.height)
  for (const { colour, cells } of groups) {
    context.fillStyle = colour
    context.beginPath()
    for (const cell of cells) {
      if (cell.room < 0.02) continue
      const level =
        0.6 * Math.sin(cell.x * 0.011 + cell.y * 0.013 - time * 0.95) +
        0.4 * Math.sin(cell.x * 0.007 - cell.y * 0.018 + time * 0.6)
      const side = size * cell.room * (0.26 + 0.6 * smooth(-0.8, 0.8, level))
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
  for (const { cells } of groups) {
    for (const cell of cells) {
      // Room is made faster than it is given back, so no shape is left under the words coming in.
      const pace = cell.target < cell.room ? 70 : 260
      cell.room += (cell.target - cell.room) * Math.min(1, step / pace)
    }
  }
  draw()
}

function start() {
  cancelAnimationFrame(frame)
  last = 0
  if (context && props.running) frame = requestAnimationFrame(tick)
}

// The new words are in the page once the old ones have left (0.12s), and settle after their entrance.
function follow() {
  timers.forEach(clearTimeout)
  timers = [150, 250, 700].map((wait) => setTimeout(() => makeRoom(!props.running), wait))
}

watch(() => [props.width, props.height, props.low], layOut, { flush: 'post' })
watch(() => props.running, start)
watch(() => props.choice, follow)
onMounted(() => {
  context = canvas.value!.getContext('2d')
  layOut()
  start()
  moved.observe(canvas.value!.closest('.hero')!.querySelector('.words')!)
  document.fonts.ready.then(() => makeRoom(true))
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  timers.forEach(clearTimeout)
  moved.disconnect()
})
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
  mask-image: linear-gradient(to bottom, #000 65%, transparent);
  animation: arrive 1.6s ease-out both;
}

.mosaic canvas {
  opacity: var(--mosaic-opacity, 1);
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
