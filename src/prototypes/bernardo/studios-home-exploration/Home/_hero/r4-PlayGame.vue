<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { GridMetrics } from './r3-grid'
import { blockOf } from './r4-teach'

// Play's game (v09): catch the squares. Cells of the grid light up around the words, each with a square inside
// that shrinks away; clicking one in time catches it, and it flies to the score beside the menu. Ten catches win
// the round, and the next round is faster. One square waits, without shrinking, until the first click.
const props = defineProps<{
  metrics: GridMetrics
  running: boolean
  // Reduced motion: squares neither shrink nor fly. They wait to be clicked.
  still: boolean
  // The grid's own ring around a point, when a square is caught.
  ripple: (x: number, y: number, cells?: number) => void
}>()

const GOAL = 10

interface Box {
  x: number
  y: number
  w: number
  h: number
}

interface Target extends Box {
  id: number
  // How long it can be caught, and where its colour sits in the choice's gradient.
  life: number
  tone: number
}

interface Flight {
  id: number
  fx: number
  fy: number
  tx: number
  ty: number
  tone: number
}

interface Scrap {
  id: number
  dx: number
  dy: number
  turn: number
  color: string
  size: number
  wait: number
}

// Winning throws squares of every colour of the system's palette.
const CONFETTI = [
  'rose-500',
  'orange-400',
  'yellow-400',
  'green-500',
  'teal-400',
  'blue-500',
  'cornflower-500',
  'purple-500',
  'pink-500',
]

const layer = ref<HTMLElement>()
const pips = ref<HTMLElement>()
const targets = ref<Target[]>([])
const flights = ref<Flight[]>([])
const scraps = ref<Scrap[]>([])
const scrapsFrom = ref({ x: 0, y: 0 })
const caught = ref(0)
const round = ref(1)
const state = ref<'waiting' | 'playing' | 'won'>('waiting')
const seconds = ref(0)

let made = 0
let startedAt = 0
let alive = true
let timer: ReturnType<typeof setTimeout> | undefined
let clock: ReturnType<typeof setInterval> | undefined

// The score takes the cells before the menu, in the menu's row, about 280 pixels of them: there is a game only
// where at least 160 fit.
const scoreCells = computed(() =>
  Math.min(Math.round(280 / props.metrics.cell), Math.floor((props.metrics.menuX - 12) / props.metrics.cell)),
)
const roomy = computed(() => scoreCells.value * props.metrics.cell >= 160)

const words = computed(() => {
  if (state.value === 'won') return `You won in ${seconds.value.toFixed(1)} s`
  if (state.value === 'waiting') return `Catch ${GOAL} squares to win`
  return `${round.value > 1 ? `Round ${round.value} · ` : ''}${seconds.value.toFixed(1)} s`
})

const overlap = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
const grown = (box: Box, by: number): Box => ({ x: box.x - by, y: box.y - by, w: box.w + by * 2, h: box.h + by * 2 })

// A free cell of the grid: clear of the words, the menu, the cards and the other squares, and in sight.
function place(): Target | null {
  const area = layer.value?.closest<HTMLElement>('section')
  if (!area) return null
  const { width, height, cell, x0 } = props.metrics
  const from = area.getBoundingClientRect()
  // The view's floating controls count too: a square under them couldn't be clicked.
  const panel = document.querySelector<HTMLElement>('.dialkit-panel')
  const parts = [...area.querySelectorAll<HTMLElement>('[data-solid], [role="tablist"]'), ...(panel ? [panel] : [])]
  const solids = parts.map((part) => {
    const box = part.getBoundingClientRect()
    return grown({ x: box.left - from.left, y: box.top - from.top, w: box.width, h: box.height }, 8)
  })
  // A square is one block of the grid: a cell, or as many as it takes to be easy to click.
  const size = blockOf(props.metrics)
  const others = targets.value.map((target) => grown(target, size))
  const top = Math.max(0, 64 - from.top)
  const bottom = Math.min(height - 140, window.innerHeight - from.top - 8)
  const free: Box[] = []
  for (let x = x0; x + size < width; x += cell) {
    if (x < 84 || x + size > width - 84 || Math.abs(x + size / 2 - width / 2) > 660) continue
    for (let y = 0; y + size <= bottom; y += cell) {
      const box = { x, y, w: size, h: size }
      if (y < top || solids.some((solid) => overlap(box, solid)) || others.some((other) => overlap(box, other))) continue
      free.push(box)
    }
  }
  if (!free.length) return null
  const box = free[Math.floor(Math.random() * free.length)]!
  return { ...box, id: made++, life: Math.max(1100, 2600 * 0.86 ** (round.value - 1)), tone: Math.random() }
}

function schedule(ms: number) {
  clearTimeout(timer)
  timer = setTimeout(tick, ms)
}

