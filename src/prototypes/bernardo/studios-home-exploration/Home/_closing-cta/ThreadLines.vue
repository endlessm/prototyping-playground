<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useSection } from '../_kit/motion'

// Closing CTA v02's threads: coloured orthogonal lines that leave every side of the section and plug into the
// element marked [data-cc-plug] (Start Today). They arrive only from its left and right, side by side like a ribbon,
// so no two lines ever meet at one point. Small beads run along them into the button; under reduced motion the lines
// stay drawn and nothing runs.
const props = defineProps<{ colors: string[] }>()

const root = ref<HTMLElement>()
const beadLayer = ref<HTMLElement>()
const size = ref({ w: 0, h: 0 })
const plug = ref({ left: 0, right: 0, cy: 0, top: 0, height: 0 })
const column = ref({ left: 0, right: 0 })
const charged = ref(false)
const { running, reduced } = useSection()

const radius = 16
// Where the five lines of each side meet the button, from its middle.
const slots = [-20, -10, 0, 10, 20]

interface Line {
  d: string
  color: string
  points: [number, number][]
  length: number
}

// Points along a path made of straight runs and quarter turns, for the beads to follow at an even speed.
function sample(start: [number, number], moves: ({ to: [number, number] } | { corner: [number, number]; to: [number, number] })[]) {
  const points: [number, number][] = [start]
  let [x, y] = start
  for (const move of moves) {
    if ('corner' in move) {
      const [cx, cy] = move.corner
      const [tx, ty] = move.to
      for (let i = 1; i <= 6; i++) {
        const t = i / 6
        points.push([
          (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * tx,
          (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * ty,
        ])
      }
    } else points.push(move.to)
    ;[x, y] = move.to
  }
  let length = 0
  for (let i = 1; i < points.length; i++)
    length += Math.hypot(points[i]![0] - points[i - 1]![0], points[i]![1] - points[i - 1]![1])
  return { points, length }
}

const lines = computed<Line[]>(() => {
  const { w, h } = size.value
  const p = plug.value
  if (!w || !p.height) return []
  const out: Line[] = []
  let c = 0
  for (const side of [-1, 1] as const) {
    // x as seen from this side: distance from the section's edge toward the button.
    const edge = side < 0 ? 0 : w
    const end = side < 0 ? p.left : p.right
    const inward = (d: number) => (side < 0 ? d : w - d)
    const gap = side < 0 ? column.value.left : w - column.value.right
    // Vertical runs sit outside the text column, nested so the line that turns first arrives outermost. With room
    // to spare they spread over the side; in a narrow section they run down the gutter.
    const roomy = gap >= 96
    const top = roomy ? [gap * 0.72, gap * 0.34] : [gap - 8, gap - 15]
    const bottom = roomy ? [gap * 0.53, gap * 0.15] : [gap - 8, gap - 15]
    slots.forEach((slot, index) => {
      const y = p.cy + slot
      const color = props.colors[c++ % props.colors.length]!
      const fromTop = index < 2
      const fromBottom = index > 2
      if (!fromTop && !fromBottom) {
        const s = sample([edge, y], [{ to: [end, y] }])
        out.push({ d: `M${edge} ${y}H${end}`, color, ...s })
        return
      }
      // index 0 and 4 arrive outermost, so they turn at the vertical run nearest the button.
      const xs = fromTop ? top : bottom
      const x = Math.round(inward(index === 0 || index === 4 ? xs[0]! : xs[1]!))
      const startY = fromTop ? 0 : h
      const turn = fromTop ? y - radius : y + radius
      const after = x + (side < 0 ? radius : -radius)
      const s = sample([x, startY], [{ to: [x, turn] }, { corner: [x, y], to: [after, y] }, { to: [end, y] }])
      out.push({ d: `M${x} ${startY}V${turn}Q${x} ${y} ${after} ${y}H${end}`, color, ...s })
    })
  }
  return out
})

let observer: ResizeObserver | undefined
let section: HTMLElement | null = null
let plugEl: HTMLElement | null = null
let columnEl: HTMLElement | null = null

function measure() {
  if (!section || !plugEl) return
  const s = section.getBoundingClientRect()
  const b = plugEl.getBoundingClientRect()
  const c = (columnEl ?? plugEl).getBoundingClientRect()
  size.value = { w: Math.round(s.width), h: Math.round(s.height) }
  plug.value = {
    left: Math.round(b.left - s.left),
    right: Math.round(b.right - s.left),
    cy: Math.round(b.top - s.top + b.height / 2),
    top: Math.round(b.top - s.top),
    height: Math.round(b.height),
  }
  column.value = { left: Math.round(c.left - s.left), right: Math.round(c.right - s.left) }
}

const animations = shallowRef<Animation[]>([])

function startBeads() {
  animations.value.forEach((a) => a.cancel())
  animations.value = []
  const layer = beadLayer.value
  if (!layer || reduced.value) return
  const beads = [...layer.children] as HTMLElement[]
  lines.value.forEach((line, index) => {
    const bead = beads[index]
    if (!bead) return
    let walked = 0
    const frames: Keyframe[] = line.points.map((point, i) => {
      if (i > 0) walked += Math.hypot(point[0] - line.points[i - 1]![0], point[1] - line.points[i - 1]![1])
      const offset = line.length ? walked / line.length : 0
      const opacity = offset < 0.06 ? offset / 0.06 : offset > 0.92 ? Math.max(0, (1 - offset) / 0.08) : 1
      return { transform: `translate(${point[0] - 4}px, ${point[1] - 4}px)`, opacity, offset }
    })
    const duration = Math.max(1400, (line.length / 180) * 1000)
    const animation = bead.animate(frames, {
      duration,
      iterations: Infinity,
      delay: -((index * 0.37) % 1) * duration,
      easing: 'linear',
    })
    animation.updatePlaybackRate(charged.value ? 3 : 1)
    if (!running.value) animation.pause()
    animations.value.push(animation)
  })
}

watch(lines, () => requestAnimationFrame(startBeads), { flush: 'post' })
watch(running, (on) => animations.value.forEach((a) => (on ? a.play() : a.pause())))
watch(reduced, () => startBeads())
watch(charged, (on) => animations.value.forEach((a) => a.updatePlaybackRate(on ? 3 : 1)))

const onEnter = () => (charged.value = true)
const onLeave = () => (charged.value = plugEl === document.activeElement && plugEl?.matches(':focus-visible') === true)
const onFocus = () => (charged.value = plugEl?.matches(':focus-visible') === true)
const onBlur = () => (charged.value = false)

onMounted(() => {
  section = root.value?.closest('.kit-section') ?? null
  plugEl = section?.querySelector('[data-cc-plug]') ?? null
  columnEl = section?.querySelector('[data-cc-column]') ?? null
  measure()
  observer = new ResizeObserver(measure)
  if (section) observer.observe(section)
  if (plugEl) {
    observer.observe(plugEl)
    plugEl.addEventListener('pointerenter', onEnter)
    plugEl.addEventListener('pointerleave', onLeave)
    plugEl.addEventListener('focus', onFocus)
    plugEl.addEventListener('blur', onBlur)
  }
  if (columnEl) observer.observe(columnEl)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  animations.value.forEach((a) => a.cancel())
  plugEl?.removeEventListener('pointerenter', onEnter)
  plugEl?.removeEventListener('pointerleave', onLeave)
  plugEl?.removeEventListener('focus', onFocus)
  plugEl?.removeEventListener('blur', onBlur)
})
</script>

<template>
  <div ref="root" class="cc-threads" :data-cc-state="charged ? 'charged' : 'resting'" aria-hidden="true">
    <div
      class="cc-glow"
      :style="{
        left: `${plug.left - 24}px`,
        top: `${plug.top - 24}px`,
        width: `${plug.right - plug.left + 48}px`,
        height: `${plug.height + 48}px`,
      }"
    />
    <svg class="cc-svg" :width="size.w" :height="size.h" :viewBox="`0 0 ${size.w || 1} ${size.h || 1}`">
      <path
        v-for="(line, index) in lines"
        :key="index"
        :d="line.d"
        :stroke="line.color"
        stroke-width="4"
        stroke-linecap="round"
        fill="none"
      />
      <rect
        v-for="(line, index) in lines"
        :key="`pin-${index}`"
        :x="line.points.at(-1)![0] - (line.points.at(-1)![0] < plug.left + 1 ? 6 : 0)"
        :y="line.points.at(-1)![1] - 2.5"
        width="6"
        height="5"
        rx="1.5"
        :fill="line.color"
      />
    </svg>
    <div ref="beadLayer" class="cc-beads">
      <span v-for="(line, index) in lines" :key="index" class="cc-bead" :style="{ background: line.color }" />
    </div>
  </div>
</template>

<style scoped>
.cc-threads {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.cc-svg {
  position: absolute;
  inset: 0;
  overflow: visible;
  opacity: 0.8;
  transition: opacity 300ms ease;
}

.cc-threads[data-cc-state='charged'] .cc-svg {
  opacity: 1;
}

.cc-glow {
  position: absolute;
  border-radius: 999px;
  background: radial-gradient(closest-side, #ff690055, #ff690000);
  opacity: 0.6;
  transition: opacity 300ms ease;
}

.cc-threads[data-cc-state='charged'] .cc-glow {
  opacity: 1;
}

.cc-beads {
  position: absolute;
  inset: 0;
}

.cc-bead {
  position: absolute;
  top: 0;
  left: 0;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  opacity: 0;
  box-shadow: 0 0 0 2px #fff;
}

@media (prefers-reduced-motion: reduce) {
  .cc-svg,
  .cc-glow {
    transition: none;
  }

  .cc-bead {
    display: none;
  }
}
</style>
