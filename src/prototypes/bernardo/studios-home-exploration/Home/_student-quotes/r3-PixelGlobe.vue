<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import landUrl from './art/land.png'
import { landTones, markerInk, seaTones, type GlobeCard, type GlobeGeometry, type Place } from './r3-places'

// The learners globe (v07): the Earth in squares a quarter of the grid's cell, on the grid's own lines. Land is whole
// cells inland and quarter cells along the coasts, as the hero lights its cells. The globe turns very slowly by
// itself and by hand; a marker stands on each place, and a line joins a card to its place while the place is in view
// and near the card. `seen` tells the section which places are in view, so a card can show only with its place.
const props = withDefaults(
  defineProps<{
    geometry: GlobeGeometry
    places: Place[]
    cards: GlobeCard[]
    // False while the section is off screen. Nothing moves then.
    running: boolean
    // Reduced motion: one still frame.
    still: boolean
    // Degrees a second.
    speed?: number
    lines?: boolean
    names?: boolean
  }>(),
  { speed: 1, lines: true, names: true },
)
const emit = defineEmits<{ seen: [places: string[]] }>()

const canvas = ref<HTMLCanvasElement>()
const held = ref(false)
const nameEls: (HTMLElement | null)[] = []
// Each name's width, measured when the globe is laid out, and what was last written to it.
let nameWidths: number[] = []
let namePut: string[] = []
let seenPut = ''

// The land, as a map of 720 by 360 squares, half a degree each.
const MAP_W = 720
const MAP_H = 360
// The view is tipped a little towards the north, and opens on the Atlantic, with the Americas and the Gulf in sight.
const TILT = (6 * Math.PI) / 180
const SIN_TILT = Math.sin(TILT)
const COS_TILT = Math.cos(TILT)
const START = -20
// Turning, it opens further east: New York has just come into view and the Gulf has half a minute before it leaves.
const START_TURNING = 4
const LIGHT = [-0.45, 0.55, 0.7].map((value) => value / Math.hypot(0.45, 0.55, 0.7)) as [number, number, number]
// The globe arrives from its middle outwards.
const REVEAL_MS = 520

let context: CanvasRenderingContext2D | null = null
let sea: HTMLCanvasElement | null = null
let land: Uint8Array | null = null
let alive = true

// One entry per quarter cell, grouped by colour: where it is drawn, and which square of the map it shows when the
// globe is at 0 degrees.
let count = 0
let qx = new Int16Array(0)
let qy = new Int16Array(0)
let qw = new Int16Array(0)
let qh = new Int16Array(0)
let qrow = new Int16Array(0)
let qcol = new Float32Array(0)
let qwait = new Float32Array(0)
let level = new Float32Array(0)
let toneEnd: number[] = []
let placeLevel = new Float32Array(0)
let cardLevel = new Float32Array(0)

let lon = START_TURNING
let frameId = 0
let last = 0
let lastDraw = 0
let clock = 0
let revealAt = Number.NaN
let dragX = 0

const clamp = (value: number) => Math.max(0, Math.min(1, value))

