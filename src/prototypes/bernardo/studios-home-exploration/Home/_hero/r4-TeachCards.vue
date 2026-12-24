<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { playbookPages } from './content'
import type { GridMetrics } from './r3-grid'
import { blockOf, footprint, overlap, pickSite, sitesFor, solidsOf, type Box, type Site } from './r4-teach'

// Teach's story told with the app's own parts (v09, the third look). A teacher is an avatar that comes out of the
// main action, a class is a card that opens on the grid with a real session from one of the playbooks, the learners
// are avatars that fly in from a lit cell, and the lesson is a progress bar. When it is full the session is marked
// complete, the card closes and its teacher goes on to open the next one somewhere else. Several teachers do this
// at once, each in a place of their own.
const props = withDefaults(
  defineProps<{
    metrics: GridMetrics
    running: boolean
    still: boolean
    ripple: (x: number, y: number, cells?: number) => void
    // How many teachers are at it at once. Fewer where the hero has no room for them all.
    teachers?: number
  }>(),
  { teachers: 3 },
)

interface Seat {
  initial: string
  here: boolean
  done: boolean
}

interface Session {
  key: number
  box: Box
  program: string
  title: string
  count: string
  seats: Seat[]
  progress: number
  complete: boolean
}

interface Teacher {
  name: string
  x: number
  y: number
  ms: number
  shown: boolean
  site: Site | null
  session: Session | null
  gate: Box | null
}

interface Flight {
  id: number
  fx: number
  fy: number
  tx: number
  ty: number
}

// Sample people: Marco is the system's mentor and Alex its admin.
const NAMES = ['Marco', 'Alex', 'Dana', 'Kofi', 'Lena']
const INITIALS = 'AJMSLKTRNDEC'
const units: Record<string, string> = { workshops: 'Workshop', sessions: 'Session', milestones: 'Milestone' }

const layer = ref<HTMLElement>()
const ground = ref<HTMLElement>()
const cast = reactive<Teacher[]>(
  NAMES.slice(0, Math.max(1, Math.round(props.teachers))).map((name) => ({
    name,
    x: 0,
    y: 0,
    ms: 0,
    shown: false,
    site: null,
    session: null,
    gate: null,
  })),
)
const flights = ref<Flight[]>([])

let area: HTMLElement | null = null
let made = 0
let alive = true
const timers = new Set<ReturnType<typeof setTimeout>>()

// Waits, and keeps waiting while the hero is out of sight.
function wait(ms: number) {
  return new Promise<void>((resolve, reject) => {
    const check = () => {
      if (!alive) return reject(new Error('gone'))
      if (!props.running && !props.still) return later(check, 300)
      resolve()
    }
    later(check, ms)
  })
}

function later(run: () => void, ms: number) {
  const timer = setTimeout(() => {
    timers.delete(timer)
    run()
  }, ms)
  timers.add(timer)
}

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]!

// A teacher's next card: about 280 by 170 pixels in whole cells of the grid, or a narrower one where that doesn't
// fit, clear of the other teachers' cards.
function choose(teacher: Teacher, nearest = false): Site | null {
  if (!area || !ground.value) return null
  const { width, height, cell } = props.metrics
  const from = area.getBoundingClientRect()
  const lane = Math.round((ground.value.getBoundingClientRect().top - from.top) / cell) * cell
  const rows = Math.round(168 / cell)
  const sites = sitesFor(
    props.metrics,
    solidsOf(area),
    [
      [Math.round(280 / cell), rows],
      [Math.round(224 / cell), rows],
    ],
    lane,
    height - cell * 1.2,
  )
  const widest = Math.max(0, ...sites.map((one) => one.room.w))
  const wide = sites.filter((one) => one.room.w === widest)
  const busy = cast.filter((other) => other !== teacher && other.site).map((other) => footprint(other.site!))
  // The wide card where one fits; the narrow one where only it does, as beside the words.
  if (!nearest) return pickSite(wide, teacher.site, busy) ?? pickSite(sites, teacher.site, busy)
  const far = (one: Site) => Math.hypot(one.room.x + one.room.w / 2 - width / 2, one.room.y - lane)
  return wide.filter((one) => !busy.some((other) => overlap(footprint(one), other))).sort((a, b) => far(a) - far(b))[0] ?? null
}

// A session from one of the playbooks, as the card shows it.
function open(at: Site): Session {
  const page = pick(playbookPages)
  const row = pick(page.rows)
  const unit = units[page.unit] ?? 'Session'
  const seats = 4 + Math.floor(Math.random() * 3)
  return {
    key: made++,
    box: at.room,
    program: `${page.level}: ${page.game}`,
    title: row.title,
    count: /^\d/.test(row.lead) ? `${unit} ${row.lead} of ${page.count}` : `${row.lead} ${unit.toLowerCase()}`,
    seats: Array.from({ length: seats }, (_, index) => ({
      initial: INITIALS[(made * 5 + index * 7) % INITIALS.length]!,
      here: false,
      done: false,
    })),
    progress: 0,
    complete: false,
  }
}

