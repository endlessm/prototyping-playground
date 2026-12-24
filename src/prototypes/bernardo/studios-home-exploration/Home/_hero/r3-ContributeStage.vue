<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { requests, type RequestKind } from './content'
import type { GridMetrics } from './r3-grid'
import { meddle, resetMeddle } from './r3-meddle'

// Contribute's stage (v08): three cards floating under the words, one for each way to help, and three people's
// cursors that keep changing the hero, as on a shared canvas. One tilts "Help", one takes the first sentence's full
// stop away and another brings it back, one drags the main action wider. The hero draws what they do (see
// r3-meddle); this file moves the cursors and decides who does what.
const props = defineProps<{
  metrics: GridMetrics
  running: boolean
  still: boolean
  ripple: (x: number, y: number, cells?: number) => void
}>()

const names: Record<RequestKind, string> = { bounty: 'Bounties', challenge: 'Monthly Challenge', help: 'Help Wanted' }
const floats = [
  { tilt: -2, low: 0, bob: 6 },
  { tilt: 1.5, low: 28, bob: 7.2 },
  { tilt: -1, low: 8, bob: 6.6 },
]

// The system's three sample people. Each waits at a place of their own, given as a share of the hero's size.
const cursors = reactive([
  { name: 'Ana', color: 'var(--color-pink-500)', home: [0.17, 0.52], x: 0, y: 0, ms: 0, shown: false },
  { name: 'Marco', color: 'var(--color-cornflower-500)', home: [0.85, 0.3], x: 0, y: 0, ms: 0, shown: false },
  { name: 'Alex', color: 'var(--color-orange-500)', home: [0.76, 0.62], x: 0, y: 0, ms: 0, shown: false },
])
type Cursor = (typeof cursors)[number]

const layer = ref<HTMLElement>()
let area: HTMLElement | null = null
let alive = true
let timer: ReturnType<typeof setTimeout> | undefined

// Waits, and keeps waiting while the hero is out of sight.
function wait(ms: number) {
  return new Promise<void>((resolve, reject) => {
    const check = () => {
      if (!alive) return reject(new Error('gone'))
      if (!props.running) return (timer = setTimeout(check, 300))
      resolve()
    }
    timer = setTimeout(check, ms)
  })
}

// A point on one of the hero's parts, in the hero's own coordinates: `ax` and `ay` are shares of the part's size.
function spot(part: string, ax: number, ay: number) {
  const from = area!.getBoundingClientRect()
  const box = area!.querySelector<HTMLElement>(`[data-part="${part}"]`)!.getBoundingClientRect()
  return { x: box.left - from.left + box.width * ax, y: box.top - from.top + box.height * ay }
}

function home(cursor: Cursor) {
  return { x: props.metrics.width * cursor.home[0]!, y: Math.min(props.metrics.height, 640) * cursor.home[1]! }
}

async function move(cursor: Cursor, to: { x: number; y: number }, ms: number) {
  cursor.ms = ms
  cursor.x = to.x
  cursor.y = to.y
  await wait(ms)
}

async function tilt(cursor: Cursor, degrees: number, ax: number) {
  await move(cursor, spot('word', ax, 0.3), 900)
  meddle.wordHeld = cursor.color
  await wait(300)
  meddle.tilt = degrees
  await move(cursor, { x: cursor.x + degrees * 1.5, y: cursor.y - Math.abs(degrees) * 2 }, 450)
  await wait(500)
  meddle.wordHeld = ''
  await move(cursor, home(cursor), 1000)
}

async function takeStop(cursor: Cursor) {
  await move(cursor, spot('stop', 0.6, 0.78), 900)
  meddle.stopHeld = cursor.color
  await wait(450)
  meddle.stop = 'gone'
  meddle.stopHeld = ''
  await wait(300)
  await move(cursor, home(cursor), 1000)
}

// The full stop appears under the cursor, up and to the right of its place, and the two travel there together.
async function bringStop(cursor: Cursor) {
  const place = spot('stop', 0.6, 0.78)
  await move(cursor, { x: place.x + 70, y: place.y - 46 }, 900)
  meddle.stop = 'carried'
  meddle.stopHeld = cursor.color
  await wait(350)
  meddle.stop = 'placed'
  await move(cursor, place, 600)
  await wait(350)
  meddle.stopHeld = ''
  await move(cursor, home(cursor), 1000)
}

async function drag(cursor: Cursor, to: number) {
  await move(cursor, spot('main', 1, 0.5), 900)
  meddle.edgeHeld = cursor.color
  await wait(300)
  const by = to - meddle.wide
  meddle.wide = to
  await move(cursor, { x: cursor.x + by, y: cursor.y }, 500)
  await wait(450)
  meddle.edgeHeld = ''
  await move(cursor, home(cursor), 900)
}

async function play() {
  const [ana, marco, alex] = cursors as [Cursor, Cursor, Cursor]
  // "Help" comes down on its thread first.
  await wait(2000)
  for (const cursor of cursors) {
    Object.assign(cursor, home(cursor), { ms: 0, shown: true })
    await wait(160)
  }
  await wait(500)
  while (alive) {
    await tilt(ana, -5, 0.86)
    await wait(500)
    await takeStop(marco)
    await wait(400)
    await drag(alex, 52)
    await wait(600)
    await tilt(marco, 4, 0.12)
    await wait(400)
    await bringStop(ana)
    await wait(500)
    await drag(alex, 0)
    await wait(500)
    await tilt(ana, 0, 0.5)
    await wait(1800)
  }
}

