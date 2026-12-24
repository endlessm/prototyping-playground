<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { GridMetrics } from './r3-grid'

// Teach's stage (v08), a short story drawn over the hero: a person climbs out of the main action, as if they had
// been inside it, hops down and walks along the grid. Behind them its cells become classrooms, squares for small
// ones and rectangles for larger ones. When the last is built a cell opens and learners pour out of it, walk to
// the doors and take their places. It plays once each time Teach opens, and again when the main action is pressed.
const props = defineProps<{
  metrics: GridMetrics
  running: boolean
  still: boolean
  // The grid's own ring around a point, as each classroom is finished.
  ripple: (x: number, y: number, cells?: number) => void
}>()

const canvas = ref<HTMLCanvasElement>()
const ground = ref<HTMLElement>()

interface Point {
  x: number
  y: number
}

interface Room {
  x: number
  y: number
  w: number
  h: number
  door: number
  // When the person reaches it and it starts to draw itself.
  start: number
  rippled: boolean
}

interface Learner {
  path: Point[]
  length: number
  spawn: number
  arrive: number
  shirt: string
  hair: string
}

interface Plan {
  scale: number
  button: { x: number; y: number; w: number }
  rooms: Room[]
  portal: { x: number; y: number; opens: number }
  learners: Learner[]
  // The person's moments: out of the button, the hop down, the walk to the first room, along the rooms, back to
  // the middle. Each is when it starts; `rest` is when the person stands still.
  emerge: number
  hop: number
  land: Point
  first: number
  along: number
  back: number
  rest: number
  far: number
  middle: number
  seated: number
  end: number
}

// The person, 7 pixels wide. H hair, S skin, E eye, B top, L legs.
const PERSON = ['..HHH..', '.HHHHH.', '.HSSSH.', '.SESES.', '.SSSSS.', 'BBBBBBB', 'SBBBBBS', '.BBBBB.']
const PERSON_LEGS = { stand: ['.LL.LL.', '.LL.LL.'], a: ['.LL.LL.', '.L...L.'], b: ['..LLL..', '..L.L..'] }
// A learner, 5 pixels wide. C is the top, in the learner's own colour.
const LEARNER = ['.HHH.', '.SSS.', '.SSS.', 'CCCCC', 'CCCCC', '.CCC.']
const LEARNER_LEGS = { stand: ['.L.L.', '.L.L.'], a: ['.L.L.', '.L...'], b: ['.L.L.', '...L.'] }

const SHIRTS = ['rose-500', 'orange-500', 'yellow-500', 'green-500', 'teal-500', 'pink-500', 'purple-500', 'cornflower-500']
const HAIR = ['slate-800', 'amber-700', 'amber-950', 'slate-600']

const BUILD = 0.6
const EMERGE = 0.55
const HOP = 0.45
// How fast a learner walks, in pixels a second on a 56px grid.
const STRIDE = 340

let context: CanvasRenderingContext2D | null = null
let area: HTMLElement | null = null
let plan: Plan | null = null
let paints: Record<string, string> = {}
let elapsed = 0
let last = 0
let frameId = 0
let settled = false
let bulged = false

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const ease = (value: number) => 1 - (1 - value) ** 3
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount

function colour(name: string) {
  if (!paints[name]) paints[name] = getComputedStyle(canvas.value!).getPropertyValue(`--${name}`).trim() || '#000'
  return paints[name]!
}

