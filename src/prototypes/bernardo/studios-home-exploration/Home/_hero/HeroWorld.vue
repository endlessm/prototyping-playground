<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useReducedMotion } from '../_kit/motion'
import { heroChoices, type HeroChoiceId } from '../_kit/tokens'
import ContributeBoard from './ContributeBoard.vue'
import LearnLesson from './LearnLesson.vue'
import PlayGames from './PlayGames.vue'
import TeachPrograms from './TeachPrograms.vue'

// One world: the four choices are four plots of land on one wide scene, in a row from Learn to Contribute, joined by
// roads that follow the page's orthogonal lines and turn with a rounded corner. The camera stands back far enough to
// show the chosen plot whole and about half of its neighbour across a stretch of road, and travels along the road to
// the next one: across, down or up at the bend, across again. On a phone the plots stand in a column and only the
// chosen one shows. Under reduced motion it changes place without travelling. Only the chosen plot can be reached by
// keyboard; the map above the world (HeroMap) is how a visitor chooses.
const props = defineProps<{ choice: HeroChoiceId }>()
const emit = defineEmits<{ go: [id: HeroChoiceId] }>()

const parts = { learn: LearnLesson, teach: TeachPrograms, play: PlayGames, contribute: ContributeBoard }
const names: Record<HeroChoiceId, string> = {
  learn: 'A lesson',
  teach: 'The playbooks',
  play: 'The games',
  contribute: 'The board',
}
const places = heroChoices.map((entry, index) => ({ ...entry, index, part: parts[entry.id], name: names[entry.id] }))
const last = places.length - 1
const indexOf = (id: HeroChoiceId) => places.findIndex((place) => place.id === id)

const reduced = useReducedMotion()
const viewport = ref<HTMLElement>()
const world = ref<HTMLElement>()
const inners = ref<HTMLElement[]>([])
const width = ref(0)
const heights = ref<number[]>([0, 0, 0, 0])
// The place the camera is at, or travelling to.
const shown = ref(indexOf(props.choice))

// The sign above each plot, and the plot's padding around its content.
const SIGN = 40
const PAD = 20
// How far down the plots' sides the road meets them.
const ROAD_AT = 150

// The sizes of the world, in pixels, from the viewport's width.
const geometry = computed(() => {
  const w = width.value
  if (w < 640) {
    const gutter = 20
    const gap = 72
    const size = w - gutter * 2
    let y = 0
    const spots = heights.value.map((h) => {
      const spot = { x: gutter, y, w: size, h: h + SIGN + PAD * 2 }
      y += spot.h + gap
      return spot
    })
    return { phone: true, spots, step: 0, inset: gutter, road: gap }
  }
  const wide = w >= 1024
  // The chosen plot lines up with the page's column; a neighbour shows across the road on the other side.
  const inset = Math.max(wide ? 32 : 28, (w - 1216) / 2)
  const road = wide ? 140 : 96
  const size = Math.round((w - inset - road) / (wide ? 1.45 : 1.3))
  const step = 48
  const tallest = Math.max(...heights.value) + SIGN + PAD * 2
  const spots = places.map((_, i) => ({ x: i * (size + road), y: (i % 2) * step, w: size, h: tallest }))
  return { phone: false, spots, step, inset, road }
})

const viewportHeight = computed(() => {
  const { spots, step, phone } = geometry.value
  if (phone) return (spots[shown.value]?.h ?? 0) + 24
  return (spots[0]?.h ?? 0) + step * 2 + 24
})

// The camera's offset for a place: on a wide page the chosen plot sits at the column's left (the last one at its
// right, so its neighbour shows), one step down from the top; on a phone its top sits at the top.
function camera(index: number) {
  const { spots, phone, inset, step } = geometry.value
  const spot = spots[index]!
  if (phone) return { x: 0, y: 12 - spot.y }
  const left = index < last ? inset : width.value - inset - spot.w
  return { x: left - spot.x, y: step - spot.y }
}

const at = ref({ x: 0, y: 0 })
const place = (point: { x: number; y: number }) => `translate3d(${Math.round(point.x)}px, ${Math.round(point.y)}px, 0)`
let flight: Animation | undefined