function tick() {
  if (!alive || state.value === 'won') return
  if (!props.running && !props.still) return schedule(400)
  if (targets.value.length < (state.value === 'waiting' ? 1 : 3)) {
    const target = place()
    if (target) targets.value = [...targets.value, target]
  }
  schedule(state.value === 'waiting' ? 500 : Math.max(380, 800 * 0.88 ** (round.value - 1)))
}

function begin() {
  state.value = 'playing'
  caught.value = 0
  seconds.value = 0
  startedAt = performance.now()
  clearInterval(clock)
  clock = setInterval(() => (seconds.value = (performance.now() - startedAt) / 1000), 100)
}

// The caught square flies to its place in the score.
function fly(target: Target, index: number) {
  const pip = pips.value?.children[index] as HTMLElement | undefined
  if (props.still || !layer.value || !pip) return
  const from = layer.value.getBoundingClientRect()
  const to = pip.getBoundingClientRect()
  flights.value = [
    ...flights.value,
    {
      id: target.id,
      fx: target.x + target.w / 2,
      fy: target.y + target.h / 2,
      tx: to.left - from.left + to.width / 2,
      ty: to.top - from.top + to.height / 2,
      tone: target.tone,
    },
  ]
}

function win(target: Target) {
  state.value = 'won'
  clearInterval(clock)
  seconds.value = (performance.now() - startedAt) / 1000
  targets.value = []
  const x = target.x + target.w / 2
  const y = target.y + target.h / 2
  props.ripple(x, y, 16)
  if (props.still) return
  scrapsFrom.value = { x, y }
  scraps.value = Array.from({ length: 150 }, (_, id) => {
    const angle = Math.random() * Math.PI * 2
    const far = 140 + Math.random() ** 0.7 * 760
    return {
      id,
      dx: Math.cos(angle) * far,
      dy: Math.sin(angle) * far * 0.75 + 110,
      turn: (Math.random() - 0.5) * 900,
      color: `var(--color-${CONFETTI[id % CONFETTI.length]})`,
      size: 8 + Math.floor(Math.random() * 4) * 5,
      wait: Math.random() * 260,
    }
  })
  // The grid answers twice more, from the middle of the words.
  for (const [after, cells] of [
    [260, 12],
    [520, 20],
  ])
    setTimeout(() => alive && props.ripple(props.metrics.width / 2, 280, cells), after)
  layer.value
    ?.closest('section')
    ?.querySelector('h1')
    ?.animate([{ translate: '0 0' }, { translate: '0 -10px' }, { translate: '0 0' }], {
      duration: 520,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    })
}

function grab(target: Target) {
  if (!targets.value.includes(target)) return
  targets.value = targets.value.filter((other) => other !== target)
  if (state.value === 'waiting') begin()
  fly(target, caught.value)
  caught.value += 1
  if (caught.value >= GOAL) return win(target)
  props.ripple(target.x + target.w / 2, target.y + target.h / 2, 3)
  schedule(140)
}

// A square nobody caught goes dark.
function miss(target: Target) {
  targets.value = targets.value.filter((other) => other !== target)
}

function again() {
  round.value += 1
  scraps.value = []
  begin()
  schedule(0)
}

onMounted(() => schedule(700))
onBeforeUnmount(() => {
  alive = false
  clearTimeout(timer)
  clearInterval(clock)
})
</script>

<template>
  <div
    v-if="roomy"
    ref="layer"
    class="pg-layer"
    :class="{ 'pg-paused': !running, 'pg-still': still, 'pg-waiting': state === 'waiting' }"
  >
    <TransitionGroup name="pg-pop">
      <button
        v-for="target in targets"
        :key="target.id"
        type="button"
        class="pg-target"
        tabindex="-1"
        aria-label="Catch this square"
        :style="{
          left: `${target.x}px`,
          top: `${target.y}px`,
          width: `${target.w + 1}px`,
          height: `${target.h + 1}px`,
          '--pg-life': `${target.life}ms`,
          '--pg-tone': `${target.tone * 100}%`,
        }"
        @click="grab(target)"
      >
        <i class="pg-core" @animationend="miss(target)" />
      </button>
    </TransitionGroup>
    <i
      v-for="flight in flights"
      :key="flight.id"
      class="pg-flight"
      :style="{
        '--pg-fx': `${flight.fx}px`,
        '--pg-fy': `${flight.fy}px`,
        '--pg-tx': `${flight.tx}px`,
        '--pg-ty': `${flight.ty}px`,
        '--pg-tone': `${flight.tone * 100}%`,
      }"
      @animationend="flights = flights.filter((other) => other !== flight)"
    />
    <i
      v-for="scrap in scraps"
      :key="scrap.id"
      class="pg-scrap"
      :style="{
        left: `${scrapsFrom.x}px`,
        top: `${scrapsFrom.y}px`,
        width: `${scrap.size}px`,
        height: `${scrap.size}px`,
        background: scrap.color,
        '--pg-dx': `${scrap.dx}px`,
        '--pg-dy': `${scrap.dy}px`,
        '--pg-turn': `${scrap.turn}deg`,
        animationDelay: `${scrap.wait}ms`,
      }"
    />
  </div>
  <div
    v-if="roomy"
    class="pg-score"
    data-solid
    :style="{ left: `${metrics.menuX - metrics.cell * scoreCells}px`, width: `${metrics.cell * scoreCells}px` }"
  >
    <p class="pg-words" aria-live="polite">{{ words }}</p>
    <UButton v-if="state === 'won'" color="primary" variant="soft" size="xs" label="Play again" @click="again" />
    <span v-else ref="pips" class="pg-pips" role="img" :aria-label="`${caught} of ${GOAL} squares caught`">
      <i v-for="pip in GOAL" :key="pip" :class="{ 'pg-got': pip <= caught }" />
    </span>
  </div>