onMounted(() => {
  area = layer.value?.closest<HTMLElement>('section') ?? null
  resetMeddle()
  if (!props.still && area) play().catch(() => {})
})
onBeforeUnmount(() => {
  alive = false
  clearTimeout(timer)
  resetMeddle()
})
</script>

<template>
  <div class="cs-stage">
    <ul class="cs-cards">
      <li
        v-for="(request, index) in requests"
        :key="request.kind"
        class="cs-place"
        :style="{ '--cs-tilt': `${floats[index]!.tilt}deg`, '--cs-low': `${floats[index]!.low}px`, '--cs-bob': `${floats[index]!.bob}s`, '--cs-wait': `${200 + index * 110}ms` }"
      >
        <UCard class="cs-card" :ui="{ body: 'p-4 sm:p-5' }">
          <p class="cs-kind">
            <span class="cs-icon"><UIcon :name="request.icon" /></span>
            {{ names[request.kind] }}
            <UBadge v-if="request.paid" class="cs-paid" color="neutral" variant="subtle" size="sm">
              {{ request.paid.amount }} · {{ request.paid.ages }}
            </UBadge>
          </p>
          <p class="cs-title">{{ request.title }}</p>
          <p class="cs-earn">{{ request.earn }}</p>
          <UButton
            color="primary"
            variant="soft"
            size="sm"
            :label="request.action.label"
            trailing-icon="i-lucide-arrow-right"
          />
        </UCard>
      </li>
    </ul>

    <div ref="layer" class="cs-layer" aria-hidden="true">
      <div
        v-for="cursor in cursors"
        :key="cursor.name"
        class="cs-cursor"
        :class="{ 'cs-shown': cursor.shown }"
        :style="{
          transform: `translate(${cursor.x}px, ${cursor.y}px)`,
          transitionDuration: `${cursor.ms}ms, 300ms`,
          '--cs-color': cursor.color,
        }"
      >
        <svg class="cs-arrow" viewBox="0 0 16 18" width="16" height="18">
          <path d="M1.5 1.2v13.6l3.9-3.5 2.6 5.5 2.3-1.1-2.6-5.4h5.4z" />
        </svg>
        <span class="cs-name">{{ cursor.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The site's container: 1216 pixels of content, or the hero less the site's gutters. */
.cs-stage {
  --cs-row: min(1216px, 100cqw - 40px);
}

@container g8 (min-width: 640px) {
  .cs-stage {
    --cs-row: min(1216px, 100cqw - 56px);
  }
}

@container g8 (min-width: 1024px) {
  .cs-stage {
    --cs-row: min(1216px, 100cqw - 64px);
  }
}

/* Three cards across, sharing the container's width, each at its own height and lean. */
.cs-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 56px;
  justify-content: center;
  width: var(--cs-row);
  margin: 0 auto;
  padding: 0 0 28px;
  list-style: none;
  text-align: start;
}

.cs-place {
  padding-top: var(--cs-low);
  animation: cs-arrive 0.6s cubic-bezier(0.23, 1, 0.32, 1) var(--cs-wait) both;
}

.cs-card {
  box-shadow:
    0 22px 40px -24px color-mix(in oklab, var(--ui-primary) 55%, transparent),
    0 2px 6px rgb(15 23 42 / 0.05);
  animation: cs-bob var(--cs-bob) ease-in-out infinite;
  rotate: var(--cs-tilt);
}

@keyframes cs-arrive {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.96);
  }
}

@keyframes cs-bob {
  50% {
    translate: 0 -8px;
  }
}

.cs-kind {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--ui-text-toned);
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
}

.cs-icon {
  display: grid;
  width: 28px;
  height: 28px;
  flex: none;
  place-items: center;
  border-radius: var(--ui-radius);
  background: color-mix(in oklab, var(--ui-primary) 12%, var(--ui-bg));
  color: var(--ui-primary);
  font-size: 16px;
}

.cs-paid {
  margin-inline-start: auto;
}

.cs-title {
  min-height: 44px;
  margin: 14px 0 0;
  color: var(--ui-text-highlighted);
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  text-wrap: balance;
}

.cs-earn {
  margin: 6px 0 14px;
  color: var(--ui-text-muted);
  font-size: 14px;
  line-height: 20px;
}

/* The cursors move over the whole hero, in front of everything, and take no clicks. */
.cs-layer {
  position: absolute;
  z-index: 3;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.cs-cursor {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: flex-start;
  opacity: 0;
  transition-property: transform, opacity;
  transition-timing-function: cubic-bezier(0.77, 0, 0.175, 1), ease;
}

.cs-shown {
  opacity: 1;
}

.cs-arrow {
  flex: none;
  fill: var(--cs-color);
  stroke: var(--ui-bg);
  stroke-linejoin: round;
  stroke-width: 1.2;
  filter: drop-shadow(0 1px 1px rgb(15 23 42 / 0.25));
}

.cs-name {
  margin: 14px 0 0 -2px;
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--cs-color);
  color: var(--ui-bg);
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
}

@container g8 (max-width: 1039px) {
  .cs-cards {
    grid-template-columns: minmax(0, 360px);
    gap: 16px;
  }

  .cs-place {
    padding-top: 0;
  }

  .cs-card {
    rotate: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cs-place,
  .cs-card {
    animation: none;
  }
}
</style>