function settle() {
  at.value = camera(shown.value)
}

// The camera's path between two places along the road: across to the bend, up or down, across again, place by place.
function route(from: number, to: number) {
  const points = [camera(from)]
  const way = to > from ? 1 : -1
  for (let i = from; i !== to; i += way) {
    const a = camera(i)
    const b = camera(i + way)
    const mid = (a.x + b.x) / 2
    points.push({ x: mid, y: a.y }, { x: mid, y: b.y }, b)
  }
  return points
}

function travel(to: number) {
  const from = shown.value
  flight?.finish()
  shown.value = to
  if (from === to || !world.value || reduced.value || geometry.value.phone) {
    settle()
    return
  }
  const frames = route(from, to)
  const lengths = frames.slice(1).map((frame, i) => Math.hypot(frame.x - frames[i]!.x, frame.y - frames[i]!.y))
  const total = lengths.reduce((sum, length) => sum + length, 0) || 1
  let run = 0
  const keyframes = frames.map((frame, i) => {
    if (i > 0) run += lengths[i - 1]!
    return { transform: place(frame), offset: run / total }
  })
  at.value = frames.at(-1)!
  flight = world.value.animate(keyframes, {
    duration: Math.min(1500, 520 + total * 0.4),
    easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
  })
  flight.onfinish = () => {
    flight = undefined
  }
}

watch(
  () => props.choice,
  (id) => travel(indexOf(id)),
)

let observer: ResizeObserver | undefined
onMounted(async () => {
  await nextTick()
  observer = new ResizeObserver(() => {
    width.value = viewport.value?.clientWidth ?? 0
    heights.value = inners.value.map((el) => el.offsetHeight)
    if (!flight) settle()
  })
  if (viewport.value) observer.observe(viewport.value)
  inners.value.forEach((el) => observer!.observe(el))
})
onBeforeUnmount(() => {
  observer?.disconnect()
  flight?.cancel()
})

// The road between two neighbours: one piece per gap, painted in a blend of the two places' colours and cut to the
// road's shape (across, a rounded turn, across) by an SVG mask built here. No road comes in before Learn or goes on
// after Contribute.
const roads = computed(() => {
  const { spots, phone, road } = geometry.value
  if (phone) return []
  const line = 6
  const turn = 18
  return places.slice(0, -1).map((entry, i) => {
    const next = places[i + 1]!
    const a = spots[i]!
    const b = spots[i + 1]!
    const ya = a.y + ROAD_AT
    const yb = b.y + ROAD_AT
    const top = Math.min(ya, yb) - line
    const height = Math.abs(yb - ya) + line * 2
    const y1 = ya - top
    const y2 = yb - top
    const mid = road / 2
    const down = y2 > y1 ? 1 : -1
    const path = `M0 ${y1} H${mid - turn} Q${mid} ${y1} ${mid} ${y1 + down * turn} V${y2 - down * turn} Q${mid} ${y2} ${mid + turn} ${y2} H${road}`
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${road}' height='${height}' viewBox='0 0 ${road} ${height}'><path d='${path}' fill='none' stroke='black' stroke-width='${line}' stroke-linecap='round'/></svg>`
    const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    return {
      key: entry.id,
      style: {
        left: `${a.x + a.w}px`,
        top: `${top}px`,
        width: `${road}px`,
        height: `${height}px`,
        background: `linear-gradient(90deg, ${entry.accent}, ${next.accent})`,
        maskImage: mask,
        WebkitMaskImage: mask,
      },
    }
  })
})
</script>

