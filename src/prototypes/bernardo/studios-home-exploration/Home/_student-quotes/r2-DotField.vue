<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSection } from '../_kit/motion'

// A field of `cols` × `rows` dots, one per twenty learners. Anything laid over it with the class `sq-field-clear`
// (a face, under the rows) pulls the crowd down towards it, the dots stopping 12px above it; dots only move down, so
// every one of them stays inside the field. On first sight the dots arrive in
// reading order, like a tally; near the pointer they swell and darken in a slow ripple. Drawn on a canvas, moving
// only while the section is on screen and motion is on.
const props = withDefaults(
  defineProps<{
    cols: number
    rows: number
    rest: string
    lit: string
    // The dot's diameter in px.
    dot?: number
    // The height the rows fill, in px; the rest of the field is room for the pull towards the faces.
    band?: number
    // How much the dots that reach a face swell (0.3 is 30% larger).
    swell?: number
  }>(),
  { dot: 5, band: 0, swell: 0.3 },
)
const emit = defineEmits<{ arrive: [still: boolean] }>()

const { running, reduced, onScreen } = useSection()
const box = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()

let width = 0
let height = 0
let pitch = 0
let frame = 0
let pointer: { x: number; y: number } | null = null
let inside = false
let amp = 0
let arrivedAt = -1
let dots: { x: number; y: number; grow: number }[] = []

function hex(value: string) {
  const n = parseInt(value.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const rest = hex(props.rest)
const lit = hex(props.lit)

// Each face pulls the crowd down towards it: `data-pull` on the face is the reach of its pull, in face widths.
function faces() {
  if (!box.value) return []
  return [...box.value.querySelectorAll<HTMLElement>('.sq-field-clear')]
    .filter((el) => el.offsetParent !== null)
    .map((el) => ({
      x: el.offsetLeft + el.offsetWidth / 2,
      // The lowest a dot may sit over this face: its top, less a clear gap.
      tip: el.offsetTop - 12 - props.dot / 2,
      reach: el.offsetWidth * Number(el.dataset.pull || 2),
    }))
}

function layout() {
  const el = box.value
  const c = canvas.value
  if (!el || !c) return
  width = el.clientWidth
  height = el.clientHeight
  if (!width || !height) return
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  c.width = Math.round(width * ratio)
  c.height = Math.round(height * ratio)
  c.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
  // The rows fill `band` px at the top; the room under them is where the crowd is pulled down to the faces.
  const band = Math.min(props.band || height, height)
  const stepX = width / props.cols
  const stepY = band / props.rows
  pitch = Math.min(stepX, stepY)
  const last = (props.rows - 0.5) * stepY
  const pulls = faces().map((f) => ({ ...f, depth: Math.max(0, f.tip - last) }))
  dots = []
  for (let r = 0; r < props.rows; r++) {
    // The top row stays straight; each row below is pulled a little more, so rows never cross or bunch.
    const weight = props.rows > 1 ? (r / (props.rows - 1)) ** 2.2 : 1
    for (let col = 0; col < props.cols; col++) {
      // Dots only ever move down, never sideways: all 1,000 stay inside the field. Alternate rows sit half a step
      // apart (a quarter step in from either edge), so the crowd reads as even dots, not as columns.
      const x = (col + (r % 2 ? 0.75 : 0.25)) * stepX
      let drop = 0
      let near = 0
      for (const p of pulls) {
        const f = Math.exp(-(((x - p.x) / p.reach) ** 2))
        drop = Math.max(drop, p.depth * f)
        near = Math.max(near, f)
      }
      const y = (r + 0.5) * stepY + drop * weight
      // The dots that reach a face swell a little, as if they were becoming the person.
      const grow = 1 + props.swell * near * weight ** 3
      dots.push({ x, y, grow })
    }
  }
  c.dataset.dots = String(dots.length)
  draw(performance.now())
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)

// Ms between one dot's arrival and the next, and each dot's own time to land.
const stagger = 1.3
const land = 380

function draw(now: number) {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
  const base = props.dot / 2
  const reach = Math.max(pitch, 12) * 5
  const settled = reduced.value || arrivedAt < 0 ? null : now - arrivedAt
  if (settled === null && !reduced.value) return
  dots.forEach((dot, index) => {
    let size = base * dot.grow
    let mix = 0
    if (settled !== null) {
      const t = ease((settled - index * stagger) / land)
      if (t <= 0) return
      size *= t
      mix = (1 - t) * 0.9
    }
    if (amp > 0.001 && pointer) {
      const d = Math.hypot(dot.x - pointer.x, dot.y - pointer.y)
      const near = Math.exp(-((d / reach) ** 2)) * amp
      if (near > 0.002) {
        const wave = 0.65 + 0.35 * Math.sin(now / 520 - d / (reach * 0.3))
        size *= 1 + 0.8 * near * wave
        mix = Math.max(mix, near)
      }
    }
    const [r, g, b] = rest.map((v, i) => Math.round(v + (lit[i]! - v) * mix))
    ctx.fillStyle = `rgb(${r},${g},${b})`
    ctx.beginPath()
    ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2)
    ctx.fill()
  })
}

function arriving(now: number) {
  return arrivedAt >= 0 && now - arrivedAt < dots.length * stagger + land + 50
}

function tick(now: number) {
  frame = 0
  const target = inside && running.value ? 1 : 0
  amp += (target - amp) * 0.06
  if (!target && amp < 0.002) pointer = null
  draw(now)
  if (running.value && (amp > 0.002 || target > 0 || arriving(now))) frame = requestAnimationFrame(tick)
}

function wake() {
  if (!frame) frame = requestAnimationFrame(tick)
}

function move(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !box.value || reduced.value) return
  const at = box.value.getBoundingClientRect()
  pointer = { x: event.clientX - at.left, y: event.clientY - at.top }
  inside = true
  wake()
}

function leave() {
  // The ripple fades out where the pointer left.
  inside = false
  wake()
}

// The tally starts the first time the field is seen with motion on; with reduced motion the field is simply full.
// `arrive` tells the parent when the tally starts, or at once under reduced motion, so faces can follow it.
let told = false
watch(
  [running, reduced],
  ([value, still]) => {
    if (value && arrivedAt < 0) arrivedAt = performance.now()
    if (!told && (value || still)) {
      told = true
      emit('arrive', still)
    }
    if (value) wake()
  },
  { immediate: true },
)
watch([reduced, onScreen], () => draw(performance.now()))

let observer: ResizeObserver | undefined
onMounted(() => {
  layout()
  observer = new ResizeObserver(layout)
  if (box.value) observer.observe(box.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div ref="box" class="sq-field" @pointermove="move" @pointerleave="leave">
    <canvas ref="canvas" class="sq-field-dots" aria-hidden="true" />
    <slot />
  </div>
</template>

<style scoped>
.sq-field {
  position: relative;
}

.sq-field-dots {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