// Lays the story out on the grid as it is now: where the main action is, which cells become rooms, and when.
function layout() {
  const part = area?.querySelector<HTMLElement>('[data-part="main"]')
  if (!area || !part || !ground.value) return
  const { width, cell, menuX } = props.metrics
  const scale = cell / 56
  const from = area.getBoundingClientRect()
  const at = part.getBoundingClientRect()
  const button = { x: at.left - from.left, y: at.top - from.top, w: at.width }
  const top = Math.round((ground.value.getBoundingClientRect().top - from.top) / cell) * cell

  // Squares are small classrooms and rectangles larger ones, with a cell between them, centred like the menu.
  const fit = Math.floor((width - 48) / cell)
  const spans = fit >= 19 ? [2, 3, 3, 3, 2] : fit >= 13 ? [2, 3, 3, 2] : [3, 3, 3]
  const total = spans.reduce((sum, span) => sum + span, 0) + spans.length - 1
  let x = menuX + ((13 - total) / 2) * cell

  const pace = 330 * scale
  const land = { x: Math.max(x, button.x - 30 * scale), y: top }
  const emerge = 0.7
  const hop = emerge + EMERGE + 0.25
  const first = hop + HOP
  const along = first + Math.abs(land.x - x) / pace
  const startX = x

  const seats: { room: number; spot: Point }[] = []
  const rooms: Room[] = spans.map((span, index) => {
    const room = { x, y: top, w: span * cell, h: cell * 2, door: x + (span * cell) / 2, start: along + (x - startX) / pace, rippled: false }
    for (let row = 0; row < 2; row++)
      for (let col = 0; col < span; col++)
        seats.push({ room: index, spot: { x: x + (col + 0.5) * cell, y: top + (row === 0 ? 0.8 : 1.62) * cell } })
    x += (span + 1) * cell
    return room
  })
  const far = x - cell
  const back = along + (far - startX) / pace
  const middleRoom = rooms[Math.floor(rooms.length / 2)]!
  const middle = middleRoom.x + middleRoom.w / 2
  const rest = back + (far - middle) / pace
  const built = rooms.at(-1)!.start + BUILD

  // The learners' cell is two cells before the first room, in the row under the rooms, or one where there's no room.
  const portalX = startX - cell * 2 >= 0 ? startX - cell * 2 : startX - cell
  const portal = { x: portalX, y: top + cell * 2, opens: built - 0.1 }
  const lane = portal.y + cell * 0.75

  // Seats fill in a mixed order, so every room gets learners from the start.
  let seed = 11
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const order = seats
    .map((seat) => ({ seat, key: random() }))
    .sort((a, b) => a.key - b.key)
    .map((entry) => entry.seat)
  const stride = STRIDE * scale
  const learners: Learner[] = order.map(({ room, spot }, index) => {
    const door = rooms[room]!.door
    const path = [{ x: portal.x + cell / 2, y: lane }, { x: door, y: lane }, { x: door, y: spot.y }, spot]
    let length = 0
    for (let step = 1; step < path.length; step++) length += Math.hypot(path[step]!.x - path[step - 1]!.x, path[step]!.y - path[step - 1]!.y)
    const spawn = built + 0.35 + index * 0.1
    return {
      path,
      length,
      spawn,
      arrive: spawn + length / stride,
      shirt: SHIRTS[index % SHIRTS.length]!,
      hair: HAIR[(index * 3) % HAIR.length]!,
    }
  })
  const seated = Math.max(...learners.map((learner) => learner.arrive))

  plan = { scale, button, rooms, portal, learners, emerge, hop, land, first, along, back, rest, far, middle, seated, end: seated + 1.4 }
}

function sprite(rows: string[], x: number, y: number, size: number, colours: Record<string, string>) {
  rows.forEach((row, line) =>
    [...row].forEach((mark, column) => {
      if (mark === '.') return
      context!.fillStyle = colours[mark]!
      context!.fillRect(Math.round(x + column * size), Math.round(y + line * size), size, size)
    }),
  )
}

// A room draws its walls clockwise from its top left corner, leaving the door open in the bottom wall, then gets
// its board and a mark on the floor for each place.
function drawRoom(room: Room, time: number) {
  const { cell } = props.metrics
  const scale = plan!.scale
  const done = clamp((time - room.start) / BUILD)
  if (done <= 0) return
  const { x, y, w, h } = room
  const gap = 11 * scale

  context!.globalAlpha = 0.09 * done
  context!.fillStyle = colour('g7-from')
  context!.fillRect(x + 1, y + 1, w - 1, h - 1)

  const walls: [Point, Point][] = [
    [{ x, y }, { x: x + w, y }],
    [{ x: x + w, y }, { x: x + w, y: y + h }],
    [{ x: x + w, y: y + h }, { x: room.door + gap, y: y + h }],
    [{ x: room.door - gap, y: y + h }, { x, y: y + h }],
    [{ x, y: y + h }, { x, y }],
  ]
  let left = ease(done) * (2 * (w + h) - gap * 2)
  context!.globalAlpha = 1
  context!.strokeStyle = colour('g7-from')
  context!.lineWidth = 2
  context!.beginPath()
  for (const [from, to] of walls) {
    if (left <= 0) break
    const length = Math.hypot(to.x - from.x, to.y - from.y)
    const part = Math.min(1, left / length)
    context!.moveTo(from.x + 0.5, from.y + 0.5)
    context!.lineTo(lerp(from.x, to.x, part) + 0.5, lerp(from.y, to.y, part) + 0.5)
    left -= length
  }
  context!.stroke()

  const inside = clamp((done - 0.6) / 0.4)
  if (inside <= 0) return
  context!.globalAlpha = inside
  context!.fillStyle = colour('g7-from')
  context!.fillRect(x + w * 0.25, y + 7 * scale, w * 0.5, Math.max(2, 4 * scale))
  context!.globalAlpha = 0.2 * inside
  const mark = cell * 0.36 * ease(inside)
  for (let row = 0; row < 2; row++)
    for (let col = 0; col * cell < w - 1; col++)
      context!.fillRect(x + (col + 0.5) * cell - mark / 2, y + (row === 0 ? 0.8 : 1.62) * cell - mark * 0.3, mark, mark * 0.6)
}