<template>
  <div class="h3w-place" :class="{ 'h3w-phone': geometry.phone }">
    <div ref="viewport" class="h3w-viewport" :style="{ height: viewportHeight ? `${viewportHeight}px` : undefined }">
      <div ref="world" class="h3w-world" :style="{ transform: place(at) }">
        <i v-for="road in roads" :key="road.key" class="h3w-road" aria-hidden="true" :style="road.style" />
        <div
          v-for="spot in places"
          :key="spot.id"
          role="group"
          class="h3w-spot"
          :class="{ 'h3w-here': spot.index === shown }"
          :style="{
            left: `${geometry.spots[spot.index]?.x ?? 0}px`,
            top: `${geometry.spots[spot.index]?.y ?? 0}px`,
            width: `${geometry.spots[spot.index]?.w ?? 0}px`,
            '--h3w-ink': spot.ink,
            '--h3w-accent': spot.accent,
            '--h3w-soft': spot.soft,
            '--kit-play': spot.index === shown ? undefined : 'paused',
          }"
          :inert="spot.index !== shown"
          :aria-label="`${spot.label}: ${spot.name}`"
        >
          <p class="h3w-sign">
            <UIcon :name="spot.icon" class="h3w-sign-icon" aria-hidden="true" />{{ spot.label }} · {{ spot.name }}
          </p>
          <div class="h3w-plot">
            <div ref="inners" class="h3w-inner">
              <component :is="spot.part" />
            </div>
          </div>
        </div>
        <!-- A neighbor across the road: clicking it travels there. The map above does the same by keyboard. -->
        <button
          v-for="spot in places.filter((entry) => entry.index !== shown && !geometry.phone)"
          :key="`visit-${spot.id}`"
          type="button"
          class="h3w-visit"
          tabindex="-1"
          aria-hidden="true"
          :style="{
            left: `${geometry.spots[spot.index]?.x ?? 0}px`,
            top: `${geometry.spots[spot.index]?.y ?? 0}px`,
            width: `${geometry.spots[spot.index]?.w ?? 0}px`,
            height: `${geometry.spots[spot.index]?.h ?? 0}px`,
          }"
          @click="emit('go', spot.id)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.h3w-place {
  width: 100%;
  /* The world moves its places with transforms; the page must not anchor its scroll to them, or a scroll the top
     bar started ends off target. */
  overflow-anchor: none;
}

/* The window onto the world: as wide as the page, fading out at its far edges. */
.h3w-viewport {
  position: relative;
  overflow: clip;
  min-height: 320px;
  mask-image: linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 40px), transparent);
}

.h3w-world {
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 1px;
  will-change: transform;
}

.h3w-road {
  position: absolute;
  mask-size: 100% 100%;
  mask-repeat: no-repeat;
  opacity: 0.7;
}

.h3w-spot {
  position: absolute;
  transition: opacity 0.4s ease-out;
}

/* A neighbour reads as further away, not switched off: lighter and a little paler, still in colour. */
.h3w-spot:not(.h3w-here) {
  opacity: 0.6;
  filter: saturate(0.8);
}

.h3w-sign {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  margin: 0 0 12px;
  padding: 0 12px;
  border-radius: 999px;
  background: #fff;
  color: var(--h3w-ink);
  font-size: 13px;
  font-weight: 700;
  box-shadow:
    inset 0 0 0 1.5px color-mix(in srgb, var(--h3w-accent) 45%, transparent),
    0 4px 12px #0f172a14;
}

.h3w-sign-icon {
  width: 15px;
  height: 15px;
}

/* The plot of land each place stands on, tinted with its choice's colour. */
.h3w-plot {
  padding: 20px;
  border-radius: var(--kit-radius-xl);
  background: color-mix(in srgb, var(--h3w-soft) 80%, transparent);
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--h3w-accent) 22%, transparent);
}

.h3w-visit {
  position: absolute;
  z-index: 2;
  padding: 0;
  border: 0;
  border-radius: var(--kit-radius-xl);
  background: transparent;
  cursor: pointer;
}

/* A phone: one column, no fading edges, only the chosen plot shows. */
.h3w-phone .h3w-viewport {
  mask-image: none;
}

.h3w-phone .h3w-spot:not(.h3w-here) {
  opacity: 0;
}

.h3w-phone .h3w-plot {
  padding: 12px;
  border-radius: var(--kit-radius-lg);
}

@media (prefers-reduced-motion: reduce) {
  .h3w-spot {
    transition: none;
  }
}
</style>