async function go(teacher: Teacher, to: { x: number; y: number }, ms: number) {
  teacher.ms = ms
  teacher.x = to.x
  teacher.y = to.y
  await wait(ms)
}

async function teach(teacher: Teacher, index: number) {
  // Each teacher leaves the main action a little after the one before.
  await wait(700 + index * 1300)
  const part = area?.querySelector<HTMLElement>('[data-part="main"]')
  if (!area || !part) return
  const from = area.getBoundingClientRect()
  const at = part.getBoundingClientRect()
  // A teacher only comes out with somewhere to go: with no free place, they stay in a little longer.
  while (!(teacher.site = choose(teacher))) await wait(1000)
  // They come out of the main action, which swells as they leave it.
  Object.assign(teacher, { x: at.left - from.left + at.width / 2, y: at.top - from.top + at.height / 2, ms: 0 })
  await wait(50)
  teacher.shown = true
  part.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], { duration: 520, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' })
  await go(teacher, { x: teacher.x, y: at.top - from.top - 26 }, 450)
  await wait(250)

  while (alive) {
    // With no free place for the next class, they wait where the last one was.
    while (!teacher.site) {
      await wait(1000)
      teacher.site = choose(teacher)
    }
    const { room, gate, block } = teacher.site
    await go(teacher, { x: room.x, y: room.y }, 900)
    teacher.session = open(teacher.site)
    // The card on screen: the reactive one, so what changes on it shows.
    const now = teacher.session
    props.ripple(room.x + room.w / 2, room.y + room.h / 2, 4)
    await wait(600)

    // Learners fly in from a lit cell beside the card, one after the other.
    teacher.gate = gate
    await wait(300)
    for (const [place, seat] of now.seats.entries()) {
      flights.value = [
        ...flights.value,
        { id: made++, fx: gate.x + block / 2, fy: gate.y + block / 2, tx: room.x + 30 + place * 24, ty: room.y + room.h - 58 },
      ]
      await wait(170)
      seat.here = true
    }
    await wait(500)
    teacher.gate = null

    // The lesson: the bar fills, and one learner after another has got it.
    const steps = 30
    for (let step = 1; step <= steps; step++) {
      await wait(110)
      now.progress = (step / steps) * 100
      const got = Math.floor((step / steps) * now.seats.length)
      now.seats.forEach((seat, place) => (seat.done = place < got))
    }
    now.complete = true
    await wait(1500)
    teacher.session = null
    await wait(500)
    teacher.site = choose(teacher)
  }
}

// Reduced motion: the sessions taught, under the words.
function still() {
  for (const teacher of cast) {
    teacher.site = choose(teacher, true)
    if (!teacher.site) continue
    const now = open(teacher.site)
    now.seats.forEach((seat) => Object.assign(seat, { here: true, done: true }))
    Object.assign(now, { progress: 100, complete: true })
    Object.assign(teacher, { session: now, x: teacher.site.room.x, y: teacher.site.room.y, ms: 0, shown: true })
  }
}

onMounted(() => {
  area = layer.value?.closest<HTMLElement>('section') ?? null
  if (props.still) still()
  else cast.forEach((teacher, index) => teach(teacher, index).catch((error) => alive && console.error(error)))
})
onBeforeUnmount(() => {
  alive = false
  for (const timer of timers) clearTimeout(timer)
})
</script>

<template>
  <div class="tk-stage">
    <div ref="layer" class="tk-layer">
      <template v-for="teacher in cast" :key="teacher.name">
        <Transition name="tk-gate">
          <i
            v-if="teacher.gate"
            class="tk-gate"
            :style="{
              left: `${teacher.gate.x}px`,
              top: `${teacher.gate.y}px`,
              width: `${teacher.gate.w + 1}px`,
              height: `${teacher.gate.h + 1}px`,
            }"
          />
        </Transition>

        <Transition name="tk-card">
          <div
            v-if="teacher.session"
            :key="teacher.session.key"
            class="tk-place"
            :style="{
              left: `${teacher.session.box.x}px`,
              top: `${teacher.session.box.y}px`,
              width: `${teacher.session.box.w + 1}px`,
              height: `${teacher.session.box.h + 1}px`,
            }"
          >
            <UCard class="tk-card" :ui="{ body: 'p-4 sm:p-4' }">
              <p class="tk-program">{{ teacher.session.program }}</p>
              <p class="tk-title">{{ teacher.session.title }}</p>
              <div class="tk-seats">
                <TransitionGroup name="tk-seat">
                  <UChip
                    v-for="(seat, index) in teacher.session.seats.filter((one) => one.here)"
                    :key="index"
                    :show="seat.done"
                    color="success"
                    size="sm"
                    inset
                  >
                    <UAvatar :text="seat.initial" size="xs" />
                  </UChip>
                </TransitionGroup>
              </div>
              <div class="tk-lesson">
                <UProgress v-model="teacher.session.progress" size="xs" class="tk-bar" />
                <UBadge
                  v-if="teacher.session.complete"
                  color="success"
                  variant="subtle"
                  size="sm"
                  icon="i-lucide-check"
                  label="Complete"
                />
                <span v-else class="tk-count">{{ teacher.session.count }}</span>
              </div>
            </UCard>
          </div>
        </Transition>
      </template>

      <i
        v-for="flight in flights"
        :key="flight.id"
        class="tk-flight"
        :style="{
          '--tk-fx': `${flight.fx}px`,
          '--tk-fy': `${flight.fy}px`,
          '--tk-tx': `${flight.tx}px`,
          '--tk-ty': `${flight.ty}px`,
        }"
        @animationend="flights = flights.filter((other) => other !== flight)"
      />

      <div
        v-for="teacher in cast"
        :key="teacher.name"
        class="tk-teacher"
        :class="{ 'tk-shown': teacher.shown }"
        :style="{ transform: `translate(${teacher.x}px, ${teacher.y}px)`, transitionDuration: `${teacher.ms}ms, 300ms` }"
      >
        <span class="tk-face"><UAvatar :alt="teacher.name" size="md" /></span>
        <UBadge color="primary" variant="solid" size="sm" :label="teacher.name" />
      </div>
    </div>
    <div
      ref="ground"
      class="tk-ground"
      role="img"
      aria-label="Teachers open classes on the grid. Learners join, each session runs to the end and is marked complete, and its teacher opens the next class somewhere else."
      :style="{ height: `${Math.round(168 / metrics.cell) * metrics.cell + blockOf(metrics)}px` }"
    />
  </div>
