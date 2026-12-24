<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import blueprint from './art/intro/blueprint.webp'
import botanical from './art/intro/botanical.webp'
import bricks from './art/intro/bricks.webp'
import clay from './art/intro/clay.webp'
import fur from './art/intro/fur.webp'
import glass from './art/intro/glass.webp'
import glossy from './art/intro/glossy-inflated.webp'
import gold from './art/intro/gold-balloon.webp'
import gummy from './art/intro/gummy.webp'
import knit from './art/intro/knit.webp'
import lowPoly from './art/intro/low-poly.webp'
import origami from './art/intro/origami.webp'
import patchwork from './art/intro/patchwork.webp'
import rope from './art/intro/rope.webp'
import gradient from './art/intro/soft-gradient.webp'
import sprinkles from './art/intro/sprinkles.webp'
import voxel from './art/intro/voxel.webp'
import swatches from './art/intro/swatches.webp'
import type { GridMetrics } from './r3-grid'
import { gradientSteps } from './r4-colors'

// The opening before the grid hero (v10). The logo stays in the middle and only its material changes, each change
// quicker than the last, ending on Clay. Then it flies to its place in the top bar while a ring of the hero's own
// cells runs out from it: ahead of the ring the page is still white, on it the cells hold squares cut from the
// materials, and behind it the hero is there. A click, a key or a scroll goes straight to the flight.
const props = defineProps<{
  metrics: Pick<GridMetrics, 'cell' | 'x0'>
  // The hero, whose grid the ring follows.
  area: HTMLElement | undefined
  // Where the logo lands, on screen.
  landing: () => { x: number; y: number; width: number; height: number } | null
  // The two ends of the hero's gradient, for the cells without a material.
  from: string
  to: string
  // How many materials show between the first Clay and the last.
  materials: number
  // 1 is the pace it was drawn at; 2 is twice as fast.
  pace: number
  // How long the last Clay holds, in ms.
  hold: number
  // The logo's width in the middle, in px. A phone takes less.
  logoWidth: number
  // How long the ring takes to reach the farthest corner, in ms.
  opening: number
  // The share of cells that hold a material near the logo; it falls towards the edges.
  scatter: number
  // Space at the screen's left the opening leaves alone, in px: the Site builder's list.
  inset?: number
}>()

const emit = defineEmits<{
  // The ring starts: the hero can begin.
  open: []
  // The logo is in the top bar.
  land: []
  // Nothing of the opening is left on screen.
  done: []
}>()

// The slow half shows materials far apart from each other. The quick half goes from the lightest to Clay's own
// brightness in small steps, so its fast changes never flash between light and dark.
const reel = [
  origami,
  botanical,
  blueprint,
  gold,
  knit,
  patchwork,
  gradient,
  fur,
  sprinkles,
  glass,
  glossy,
  bricks,
  rope,
  gummy,
  lowPoly,
  voxel,
]
const count = Math.max(2, Math.min(reel.length, Math.round(props.materials)))
const run = ref([
  clay,
  ...Array.from({ length: count }, (_, at) => reel[Math.round((at * (reel.length - 1)) / (count - 1))]!),
])

const FIRST_HOLD = 480
const SLOWEST = 240
const FASTEST = 64
const PRESS_MS = 180
const FLIGHT_MS = 900
// The clay logo fades over the bar's own in this long.
const HANDOVER_MS = 160
// Squares over the headline are gone by the time it comes in.
const HEADLINE_MS = 380
// The pictures get this long to arrive. Then the run plays with the ones that did, if there are enough of them.
const LOAD_LIMIT = 3000
const ENOUGH = 4
// The ring slows down a little on its way out.
const SLOWING = 1.35
const TILE = 112
const TONES = 8
// The middle of the drawn logo inside its picture, and the share of the picture's width it takes.
const LOGO_X = 0.4975
const LOGO_Y = 0.5065
const LOGO_SHARE = 1118 / 1200

const canvas = ref<HTMLCanvasElement>()
const body = ref<HTMLElement>()
const at = ref(0)
const ready = ref(false)
const opened = ref(false)

let timer = 0
let frameId = 0
let gone = false
let sheet: HTMLImageElement | undefined
let clayPicture: HTMLImageElement | undefined
let shownAt = 0

function wait(ms: number, then: () => void) {
  clearTimeout(timer)
  timer = window.setTimeout(then, ms)
}

function load(src: string) {
  const image = new Image()
  image.src = src
  return image.decode().then(
    () => image,
    () => undefined,
  )
}

function holdFor(step: number) {
  // The first Clay is already on screen while the rest arrives, so that time counts.
  if (step === 0) return Math.max(0, FIRST_HOLD - (performance.now() - shownAt))
  return (SLOWEST * (FASTEST / SLOWEST) ** ((step - 1) / (run.value.length - 2))) / props.pace
}

function play(step: number) {
  at.value = step
  if (step < run.value.length - 1) return wait(holdFor(step), () => play(step + 1))
  wait(holdFor(step), () => {
    at.value = 0
    wait(props.hold, press)
  })
}

