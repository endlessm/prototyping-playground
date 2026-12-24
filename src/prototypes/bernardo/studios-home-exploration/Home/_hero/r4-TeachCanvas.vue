<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { GridMetrics } from './r3-grid'
import { gradientSteps } from './r4-colors'
import { blockOf, footprint, overlap, pickSite, sitesFor, solidsOf, type Point, type Site } from './r4-teach'

// Teach's story drawn over the hero (v09), in two looks that share one plot. Teachers come out of the main action,
// one after the other, and each goes to a free place on the grid, where its cells become a classroom: a square for
// a small class, a rectangle for a larger one. Learners come in through a gate in the grid, the class is taught,
// everyone leaves and the room goes back to being grid. Then that teacher walks on and makes the next class
// somewhere else. Several classes run at once, for as long as the hero is open.
//   pixel: pixel people who walk, walls that draw themselves, learners pouring out of a lit cell.
//   lines: dots that draw their rooms by going round them, and learner dots that fill with colour as they learn.
const props = withDefaults(
  defineProps<{
    look: 'pixel' | 'lines'
    metrics: GridMetrics
    running: boolean
    still: boolean
    // The grid's own ring around a point, when a room is finished.
    ripple: (x: number, y: number, cells?: number) => void
    // How many teachers are at it at once. Fewer where the hero has no room for them all.
    teachers?: number
  }>(),
  { teachers: 3 },
)

const canvas = ref<HTMLCanvasElement>()
const ground = ref<HTMLElement>()

type Phase = 'wait' | 'emerge' | 'hop' | 'walk' | 'build' | 'arrive' | 'teach' | 'cheer' | 'leave' | 'clear'

interface Learner {
  seat: Point
  path: Point[]
  length: number
  delay: number
  // The share of the lesson after which this learner has got it.
  lit: number
  shirt: string
  hair: string
  tone: number
}

// One teacher and the class they have going.
interface Actor {
  index: number
  phase: Phase
  began: number
  lasts: number
  emerged: boolean
  site: Site | null
  // The place kept for the class this teacher is on the way out to make.
  next: Site | null
  at: Point
  route: Point[]
  learners: Learner[]
  hair: string
  tone: number
}

// The person, 7 pixels wide. H hair, S skin, E eye, B top, L legs.
const PERSON = ['..HHH..', '.HHHHH.', '.HSSSH.', '.SESES.', '.SSSSS.', 'BBBBBBB', 'SBBBBBS', '.BBBBB.']
const PERSON_LEGS = { stand: ['.LL.LL.', '.LL.LL.'], a: ['.LL.LL.', '.L...L.'], b: ['..LLL..', '..L.L..'] }
// A learner, 5 pixels wide. C is the top, in the learner's own colour.
const LEARNER = ['.HHH.', '.SSS.', '.SSS.', 'CCCCC', 'CCCCC', '.CCC.']
const LEARNER_LEGS = { stand: ['.L.L.', '.L.L.'], a: ['.L.L.', '.L...'], b: ['.L.L.', '...L.'] }
const SHIRTS = ['rose-500', 'orange-500', 'yellow-500', 'green-500', 'teal-500', 'pink-500', 'purple-500', 'cornflower-500']
const HAIR = ['slate-800', 'amber-700', 'amber-950', 'slate-600']

const NEXT: Record<Phase, Phase> = {
  wait: 'emerge',
  emerge: 'hop',
  hop: 'walk',
  walk: 'build',
  build: 'arrive',
  arrive: 'teach',
  teach: 'cheer',
  cheer: 'leave',
  leave: 'clear',
  clear: 'walk',
}

let context: CanvasRenderingContext2D | null = null
let area: HTMLElement | null = null
let paints: Record<string, string> = {}
let tones: string[] = []
let elapsed = 0
let last = 0
let frameId = 0
let laidWidth = 0
let actors: Actor[] = []