</template>

<style scoped>
/* The story is laid over the whole hero, in front of the words. Nothing in it takes clicks. */
.tk-layer {
  position: absolute;
  z-index: 2;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

/* The card fills its cells of the grid, lines included. */
.tk-place {
  position: absolute;
  transform-origin: 0 0;
}

.tk-card {
  width: 100%;
  height: 100%;
  text-align: start;
  box-shadow: 0 22px 40px -24px color-mix(in oklab, var(--ui-primary) 55%, transparent);
}

.tk-card-enter-active {
  transition:
    opacity 0.3s ease-out,
    transform 0.45s cubic-bezier(0.23, 1, 0.32, 1);
}

.tk-card-leave-active {
  transition:
    opacity 0.3s ease-in,
    transform 0.3s ease-in;
}

.tk-card-enter-from {
  opacity: 0;
  transform: scale(0.6);
}

.tk-card-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.97);
}

.tk-program {
  margin: 0;
  color: var(--ui-primary);
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}

.tk-title {
  margin: 2px 0 0;
  overflow: hidden;
  color: var(--ui-text-highlighted);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tk-seats {
  display: flex;
  height: 28px;
  align-items: center;
  gap: 4px;
  margin-top: 14px;
}

.tk-seat-enter-active {
  transition:
    opacity 0.2s ease-out 0.25s,
    scale 0.3s cubic-bezier(0.23, 1, 0.32, 1) 0.25s;
}

.tk-seat-enter-from {
  opacity: 0;
  scale: 0.4;
}

.tk-lesson {
  display: flex;
  height: 20px;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
}

.tk-bar {
  flex: 1;
}

.tk-count {
  flex: none;
  color: var(--ui-text-muted);
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
}

/* The cell the learners come out of. */
.tk-gate {
  position: absolute;
  border: 2px solid var(--g7-to);
  background: color-mix(in oklab, var(--g7-to) 24%, transparent);
  animation: tk-busy 0.7s ease-in-out infinite;
}

.tk-gate-enter-active,
.tk-gate-leave-active {
  transition: opacity 0.3s ease;
}

.tk-gate-enter-from,
.tk-gate-leave-to {
  opacity: 0;
}

@keyframes tk-busy {
  50% {
    background: color-mix(in oklab, var(--g7-to) 40%, transparent);
  }
}

.tk-flight {
  position: absolute;
  top: -8px;
  left: -8px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--g7-to);
  animation: tk-fly 0.42s cubic-bezier(0.77, 0, 0.175, 1) forwards;
}

@keyframes tk-fly {
  from {
    transform: translate(var(--tk-fx), var(--tk-fy));
  }

  to {
    opacity: 0.4;
    transform: translate(var(--tk-tx), var(--tk-ty)) scale(0.6);
  }
}

/* A teacher sits on their card's corner, and travels between cards. */
.tk-teacher {
  position: absolute;
  top: -22px;
  left: -20px;
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0;
  transition-property: transform, opacity;
  transition-timing-function: cubic-bezier(0.77, 0, 0.175, 1), ease;
}

.tk-shown {
  opacity: 1;
}

.tk-face {
  display: flex;
  border-radius: 50%;
  box-shadow:
    0 0 0 2px var(--ui-bg),
    0 0 0 4px var(--ui-primary);
}

@media (prefers-reduced-motion: reduce) {
  .tk-gate {
    animation: none;
  }

  .tk-card-enter-active,
  .tk-card-leave-active,
  .tk-seat-enter-active {
    transition: none;
  }
}
</style>