function drawLearner(learner: Learner, time: number) {
  if (time < learner.spawn) return
  const scale = plan!.scale
  const size = Math.max(2, Math.round(4 * scale))
  const walked = Math.min(learner.length, (time - learner.spawn) * STRIDE * scale)
  let spot = learner.path.at(-1)!
  let left = walked
  for (let step = 1; step < learner.path.length && walked < learner.length; step++) {
    const from = learner.path[step - 1]!
    const to = learner.path[step]!
    const length = Math.hypot(to.x - from.x, to.y - from.y)
    if (left <= length) {
      spot = { x: lerp(from.x, to.x, left / length), y: lerp(from.y, to.y, left / length) }
      break
    }
    left -= length
  }
  const moving = walked < learner.length
  const stride = moving ? (Math.floor(time * 9 + learner.spawn * 5) % 2 ? 'a' : 'b') : 'stand'
  context!.globalAlpha = clamp((time - learner.spawn) / 0.15)
  sprite(
    [...LEARNER, ...LEARNER_LEGS[stride]],
    spot.x - size * 2.5,
    spot.y - size * (LEARNER.length + 2) - (moving && stride === 'a' ? 1 : 0),
    size,
    { H: colour(`color-${learner.hair}`), S: colour('color-amber-200'), C: colour(`color-${learner.shirt}`), L: colour('color-slate-700') },
  )
}

// Where the person is and how they stand. Their feet are at `y`.
function person(time: number) {
  const story = plan!
  const { button, land, scale } = story
  const middle = button.x + button.w / 2
  if (time < story.emerge) return null
  if (time < story.hop) {
    // Rising out of the button: only what is above its top edge shows.
    const out = ease(clamp((time - story.emerge) / EMERGE))
    return { x: middle, y: button.y + (1 - out) * 54 * scale, legs: 'stand' as const, cut: button.y }
  }
  if (time < story.first) {
    const flight = clamp((time - story.hop) / HOP)
    return {
      x: lerp(middle, land.x, flight),
      y: lerp(button.y, land.y, flight * flight) - Math.sin(flight * Math.PI) * 30 * scale,
      legs: 'b' as const,
    }
  }
  const legs = Math.floor(time * 9) % 2 ? ('a' as const) : ('b' as const)
  const firstRoom = story.rooms[0]!.x
  if (time < story.along) return { x: lerp(land.x, firstRoom, (time - story.first) / (story.along - story.first)), y: land.y, legs }
  if (time < story.back) return { x: lerp(firstRoom, story.far, (time - story.along) / (story.back - story.along)), y: land.y, legs }
  if (time < story.rest) return { x: lerp(story.far, story.middle, (time - story.back) / (story.rest - story.back)), y: land.y, legs }
  // Everyone is in: two small jumps.
  const joy = time > story.seated && time < story.seated + 0.9 ? Math.abs(Math.sin((time - story.seated) * Math.PI * 2.2)) * 10 * scale : 0
  return { x: story.middle, y: land.y - joy, legs: 'stand' as const }
}