// The same cell always gets the same number, so the land's colours don't flicker as it passes.
function grain(col: number, row: number) {
  let h = Math.imul(col + 101, 374761393) ^ Math.imul(row + 211, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

const joined = computed(() => new Set(props.cards.map((card) => card.place)))

function layout() {
  const element = canvas.value
  const { width, height, cell, x0, cx, cy, radius } = props.geometry
  if (!element || !width || !height || radius <= 0) return
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  context = element.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  sea = document.createElement('canvas')
  sea.width = element.width
  sea.height = element.height
  const water = sea.getContext('2d')
  water?.setTransform(ratio, 0, 0, ratio, 0, 0)

  const step = cell / 4
  const xAt = (col: number) => Math.round(x0 + col * step)
  const yAt = (row: number) => Math.round(row * step)
  const byTone: number[][] = landTones.map(() => [])
  for (let row = Math.floor((cy - radius) / step); row < Math.ceil((cy + radius) / step); row++) {
    const y = yAt(row)
    const h = yAt(row + 1) - y
    if (y >= height || y + h <= 0) continue
    for (let col = Math.floor((cx - radius - x0) / step); col < Math.ceil((cx + radius - x0) / step); col++) {
      const x = xAt(col)
      const w = xAt(col + 1) - x
      const u = (x + w / 2 - cx) / radius
      const v = -(y + h / 2 - cy) / radius
      const far = u * u + v * v
      if (far > 1) continue
      const lit = u * LIGHT[0] + v * LIGHT[1] + Math.sqrt(1 - far) * LIGHT[2]
      if (water) {
        water.fillStyle = seaTones[Math.min(seaTones.length - 1, Math.floor(clamp(0.55 - 0.6 * lit) * seaTones.length))]!
        water.fillRect(x + 1, y + 1, w - 1, h - 1)
      }
      const tone = Math.min(
        landTones.length - 1,
        Math.floor(clamp(0.5 - 0.5 * lit + (grain(col, row) - 0.5) * 0.34) * landTones.length),
      )
      const halfW = Math.ceil((w - 1) / 2)
      const halfH = Math.ceil((h - 1) / 2)
      for (let quarter = 0; quarter < 4; quarter++) {
        const right = quarter % 2 === 1
        const low = quarter > 1
        const uu = (x + (right ? 0.75 : 0.25) * w - cx) / radius
        const vv = -(y + (low ? 0.75 : 0.25) * h - cy) / radius
        const rr = uu * uu + vv * vv
        let mapRow = -1
        let mapCol = 0
        if (rr < 1) {
          const zz = Math.sqrt(1 - rr)
          const lat = Math.asin(Math.max(-1, Math.min(1, zz * SIN_TILT + vv * COS_TILT)))
          mapRow = Math.min(MAP_H - 1, Math.floor(((Math.PI / 2 - lat) / Math.PI) * MAP_H))
          mapCol = (Math.atan2(uu, zz * COS_TILT - vv * SIN_TILT) / (2 * Math.PI)) * MAP_W
        }
        byTone[tone]!.push(
          x + 1 + (right ? halfW : 0),
          y + 1 + (low ? halfH : 0),
          right ? w - 1 - halfW : halfW,
          low ? h - 1 - halfH : halfH,
          mapRow,
          mapCol,
          Math.sqrt(far) * REVEAL_MS,
        )
      }
    }
  }
  count = byTone.reduce((sum, list) => sum + list.length / 7, 0)
  qx = new Int16Array(count)
  qy = new Int16Array(count)
  qw = new Int16Array(count)
  qh = new Int16Array(count)
  qrow = new Int16Array(count)
  qcol = new Float32Array(count)
  qwait = new Float32Array(count)
  level = new Float32Array(count)
  toneEnd = []
  let at = 0
  for (const list of byTone) {
    for (let index = 0; index < list.length; index += 7, at++) {
      qx[at] = list[index]!
      qy[at] = list[index + 1]!
      qw[at] = list[index + 2]!
      qh[at] = list[index + 3]!
      qrow[at] = list[index + 4]!
      qcol[at] = list[index + 5]!
      qwait[at] = list[index + 6]!
    }
    toneEnd.push(at)
  }
  if (placeLevel.length !== props.places.length) placeLevel = new Float32Array(props.places.length)
  if (cardLevel.length !== props.cards.length) cardLevel = new Float32Array(props.cards.length)
  nameWidths = nameEls.map((name) => name?.offsetWidth ?? 0)
  namePut = []
}

// `settle` draws everything as it stands, with nothing on its way in or out: the still frame.
function draw(dt: number, settle = false) {
  const ctx = context
  if (!ctx || !land || !sea) return
  const { width, height, cell, x0, cx, cy, radius } = props.geometry
  const since = settle || Number.isNaN(revealAt) ? Number.POSITIVE_INFINITY : clock - revealAt
  ctx.globalAlpha = 1
  ctx.clearRect(0, 0, width, height)
  ctx.globalAlpha = clamp(since / 350)
  ctx.drawImage(sea, 0, 0, width, height)

  const ease = settle ? 1 : 1 - Math.exp(-dt / 110)
  const shift = ((((lon + 180) / 360) * MAP_W) % MAP_W) + MAP_W * 2
  // Four quarters to a cell, one after another. A cell that is all land is drawn as one square.
  let index = 0
  let alpha = -1
  for (let tone = 0; tone < toneEnd.length; tone++) {
    ctx.fillStyle = landTones[tone]!
    for (const end = toneEnd[tone]!; index < end; index += 4) {
      let whole = true
      for (let quarter = index; quarter < index + 4; quarter++) {
        const row = qrow[quarter]!
        const target =
          row >= 0 && since >= qwait[quarter]! ? land[row * MAP_W + (Math.floor(qcol[quarter]! + shift) % MAP_W)]! : 0
        const now = (level[quarter] = level[quarter]! + (target - level[quarter]!) * ease)
        if (now <= 0.98) whole = false
      }
      if (whole) {
        if (alpha !== 1) ctx.globalAlpha = alpha = 1
        ctx.fillRect(qx[index]!, qy[index]!, qw[index]! + qw[index + 1]!, qh[index]! + qh[index + 2]!)
        continue
      }
      for (let quarter = index; quarter < index + 4; quarter++) {
        const now = level[quarter]!
        if (now < 0.02) continue
        const next = now > 0.98 ? 1 : now
        if (alpha !== next) ctx.globalAlpha = alpha = next
        ctx.fillRect(qx[quarter]!, qy[quarter]!, qw[quarter]!, qh[quarter]!)
      }
    }
  }

  // Where each place stands now, snapped to its cell.
  const step = cell / 4
  const slow = settle ? 1 : 1 - Math.exp(-dt / 160)
  const spots = props.places.map((place, at) => {
    const lat = (place.lat * Math.PI) / 180
    const turn = ((place.lon - lon) * Math.PI) / 180
    const x = Math.cos(lat) * Math.sin(turn)
    const y = COS_TILT * Math.sin(lat) - SIN_TILT * Math.cos(lat) * Math.cos(turn)
    const z = SIN_TILT * Math.sin(lat) + COS_TILT * Math.cos(lat) * Math.cos(turn)
    const col = Math.floor((cx + x * radius - x0) / step)
    const row = Math.floor((cy - y * radius) / step)
    const left = Math.round(x0 + col * step)
    const top = Math.round(row * step)
    const w = Math.round(x0 + (col + 1) * step) - left
    const h = Math.round((row + 1) * step) - top
    const seen = z > 0.14 && top + h < height - 12 && since > REVEAL_MS
    const shown = (placeLevel[at] = placeLevel[at]! + ((seen ? 1 : 0) - placeLevel[at]!) * slow)
    return { left, top, w, h, shown, x: left + w / 2, y: top + h / 2 }
  })
  const inView = props.places.filter((_, at) => spots[at]!.shown > 0.5).map((place) => place.id)
  if (inView.join() !== seenPut) {
    seenPut = inView.join()
    emit('seen', inView)
  }
  const under = (x: number, y: number, pad: number) =>
    props.cards.some(
      (card) =>
        !card.hidden && x > card.left - pad && x < card.right + pad && y > card.top - pad && y < card.bottom + pad,
    )

  // A card's line: straight to the card where the place is level with it or over it, else down or up and across.
  ctx.strokeStyle = markerInk
  ctx.lineWidth = 1.5
  props.cards.forEach((card, at) => {
    const spot = spots[props.places.findIndex((place) => place.id === card.place)]
    if (!spot) return
    const gapX = Math.max(card.left - spot.x, spot.x - card.right, 0)
    const gapY = Math.max(card.top - spot.y, spot.y - card.bottom, 0)
    const wanted =
      props.lines &&
      !card.hidden &&
      spot.shown > 0.6 &&
      !under(spot.x, spot.y, 10) &&
      Math.max(gapX, gapY) < radius * 0.55
    const shown = (cardLevel[at] = cardLevel[at]! + ((wanted ? 1 : 0) - cardLevel[at]!) * slow)
    if (shown < 0.02) return
    const reach = spot.h / 2 + 4
    ctx.globalAlpha = shown
    ctx.beginPath()
    if (gapX === 0) {
      ctx.moveTo(spot.x, spot.y + (spot.y < card.top ? reach : -reach))
      ctx.lineTo(spot.x, spot.y < card.top ? card.top : card.bottom)
    } else {
      const edge = spot.x < card.left ? card.left : card.right
      if (gapY === 0) {
        ctx.moveTo(spot.x + (spot.x < card.left ? reach : -reach), spot.y)
        ctx.lineTo(edge, spot.y)
      } else {
        const turnAt = spot.y < card.top ? card.top + 34 : card.bottom - 34
        ctx.moveTo(spot.x, spot.y + (spot.y < card.top ? reach : -reach))
        ctx.lineTo(spot.x, turnAt)
        ctx.lineTo(edge, turnAt)
      }
    }
    ctx.stroke()
  })

  spots.forEach((spot, at) => {
    const name = nameEls[at]
    if (name) {
      const left = spot.left + spot.w + 8
      const top = spot.y - 13
      const right = left + (nameWidths[at] ?? 0)
      const clear =
        right < width - 8 &&
        !under(spot.x, spot.y, 10) &&
        !under(left, top, 4) &&
        !under(right, top + 26, 4) &&
        !under(right, top, 4) &&
        !under(left, top + 26, 4)
      // Written only when it changes: a name moves a cell at a time.
      const put = `${left},${top},${clear && spot.shown > 0.5 ? 1 : 0}`
      if (put !== namePut[at]) {
        namePut[at] = put
        name.style.transform = `translate(${left}px, ${top}px)`
        name.style.opacity = clear && spot.shown > 0.5 ? '1' : '0'
      }
    }
    if (spot.shown < 0.02) return
    // Now and then a ring leaves the marker, as on the hero's grid.
    const beat = (clock / 1000 + at * 0.9) % 5
    if (!settle && beat < 1.1) {
      const grow = 3 + (beat / 1.1) * step * 1.4
      ctx.globalAlpha = (1 - beat / 1.1) * 0.5 * spot.shown
      ctx.strokeRect(spot.left - 2 - grow, spot.top - 2 - grow, spot.w + 5 + grow * 2, spot.h + 5 + grow * 2)
    }
    ctx.globalAlpha = spot.shown
    ctx.fillStyle = markerInk
    ctx.fillRect(spot.left - 2, spot.top - 2, spot.w + 5, spot.h + 5)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(spot.left + 2, spot.top + 2, spot.w - 3, spot.h - 3)
  })
  ctx.globalAlpha = 1
}

function frame(now: number) {
  frameId = requestAnimationFrame(frame)
  const dt = Math.min(now - last, 100)
  last = now
  clock += dt
  if (!held.value) lon -= (props.speed * dt) / 1000
  // The globe turns slowly, so half the frames are enough for it. A hand on it takes every frame.
  if (!held.value && now - lastDraw < 30) return
  draw(Math.min(now - lastDraw, 100))
  lastDraw = now
}

function stop() {
  if (!frameId) return
  cancelAnimationFrame(frameId)
  frameId = 0
}

function sync() {
  if (!context || !land) return
  if (props.still) {
    stop()
    lon = START
    draw(0, true)
  } else if (props.running) {
    if (frameId) return
    if (Number.isNaN(revealAt)) revealAt = clock
    last = performance.now()
    frameId = requestAnimationFrame(frame)
  } else stop()
}

function relayout() {
  layout()
  if (props.still) draw(0, true)
  else if (!frameId) draw(0)
}

// Dragging turns the globe by hand; it goes on turning by itself once let go.
function grab(event: PointerEvent) {
  held.value = true
  dragX = event.clientX
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}

function drag(event: PointerEvent) {
  if (!held.value) return
  lon -= ((event.clientX - dragX) / props.geometry.radius) * (180 / Math.PI)
  dragX = event.clientX
}

function release() {
  held.value = false
}

onMounted(async () => {
  const image = new Image()
  image.src = landUrl
  await image.decode()
  if (!alive) return
  const reader = document.createElement('canvas')
  reader.width = MAP_W
  reader.height = MAP_H
  const pen = reader.getContext('2d', { willReadFrequently: true })
  if (!pen) return
  pen.drawImage(image, 0, 0, MAP_W, MAP_H)
  const pixels = pen.getImageData(0, 0, MAP_W, MAP_H).data
  land = new Uint8Array(MAP_W * MAP_H)
  for (let index = 0; index < land.length; index++) land[index] = pixels[index * 4]! > 127 ? 1 : 0
  layout()
  sync()
})
onBeforeUnmount(() => {
  alive = false
  stop()
})

watch(() => props.geometry, relayout)
watch(
  () => [props.cards, props.lines, props.names],
  () => {
    if (cardLevel.length !== props.cards.length) cardLevel = new Float32Array(props.cards.length)
    nameWidths = nameEls.map((name) => name?.offsetWidth ?? 0)
    namePut = []
    if (!frameId) draw(0, props.still)
  },
  { flush: 'post' },
)
watch(() => [props.running, props.still], sync)
</script>

<template>
  <div class="pg" aria-hidden="true">
    <canvas ref="canvas" class="pg-canvas" />
    <div
      v-if="!still"
      class="pg-grab"
      :class="{ 'pg-held': held }"
      :style="{
        left: `${geometry.cx - geometry.radius}px`,
        top: `${geometry.cy - geometry.radius}px`,
        width: `${geometry.radius * 2}px`,
        height: `${geometry.radius * 2}px`,
      }"
      @pointerdown="grab"
      @pointermove="drag"
      @pointerup="release"
      @pointercancel="release"
    />
    <template v-if="names">
      <span
        v-for="(place, index) in places"
        v-show="!joined.has(place.id)"
        :key="place.id"
        :ref="(element) => (nameEls[index] = element as HTMLElement | null)"
        class="pg-name"
        >{{ place.name }}</span
      >
    </template>
  </div>
</template>

<style scoped>
.pg {
  position: absolute;
  inset: 0;
  overflow: clip;
  pointer-events: none;
}

.pg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* The globe itself takes the hand: a round area, under the cards. Up and down still scrolls the page. */
.pg-grab {
  position: absolute;
  border-radius: 50%;
  cursor: grab;
  pointer-events: auto;
  touch-action: pan-y;
}

.pg-grab.pg-held {
  cursor: grabbing;
}

/* A place's name travels with its marker, a cell at a time. */
.pg-name {
  position: absolute;
  top: 0;
  left: 0;
  padding: 3px 8px;
  border: 1px solid var(--ui-border);
  border-radius: 6px;
  background: var(--ui-bg);
  box-shadow: 0 1px 2px rgb(15 23 43 / 0.08);
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  opacity: 0;
  transition: opacity 0.25s ease;
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .pg-name {
    transition: none;
  }
}
</style>