</template>

<style scoped>
/* The game is played over the whole hero; only its squares take clicks. */
.pg-layer {
  position: absolute;
  z-index: 1;
  inset: 0;
  pointer-events: none;
}

/* A square fills its cell, lines included, with a smaller one inside that shrinks while it can be caught. */
.pg-target {
  position: absolute;
  display: grid;
  place-items: center;
  padding: 0;
  border: 1.5px solid color-mix(in oklab, var(--g7-from) 75%, transparent);
  background: color-mix(in oklab, var(--g7-from) 10%, var(--ui-bg));
  cursor: pointer;
  pointer-events: auto;
  transition: scale 0.15s cubic-bezier(0.23, 1, 0.32, 1);
}

.pg-target:active {
  scale: 0.94;
}

.pg-core,
.pg-flight {
  background: color-mix(in oklab, var(--g7-from), var(--g7-to) var(--pg-tone));
}

.pg-core {
  width: 58%;
  height: 58%;
  animation: pg-shrink var(--pg-life) linear forwards;
}

/* Before the first catch the one square waits, breathing, for as long as it takes. */
.pg-waiting .pg-core {
  animation: pg-breathe 1.4s ease-in-out infinite;
}

.pg-still .pg-core {
  animation: none;
}

.pg-paused .pg-core {
  animation-play-state: paused;
}

@keyframes pg-shrink {
  to {
    scale: 0.12;
  }
}

@keyframes pg-breathe {
  50% {
    scale: 0.72;
  }
}

.pg-pop-enter-active {
  transition:
    opacity 0.18s ease-out,
    scale 0.22s cubic-bezier(0.23, 1, 0.32, 1);
}

.pg-pop-leave-active {
  transition:
    opacity 0.16s ease-out,
    scale 0.16s ease-out;
}

.pg-pop-enter-from {
  opacity: 0;
  scale: 0.5;
}

.pg-pop-leave-to {
  opacity: 0;
  scale: 1.25;
}

.pg-flight {
  position: absolute;
  top: -9px;
  left: -9px;
  width: 18px;
  height: 18px;
  animation: pg-fly 0.45s cubic-bezier(0.77, 0, 0.175, 1) forwards;
}

@keyframes pg-fly {
  from {
    transform: translate(var(--pg-fx), var(--pg-fy));
  }

  to {
    transform: translate(var(--pg-tx), var(--pg-ty)) scale(0.5);
  }
}

/* Winning scatters squares of every colour from the last one caught: fast out, then slowly down and gone. */
.pg-scrap {
  position: absolute;
  translate: -50% -50%;
  opacity: 0;
  animation: pg-scatter 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes pg-scatter {
  0% {
    opacity: 1;
  }

  60% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: translate(var(--pg-dx), var(--pg-dy)) rotate(var(--pg-turn));
  }
}

/* The score sits in the menu's row, in the cells before the menu. */
.pg-score {
  position: absolute;
  z-index: 1;
  top: var(--g7-cell);
  display: flex;
  height: calc(var(--g7-cell) * var(--g7-rows));
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  padding-inline: 12px;
  animation: pg-show 0.4s ease-out 0.5s both;
}

.pg-words {
  margin: 0;
  color: var(--ui-text-toned);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 16px;
  white-space: nowrap;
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
    background-color 0.2s ease 0.4s,
    scale 0.25s cubic-bezier(0.23, 1, 0.32, 1) 0.4s;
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

@media (hover: hover) and (pointer: fine) {
  .pg-target:hover {
    scale: 1.08;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pg-target,
  .pg-pips i {
    transition: none;
  }

  .pg-pop-enter-active,
  .pg-pop-leave-active {
    transition: none;
  }
}
</style>