let scale = 1
let block = 56
let lane = 0
let button = { x: 0, y: 0, w: 0 }

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const ease = (value: number) => 1 - (1 - value) ** 3
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount
const lengthOf = (path: Point[]) =>
  path.reduce((sum, point, index) => (index ? sum + Math.hypot(point.x - path[index - 1]!.x, point.y - path[index - 1]!.y) : 0), 0)

// The point `far` pixels along a path.
function along(path: Point[], far: number): Point {
  let left = Math.max(0, far)
  for (let index = 1; index < path.length; index++) {
    const from = path[index - 1]!
    const to = path[index]!
    const length = Math.hypot(to.x - from.x, to.y - from.y)
    if (left <= length && length > 0) return { x: lerp(from.x, to.x, left / length), y: lerp(from.y, to.y, left / length) }
    left -= length
  }
  return path.at(-1)!
}

function colour(name: string) {
  if (!paints[name]) paints[name] = getComputedStyle(canvas.value!).getPropertyValue(`--${name}`).trim() || '#000'
  return paints[name]!
}

const pace = () => (props.look === 'lines' ? 420 : 330) * scale
const stride = () => (props.look === 'lines' ? 300 : 340) * scale
const standOf = (at: Site) => ({ x: at.room.x + at.room.w / 2, y: at.room.y })

function cast() {
  actors = Array.from({ length: Math.max(1, Math.round(props.teachers)) }, (_, index) => ({
    index,
    phase: 'wait' as Phase,
    began: 0,
    // Each teacher leaves the main action a little after the one before.
    lasts: 0.7 + index * 1.5,
    emerged: false,
    site: null,
    next: null,
    at: { x: 0, y: 0 },
    route: [],
    learners: [],
    hair: HAIR[index % HAIR.length]!,
    tone: (index * 2) % 6,
  }))
}

// Where things are on the hero as it is now.
function measure() {
  const part = area?.querySelector<HTMLElement>('[data-part="main"]')
  if (!area || !part || !ground.value || !canvas.value) return
  const from = area.getBoundingClientRect()
  const at = part.getBoundingClientRect()
  button = { x: at.left - from.left, y: at.top - from.top, w: at.width }
  block = blockOf(props.metrics)
  scale = block / 56
  lane = Math.round((ground.value.getBoundingClientRect().top - from.top) / props.metrics.cell) * props.metrics.cell
  paints = {}
  tones = gradientSteps(canvas.value, colour('g7-from'), colour('g7-to'), 6)
}

// A teacher's next classroom: anywhere free on the grid, away from their last one and clear of the others' classes.
// The still picture takes the places nearest the middle, under the words.
function choose(actor: Actor): Site | null {
  if (!area) return null
  const { width, height, cell } = props.metrics
  const per = block / cell
  const sizes: [number, number][] = [
    [2 * per, 2 * per],
    [3 * per, 2 * per],
    [4 * per, 2 * per],
  ]
  const busy = actors
    .filter((other) => other !== actor)
    .flatMap((other) => [other.site, other.next])
    .filter((taken) => taken !== null)
    .map(footprint)
  const sites = sitesFor(props.metrics, solidsOf(area), sizes, lane, height - cell * 1.2).filter((one) => one.room.w <= width - 24)
  if (!props.still) return pickSite(sites, actor.site, busy)
  const far = (one: Site) => Math.hypot(one.room.x + one.room.w / 2 - width / 2, one.room.y - lane) - one.room.w / 8
  const free = sites.filter((one) => !busy.some((other) => overlap(footprint(one), other)))
  return free.sort((a, b) => far(a) - far(b))[0] ?? null
}