function draw(time: number) {
  if (!context || !plan) return
  const { width, height, cell } = props.metrics
  context.clearRect(0, 0, width, height)

  for (const room of plan.rooms) drawRoom(room, time)

  // The learners' cell lights up while they come out of it, then rests.
  const open = clamp((time - plan.portal.opens) / 0.3)
  if (open > 0) {
    const busy = time < plan.learners.at(-1)!.spawn + 0.4 ? 0.5 + 0.5 * Math.sin(time * 9) : 0
    context.globalAlpha = open * (0.22 + 0.16 * busy)
    context.fillStyle = colour('g7-to')
    context.fillRect(plan.portal.x + 1, plan.portal.y + 1, cell - 1, cell - 1)
    context.globalAlpha = open
    context.strokeStyle = colour('g7-to')
    context.lineWidth = 2
    context.strokeRect(plan.portal.x + 0.5, plan.portal.y + 0.5, cell, cell)
  }

  for (const learner of [...plan.learners].sort((a, b) => a.path.at(-1)!.y - b.path.at(-1)!.y)) drawLearner(learner, time)

  const who = person(time)
  if (!who) return
  const size = Math.max(2, Math.round(5 * plan.scale))
  context.save()
  context.globalAlpha = 1
  if (who.cut !== undefined) {
    context.beginPath()
    context.rect(0, 0, width, who.cut)
    context.clip()
  }
  sprite([...PERSON, ...PERSON_LEGS[who.legs]], who.x - size * 3.5, who.y - size * 10, size, {
    H: colour('color-slate-800'),
    S: colour('color-amber-200'),
    E: colour('color-slate-900'),
    B: colour('g7-to'),
    L: colour('color-slate-700'),
  })
  context.restore()
}

// What happens off the canvas as the story passes: the button swells as the person comes out, and the grid
// answers each finished room and the learners' cell.
function cues(time: number) {
  if (!plan || !area) return
  if (!bulged && time >= plan.emerge) {
    bulged = true
    area.querySelector<HTMLElement>('[data-part="main"]')?.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], {
      duration: 520,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    })
  }
  for (const room of plan.rooms) {
    if (room.rippled || time < room.start + BUILD) continue
    room.rippled = true
    props.ripple(room.x + room.w / 2, room.y + room.h / 2, 3)
  }
}

function frame(now: number) {
  frameId = requestAnimationFrame(frame)
  elapsed += Math.min((now - last) / 1000, 0.05)
  last = now
  // The words settle (a font arrives) just before the person comes out: the story is laid out once more then.
  if (!settled && elapsed > 0.6) {
    settled = true
    layout()
  }
  cues(elapsed)
  draw(elapsed)
  if (plan && elapsed > plan.end) stop()
}

function start() {
  if (frameId || !context || props.still) return
  last = performance.now()
  frameId = requestAnimationFrame(frame)
}

function stop() {
  cancelAnimationFrame(frameId)
  frameId = 0
}

function replay() {
  elapsed = 0
  settled = false
  bulged = false
  layout()
  if (props.running) start()
}

function resize() {
  const element = canvas.value
  if (!element) return
  const { width, height } = props.metrics
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  context = element.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  layout()
  // Reduced motion, or a story already told: its last picture.
  if (plan && (props.still || elapsed > plan.end)) draw(plan.end)
  else draw(elapsed)
}

function pressed(event: MouseEvent) {
  if (!props.still && (event.target as HTMLElement).closest('[data-part="main"]')) replay()
}

onMounted(() => {
  area = canvas.value?.closest<HTMLElement>('section') ?? null
  resize()
  area?.addEventListener('click', pressed)
  if (props.running) start()
})
onBeforeUnmount(() => {
  stop()
  area?.removeEventListener('click', pressed)
})

watch(() => props.metrics, resize)
watch(
  () => props.running,
  (running) => (running && (!plan || elapsed <= plan.end) ? start() : stop()),
)
</script>

<template>
  <div class="ts-stage">
    <canvas
      ref="canvas"
      class="ts-canvas"
      role="img"
      aria-label="A person climbs out of the Start the training button and turns the grid into classrooms. Learners walk in and fill them."
    />
    <div ref="ground" class="ts-ground" />
  </div>
</template>

<style scoped>
/* The story is drawn over the whole hero, in front of the words: the person starts at the main action. */
.ts-canvas {
  position: absolute;
  z-index: 2;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* Room on the grid for the classrooms: two rows of rooms and the row the learners walk in. */
.ts-ground {
  height: calc(var(--g7-cell) * 3);
}
</style>