// The logo draws in a little before it goes, so the ring has something to leave from.
function press() {
  body.value?.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.94)' }], {
    duration: PRESS_MS,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    fill: 'forwards',
  })
  wait(PRESS_MS, open)
}

function open() {
  if (opened.value || gone) return
  clearTimeout(timer)
  at.value = 0
  opened.value = true
  spread()
  emit('open')
}

// The same cell always gets the same number, so nothing flickers from frame to frame.
function grain(col: number, row: number, salt: number) {
  let h = Math.imul(col + 101, 374761393) ^ Math.imul(row + 211, 668265263) ^ Math.imul(salt + 1, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

interface Cell {
  x: number
  y: number
  // When the ring reaches it, in ms from the start.
  hit: number
  // Its square in the sheet of materials, or -1.
  tile: number
  // How long the material stays before it leaves.
  stay: number
  tone: number
  strength: number
}

// Quartic and cubic, in and out.
const quart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (2 - 2 * t) ** 4 / 2)
const cubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

// The flight, drawn on the canvas: a picture this big, shrunk to a top bar's logo by a CSS transform, comes out
// jagged. Across and down run on their own curves, so the logo takes a bend instead of a straight line.
function flight(context: CanvasRenderingContext2D) {
  const box = body.value?.getBoundingClientRect()
  const to = props.landing()
  if (!box || !to || !clayPicture) return null
  const fromX = box.left + box.width * LOGO_X
  const fromY = box.top + box.height * LOGO_Y
  const toX = to.x + to.width / 2
  const toY = to.y + to.height / 2
  const toWidth = to.width / LOGO_SHARE
  return (elapsed: number) => {
    const t = Math.min(1, elapsed / FLIGHT_MS)
    const width = box.width + (toWidth - box.width) * quart(t)
    const height = (width * box.height) / box.width
    context.globalAlpha = 1 - Math.max(0, Math.min(1, (elapsed - FLIGHT_MS) / HANDOVER_MS))
    context.drawImage(
      clayPicture!,
      fromX + (toX - fromX) * quart(t) - width * LOGO_X,
      fromY + (toY - fromY) * cubic(t) - height * LOGO_Y,
      width,
      height,
    )
  }
}

function spread() {
  const element = canvas.value
  const context = element?.getContext('2d')
  const hero = props.area?.getBoundingClientRect()
  if (!element || !context || !hero) {
    emit('land')
    return emit('done')
  }

  const width = element.clientWidth
  const height = element.clientHeight
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.imageSmoothingQuality = 'high'

  const { cell, x0 } = props.metrics
  const left = hero.left + x0
  const firstCol = Math.floor(-left / cell)
  const firstRow = Math.floor(-hero.top / cell)
  const inset = props.inset ?? 0
  const middleX = (inset + width) / 2
  const middleY = height / 2
  const reach = Math.hypot(width - middleX, middleY)
  const tiles = sheet ? Math.floor(sheet.naturalWidth / TILE) : 0
  const tones = gradientSteps(element, props.from, props.to, TONES)
  const paper = getComputedStyle(element).color

  const boxes = (selector: string) =>
    Array.from(props.area!.querySelectorAll(selector), (part) => part.getBoundingClientRect())
  const menu = boxes('[role="tab"]')
  const headline = boxes('h1')
  const under = (list: DOMRect[], x: number, y: number) =>
    list.some((box) => x < box.right && x + cell > box.left && y < box.bottom && y + cell > box.top)

  const cells: Cell[] = []
  // Rows go on below the screen, for someone who scrolls while the ring runs.
  for (let row = firstRow; hero.top + row * cell < height * 1.6; row++) {
    for (let col = firstCol; left + col * cell < width; col++) {
      const x = left + col * cell
      const y = hero.top + row * cell
      const far = Math.min(1, Math.hypot(x + cell / 2 - middleX, y + cell / 2 - middleY) / reach)
      // The top bar stays clean, so the logo lands on nothing but its own place.
      const bar = row < 0
      const picked =
        !bar && tiles > 0 && !under(menu, x, y) && grain(col, row, 1) < props.scatter * (1 - 0.5 * far)
      const hit = props.opening * (1 - (1 - far) ** (1 / SLOWING)) * 0.92 + grain(col, row, 2) * 70
      const stay = (90 + grain(col, row, 4) * 330) * (0.35 + 0.65 * far)
      cells.push({
        x,
        y,
        hit,
        tile: picked ? Math.floor(grain(col, row, 3) * tiles) : -1,
        stay: under(headline, x, y) ? Math.max(0, Math.min(stay, HEADLINE_MS - hit)) : stay,
        tone: Math.floor(grain(col, row, 5) * TONES),
        strength: bar ? 0 : 0.25 + 0.45 * grain(col, row, 6),
      })
    }
  }

  const LEAVE = 260
  const drawLogo = flight(context)
  const start = performance.now()
  let landed = false

  function draw(now: number) {
    const elapsed = now - start
    let busy = false
    context!.clearRect(0, 0, width, height)
    // The cells stay on the hero's grid if the page scrolls.
    const moved = (props.area?.getBoundingClientRect().top ?? hero!.top) - hero!.top
    context!.save()
    context!.translate(0, moved)
    for (const one of cells) {
      const age = elapsed - one.hit
      if (age < 0) {
        busy = true
        context!.globalAlpha = 1
        context!.fillStyle = paper
        context!.fillRect(one.x, one.y, cell, cell)
        continue
      }
      if (one.tile >= 0) {
        const leaving = Math.max(0, Math.min(1, (age - one.stay) / LEAVE))
        if (leaving >= 1) continue
        busy = true
        // A square leaves by shrinking to the size of the grid's small squares as it fades.
        const size = (cell - 1) * (1 - 0.5 * leaving * leaving)
        const inset = (cell - 1 - size) / 2
        context!.globalAlpha = 1 - leaving
        context!.drawImage(sheet!, one.tile * TILE, 0, TILE, TILE, one.x + 1 + inset, one.y + 1 + inset, size, size)
        continue
      }
      const alpha = one.strength * Math.exp(-age / 150)
      if (alpha < 0.01) continue
      busy = true
      context!.globalAlpha = alpha
      context!.fillStyle = tones[one.tone]!
      context!.fillRect(one.x + 1, one.y + 1, cell - 1, cell - 1)
    }
    context!.restore()
    drawLogo?.(elapsed)
    if (!landed && elapsed >= FLIGHT_MS) {
      landed = true
      emit('land')
    }
    if (busy || elapsed < FLIGHT_MS + HANDOVER_MS) frameId = requestAnimationFrame(draw)
    else emit('done')
  }
  draw(start)
}

function onKey(event: KeyboardEvent) {
  if (event.metaKey || event.ctrlKey || event.altKey || event.key === 'Shift') return
  open()
}

// The view's floating controls wait outside while the opening plays.
function showControls(shown: boolean) {
  const panel = document.querySelector<HTMLElement>('.dialkit-root')
  if (panel) panel.style.visibility = shown ? '' : 'hidden'
}

onMounted(async () => {
  showControls(false)
  addEventListener('keydown', onKey)
  addEventListener('wheel', open, { passive: true })
  addEventListener('touchmove', open, { passive: true })
  const late = new Promise<void>((resolve) => setTimeout(resolve, LOAD_LIMIT))
  const first = load(clay).then((image) => (clayPicture = image))
  const tiles = load(swatches).then((image) => (sheet = image))
  const arrived = new Set<string>()
  const pictures = run.value.map((art) => load(art).then((image) => image && arrived.add(art)))
  await Promise.race([first, late])
  ready.value = true
  shownAt = performance.now()
  await Promise.race([Promise.all([first, tiles, ...pictures]), late])
  if (gone || opened.value) return
  run.value = run.value.filter((art) => arrived.has(art))
  if (arrived.has(clay) && run.value.length > ENOUGH) play(0)
  else open()
})

onBeforeUnmount(() => {
  gone = true
  showControls(true)
  clearTimeout(timer)
  cancelAnimationFrame(frameId)
  removeEventListener('keydown', onKey)
  removeEventListener('wheel', open)
  removeEventListener('touchmove', open)
})
</script>

<template>
  <div
    class="li-layer"
    :class="{ 'li-opened': opened }"
    :style="inset ? { paddingLeft: `${inset}px`, clipPath: `inset(0 0 0 ${inset}px)` } : undefined"
    aria-hidden="true"
    @click="open"
  >
    <canvas ref="canvas" class="li-canvas" />
    <div
      ref="body"
      class="li-logo"
      :class="{ 'li-ready': ready }"
      :style="{ '--li-width': `${logoWidth}px`, transformOrigin: `${LOGO_X * 100}% ${LOGO_Y * 100}%` }"
    >
      <img
        v-for="(art, index) in run"
        :key="art"
        class="li-art"
        :class="{ 'li-on': index === at }"
        :src="art"
        alt=""
        width="1200"
        height="612"
      />
    </div>
  </div>
</template>

<style scoped>
.li-layer {
  position: fixed;
  z-index: 60;
  display: grid;
  overflow: hidden;
  place-items: center;
  background: var(--ui-bg);
  inset: 0;
}

/* From here the canvas draws the white page, one cell at a time, and the logo. The hero under it can be used. */
.li-opened {
  background: none;
  pointer-events: none;
}

.li-opened .li-art {
  visibility: hidden;
}

/* The colour is the page's own, for the canvas to read. */
.li-canvas {
  position: absolute;
  width: 100%;
  height: 100%;
  color: var(--ui-bg);
  inset: 0;
}

.li-logo {
  display: grid;
  width: min(var(--li-width), 80vw);
  opacity: 0;
  transition: opacity 0.25s ease-out;
}

.li-ready {
  opacity: 1;
}

/* Every material sits in the same place; only the visible one changes. */
.li-art {
  grid-area: 1 / 1;
  width: 100%;
  height: auto;
  user-select: none;
  visibility: hidden;
}

.li-on {
  visibility: visible;
}
</style>