function seat(actor: Actor) {
  const { room, gate } = actor.site!
  const door = room.x + room.w / 2
  const walk = room.y + room.h + block * 0.72
  const from = { x: gate.x + block / 2, y: walk }
  const cols = Math.round(room.w / block)
  const rows = Math.round(room.h / block)
  const seats: Point[] = []
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++) seats.push({ x: room.x + (col + 0.5) * block, y: room.y + (row + 0.8 - row * 0.18) * block })
  // Seats fill in a mixed order, so the room fills from everywhere at once.
  const order = seats.map((spot) => ({ spot, key: Math.random() })).sort((a, b) => a.key - b.key)
  actor.learners = order.map(({ spot }, index) => {
    const path = [from, { x: door, y: walk }, { x: door, y: spot.y }, spot]
    return {
      seat: spot,
      path,
      length: lengthOf(path),
      delay: index * 0.11,
      lit: 0.2 + (index / order.length) * 0.7,
      shirt: SHIRTS[Math.floor(Math.random() * SHIRTS.length)]!,
      hair: HAIR[Math.floor(Math.random() * HAIR.length)]!,
      tone: Math.floor(Math.random() * 6),
    }
  })
}

// The room's outline as one path from the teacher's place at the top, clockwise, leaving the door open at the bottom.
function walls(at: Site): Point[][] {
  const { x, y, w, h } = at.room
  const gap = 11 * scale
  const door = x + w / 2
  return [
    [
      { x: door, y },
      { x: x + w, y },
      { x: x + w, y: y + h },
      { x: door + gap, y: y + h },
    ],
    [
      { x: door - gap, y: y + h },
      { x, y: y + h },
      { x, y },
      { x: door, y },
    ],
  ]
}

function stayIn(actor: Actor) {
  Object.assign(actor, { phase: 'wait', emerged: false, lasts: 1 })
}

function enter(actor: Actor, next: Phase) {
  actor.phase = next
  actor.began = elapsed
  if (next === 'emerge') {
    measure()
    // A teacher only comes out with somewhere to go: with no free place, they stay in a little longer.
    actor.next = choose(actor)
    if (!actor.next) return stayIn(actor)
    actor.lasts = 0.55
  } else if (next === 'hop') actor.lasts = 0.45
  else if (next === 'walk') {
    actor.emerged = true
    actor.site = actor.next ?? choose(actor)
    actor.next = null
    // Nowhere free now (the others have the room, or the hero got narrower): back in, to come out again later.
    if (!actor.site) return stayIn(actor)
    const to = standOf(actor.site)
    actor.route = [actor.at, { x: actor.at.x, y: lane }, { x: to.x, y: lane }, to]
    actor.lasts = Math.max(0.3, lengthOf(actor.route) / pace())
  } else if (next === 'build') {
    const { room } = actor.site!
    actor.lasts = props.look === 'lines' ? (2 * (room.w + room.h)) / (pace() * 1.5) : 0.8
  } else if (next === 'arrive') {
    seat(actor)
    const { room } = actor.site!
    props.ripple(room.x + room.w / 2, room.y + room.h / 2, 3)
    actor.lasts = Math.max(...actor.learners.map((one) => one.delay + one.length / stride())) + 0.25
  } else if (next === 'teach') actor.lasts = 3.6
  else if (next === 'cheer') actor.lasts = 0.9
  else if (next === 'leave') actor.lasts = Math.max(...actor.learners.map((one) => one.delay + one.length / stride())) + 0.1
  else if (next === 'clear') actor.lasts = 0.5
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

// How much of the room is there: its walls while it is built, all of it while the class runs, fading when it ends.
function roomState({ phase, lasts }: Actor, time: number) {
  if (phase === 'build') return { drawn: clamp(time / lasts), alpha: 1 }
  if (phase === 'clear') return { drawn: 1, alpha: 1 - clamp(time / lasts) }
  if (phase === 'arrive' || phase === 'teach' || phase === 'cheer' || phase === 'leave') return { drawn: 1, alpha: 1 }
  return { drawn: 0, alpha: 0 }
}

function drawRoom(actor: Actor, time: number) {
  const at = actor.site!
  const { phase, lasts } = actor
  const { drawn, alpha } = roomState(actor, time)
  if (drawn <= 0 || alpha <= 0) return
  const pen = context!
  const { x, y, w, h } = at.room
  const lines = props.look === 'lines'
  const progress = phase === 'teach' ? clamp(time / lasts) : phase === 'cheer' || phase === 'leave' || phase === 'clear' ? 1 : 0

  pen.globalAlpha = (lines ? 0.05 : 0.09) * ease(drawn) * alpha
  pen.fillStyle = colour('g7-from')
  pen.fillRect(x + 1, y + 1, w - 1, h - 1)

  // The pixel walls draw from the top down both sides at once; the dot's line follows the dot round.
  const sides = walls(at)
  const whole = lengthOf(sides[0]!) + lengthOf(sides[1]!)
  pen.globalAlpha = alpha
  pen.strokeStyle = colour('g7-from')
  pen.lineWidth = lines ? 1.5 : 2
  pen.setLineDash(lines ? [6, 5] : [])
  pen.beginPath()
  sides.forEach((side, index) => {
    const length = lengthOf(side)
    const done = lines ? clamp((drawn * whole - (index ? lengthOf(sides[0]!) : 0)) / length) * length : ease(drawn) * length
    if (done <= 0) return
    // The second half of the outline ends at the top: the pixel walls draw it backwards, from the top down.
    const path = lines || index === 0 ? side : [...side].reverse()
    pen.moveTo(path[0]!.x + 0.5, path[0]!.y + 0.5)
    let left = done
    for (let step = 1; step < path.length && left > 0; step++) {
      const from = path[step - 1]!
      const to = path[step]!
      const part = Math.min(1, left / Math.hypot(to.x - from.x, to.y - from.y))
      pen.lineTo(lerp(from.x, to.x, part) + 0.5, lerp(from.y, to.y, part) + 0.5)
      left -= Math.hypot(to.x - from.x, to.y - from.y)
    }
  })
  pen.stroke()
  pen.setLineDash([])

  const inside = clamp((drawn - 0.6) / 0.4)
  if (inside <= 0) return
  if (lines) {
    // A square at each corner, and how many the class holds.
    pen.fillStyle = colour('g7-from')
    pen.globalAlpha = alpha * inside
    for (const [cx, cy] of [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ])
      pen.fillRect(cx! - 2.5, cy! - 2.5, 6, 6)
    pen.font = `600 ${Math.max(10, 11 * scale)}px ${getComputedStyle(canvas.value!).getPropertyValue('--font-heading')}`
    // Above the teacher's dot, which sits on the top wall.
    pen.fillText(`Class of ${Math.round(w / block) * Math.round(h / block)}`, x + 8, y - 18)
  } else {
    // The board under the top wall, and a mark on the floor for each place.
    pen.globalAlpha = alpha * inside
    pen.fillStyle = colour('g7-from')
    pen.fillRect(x + w * 0.25, y + 7 * scale, w * 0.5, Math.max(2, 4 * scale))
    pen.globalAlpha = 0.2 * inside * alpha
    const mark = block * 0.36 * ease(inside)
    for (const { seat: spot } of actor.learners) pen.fillRect(spot.x - mark / 2, spot.y - mark * 0.3, mark, mark * 0.6)
  }

  // The lesson so far, along the top wall.
  if (progress > 0) {
    pen.globalAlpha = alpha
    pen.fillStyle = colour('g7-to')
    pen.fillRect(x, y - 2, w * progress, 4)
  }
}

// The gate a class's learners use: a lit cell for the pixel people, a small ring for the dots.
function drawGate({ phase, lasts, site }: Actor, time: number) {
  const open =
    phase === 'arrive'
      ? clamp(time / 0.3)
      : phase === 'teach' || phase === 'cheer' || phase === 'leave'
        ? 1
        : phase === 'clear'
          ? 1 - clamp(time / lasts)
          : 0
  if (open <= 0 || !site) return
  const pen = context!
  const { gate } = site
  const busy = phase === 'arrive' || phase === 'leave' ? 0.5 + 0.5 * Math.sin(time * 9) : 0
  pen.strokeStyle = colour('g7-to')
  pen.fillStyle = colour('g7-to')
  if (props.look === 'lines') {
    pen.globalAlpha = open * (0.5 + 0.3 * busy)
    pen.lineWidth = 1.5
    pen.beginPath()
    pen.arc(gate.x + block / 2, gate.y + block * 0.72 - 5.5 * scale, (9 + busy * 3) * scale, 0, Math.PI * 2)
    pen.stroke()
  } else {
    pen.globalAlpha = open * (0.22 + 0.16 * busy)
    pen.fillRect(gate.x + 1, gate.y + 1, block - 1, block - 1)
    pen.globalAlpha = open
    pen.lineWidth = 2
    pen.strokeRect(gate.x + 0.5, gate.y + 0.5, block, block)
  }
}

// Where a learner is, and whether still walking.
function whereabouts({ phase }: Actor, one: Learner, time: number) {
  if (phase === 'arrive') {
    const far = (time - one.delay) * stride()
    return far < 0 ? null : { spot: along(one.path, far), moving: far < one.length, fade: clamp(far / 20) }
  }
  if (phase === 'leave') {
    const far = (time - one.delay) * stride()
    if (far >= one.length) return null
    return { spot: along([...one.path].reverse(), Math.max(0, far)), moving: far > 0, fade: clamp((one.length - far) / 24) }
  }
  if (phase === 'teach' || phase === 'cheer') return { spot: one.seat, moving: false, fade: 1 }
  return null
}

function drawLearner(actor: Actor, one: Learner, index: number, time: number) {
  const here = whereabouts(actor, one, time)
  if (!here) return
  const pen = context!
  const { phase, lasts } = actor
  const knows = phase === 'cheer' || phase === 'leave' || (phase === 'teach' && time / lasts >= one.lit)
  const joy = phase === 'cheer' ? Math.abs(Math.sin(time * Math.PI * 2.2 + index)) * 6 * scale : 0
  const { x } = here.spot
  const y = here.spot.y - joy
  pen.globalAlpha = here.fade

  if (props.look === 'lines') {
    const radius = (5.5 + (phase === 'cheer' ? Math.sin(time * 14 + index) * 1.2 : 0)) * scale
    pen.beginPath()
    pen.arc(x, y - radius, radius, 0, Math.PI * 2)
    pen.fillStyle = knows ? tones[one.tone]! : colour('ui-bg')
    pen.fill()
    pen.lineWidth = 2
    pen.strokeStyle = tones[one.tone]!
    pen.stroke()
    return
  }

  const size = Math.max(2, Math.round(4 * scale))
  const legs = here.moving ? (Math.floor(time * 9 + index) % 2 ? 'a' : 'b') : 'stand'
  const top = y - size * (LEARNER.length + 2) - (here.moving && legs === 'a' ? 1 : 0)
  sprite([...LEARNER, ...LEARNER_LEGS[legs]], x - size * 2.5, top, size, {
    H: colour(`color-${one.hair}`),
    S: colour('color-amber-200'),
    C: colour(`color-${one.shirt}`),
    L: colour('color-slate-700'),
  })
  // What they learned: a small square over the head, kept on the way out.
  if (knows) {
    pen.fillStyle = colour('g7-to')
    pen.fillRect(Math.round(x - size), Math.round(top - size * 3), size * 2, size * 2)
  }
}

// Where a teacher is and how they stand. Their feet are at `y`.
function place(actor: Actor, time: number) {
  const { phase, lasts, site } = actor
  const middle = button.x + button.w / 2
  // Each lands a little further from the main action than the one before.
  const land = { x: button.x - (30 + actor.index * 26) * scale, y: lane }
  if (phase === 'wait') return null
  if (phase === 'emerge') {
    // Rising out of the main action: only what is above its top edge shows.
    actor.at = { x: middle, y: button.y }
    return { x: middle, y: button.y + (1 - ease(clamp(time / lasts))) * 54 * scale, legs: 'stand' as const, cut: button.y }
  }
  if (phase === 'hop') {
    const flight = clamp(time / lasts)
    actor.at = land
    return {
      x: lerp(middle, land.x, flight),
      y: lerp(button.y, land.y, flight * flight) - Math.sin(flight * Math.PI) * 30 * scale,
      legs: 'b' as const,
    }
  }
  if (phase === 'walk') {
    actor.at = along(actor.route, time * pace())
    return { ...actor.at, legs: Math.floor(time * 9) % 2 ? ('a' as const) : ('b' as const) }
  }
  if (phase === 'build' && props.look === 'lines' && site) {
    const sides = walls(site)
    const round = lengthOf(sides[0]!) + lengthOf(sides[1]!) + 22 * scale
    return { ...along([...sides[0]!, ...sides[1]!], clamp(time / lasts) * round), legs: 'stand' as const }
  }
  const hop =
    phase === 'cheer' ? Math.abs(Math.sin(time * Math.PI * 2.2)) * 10 * scale : phase === 'teach' ? Math.abs(Math.sin(time * 5)) * 2 * scale : 0
  return { x: actor.at.x, y: actor.at.y - hop, legs: 'stand' as const }
}

function drawTeacher(actor: Actor, time: number) {
  const who = place(actor, time)
  if (!who) return
  const pen = context!
  const { phase, site } = actor
  pen.save()
  pen.globalAlpha = 1
  if ('cut' in who && who.cut !== undefined) {
    pen.beginPath()
    pen.rect(0, 0, props.metrics.width, who.cut)
    pen.clip()
  }
  if (props.look === 'lines') {
    // The dot rides the grid's lines: its middle is on the point.
    const radius = 8 * scale
    const y = who.y
    // The way just walked, as a line behind the dot.
    if (phase === 'walk') {
      const far = time * pace()
      pen.strokeStyle = tones[actor.tone]!
      pen.lineWidth = 2
      pen.globalAlpha = 0.35
      pen.beginPath()
      for (let back = 0; back <= 110; back += 10) {
        const spot = along(actor.route, Math.max(0, far - back))
        pen[back ? 'lineTo' : 'moveTo'](spot.x, spot.y)
      }
      pen.stroke()
    }
    // While teaching, rings go out from the teacher over the room.
    if (phase === 'teach' && site) {
      const { room } = site
      pen.save()
      pen.beginPath()
      pen.rect(room.x, room.y, room.w, room.h)
      pen.clip()
      pen.strokeStyle = colour('g7-to')
      pen.lineWidth = 1.5
      for (let ring = 0; ring < 3; ring++) {
        const out = (time * 0.55 + ring / 3) % 1
        pen.globalAlpha = (1 - out) * 0.5
        pen.beginPath()
        pen.arc(who.x, room.y, out * Math.hypot(room.w / 2, room.h), 0, Math.PI * 2)
        pen.stroke()
      }
      pen.restore()
    }
    pen.globalAlpha = 0.25
    pen.fillStyle = tones[actor.tone]!
    pen.beginPath()
    pen.arc(who.x, y, radius + 5 + Math.sin(time * 4) * 1.5, 0, Math.PI * 2)
    pen.fill()
    pen.globalAlpha = 1
    pen.beginPath()
    pen.arc(who.x, y, radius, 0, Math.PI * 2)
    pen.fill()
    pen.lineWidth = 2.5
    pen.strokeStyle = colour('ui-bg')
    pen.stroke()
  } else {
    const size = Math.max(2, Math.round(5 * scale))
    sprite([...PERSON, ...PERSON_LEGS[who.legs]], who.x - size * 3.5, who.y - size * 10, size, {
      H: colour(`color-${actor.hair}`),
      S: colour('color-amber-200'),
      E: colour('color-slate-900'),
      B: tones[5 - actor.tone]!,
      L: colour('color-slate-700'),
    })
    // While teaching, a speech bubble with three squares that light one after the other.
    if (phase === 'teach') {
      const bx = who.x + size * 4
      const by = who.y - size * 13
      pen.fillStyle = colour('ui-bg')
      pen.strokeStyle = colour('g7-from')
      pen.lineWidth = 1.5
      pen.beginPath()
      pen.rect(bx + 0.5, by + 0.5, size * 7, size * 4)
      pen.fill()
      pen.stroke()
      for (let dot = 0; dot < 3; dot++) {
        pen.globalAlpha = Math.floor(time * 4) % 3 === dot ? 1 : 0.25
        pen.fillStyle = colour('g7-from')
        pen.fillRect(bx + size * (1 + dot * 2), by + size * 1.5, size, size)
      }
    }
  }
  pen.restore()
}

// Rooms first, then everyone in them from the back row forward, then the teachers on top.
function draw() {
  if (!context) return
  context.clearRect(0, 0, props.metrics.width, props.metrics.height)
  const classes = actors.filter((actor) => actor.site)
  for (const actor of classes) {
    drawRoom(actor, elapsed - actor.began)
    drawGate(actor, elapsed - actor.began)
  }
  classes
    .flatMap((actor) => actor.learners.map((one, index) => ({ actor, one, index })))
    .sort((a, b) => a.one.seat.y - b.one.seat.y)
    .forEach(({ actor, one, index }) => drawLearner(actor, one, index, elapsed - actor.began))
  for (const actor of actors) drawTeacher(actor, elapsed - actor.began)
}

function frame(now: number) {
  frameId = requestAnimationFrame(frame)
  elapsed += Math.min((now - last) / 1000, 0.05)
  last = now
  for (const actor of actors) {
    while (elapsed - actor.began >= actor.lasts) {
      if (actor.phase === 'emerge' && area) {
        // The main action swells as a teacher leaves it.
        area.querySelector<HTMLElement>('[data-part="main"]')?.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], {
          duration: 520,
          easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
        })
      }
      if (actor.phase === 'clear') actor.learners = []
      enter(actor, NEXT[actor.phase])
    }
  }
  draw()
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

// Reduced motion: the classes made and taught, under the words.
function drawStill() {
  measure()
  elapsed = 1
  for (const actor of actors) Object.assign(actor, { site: null, next: null, learners: [], emerged: true, phase: 'wait' })
  for (const actor of actors) {
    actor.site = choose(actor)
    if (!actor.site) continue
    actor.at = standOf(actor.site)
    seat(actor)
    Object.assign(actor, { phase: 'teach', began: 0, lasts: 1 })
  }
  draw()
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
  if (props.still) return drawStill()
  // A hero of another width has its words somewhere else: every teacher out already starts a new class.
  if (laidWidth && laidWidth !== width) {
    measure()
    const out = actors.filter((actor) => actor.emerged)
    for (const actor of actors) Object.assign(actor, { site: null, next: null, learners: [] })
    for (const actor of out) actor.at = { x: Math.min(Math.max(actor.at.x, 24), width - 24), y: lane }
    for (const actor of out) enter(actor, 'walk')
  }
  laidWidth = width
  draw()
}

onMounted(() => {
  area = canvas.value?.closest<HTMLElement>('section') ?? null
  cast()
  measure()
  resize()
  if (props.running) start()
})
onBeforeUnmount(stop)

watch(() => props.metrics, resize)
watch(
  () => props.running,
  (running) => (running ? start() : stop()),
)
</script>

<template>
  <div class="tc-stage">
    <canvas
      ref="canvas"
      class="tc-canvas"
      role="img"
      aria-label="Teachers come out of the Start the training button and turn parts of the grid into classrooms. Learners come in, each class is taught and ends, and its teacher makes the next one somewhere else."
    />
    <div ref="ground" class="tc-ground" :style="{ height: `${blockOf(metrics) * 3}px` }" />
  </div>
</template>

<style scoped>
/* The story is drawn over the whole hero, in front of the words: the teachers start at the main action. */
.tc-canvas {
  position: absolute;
  z-index: 2;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
