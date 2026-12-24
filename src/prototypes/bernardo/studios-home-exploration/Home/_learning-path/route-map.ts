import { domainList, domains, type DomainId } from '../_kit/tokens'
import { lessons, programs, skills, type Piece } from './pieces'

// The Route map's geometry (Learning path v03), with no markup. Every piece is a stop: a domain's skills and
// lessons sit on that domain's line, whole programs on a grey line of their own. Each line runs down, with names to
// the right of its stops. Coordinates are pixels in the map's own box, so the SVG lines and the HTML stops share
// one system. Two layouts: `wide`, the six lines side by side, and `tall`, the six one under the other.
//
// Your line follows the map, never the order of the clicks: line by line from left to right (wide) or from top to
// bottom (tall), and down each line. So it only ever moves on: down a line, or right to the next one. It comes into
// a line's first stop from the left, leaves a line from below its last stop, and goes right in the gap under that
// stop's name. Between two picked stops with others in between it steps aside into a gutter left of the line, so it
// never runs through a stop that isn't picked. Two gutter tracks per line: the outer one brings your line in, the
// inner one carries it down past stops. Nothing ever runs along or across another stretch of it.

export type MapMode = 'wide' | 'tall'

export interface MapStop {
  piece: Piece
  x: number
  y: number
  // The width a stop's label may take, from the left edge of its dot.
  room: number
  // The line a stop sits on, and its place along it.
  group: number
  index: number
  // The dot's radius.
  r: number
  // The stop's own band: its dot and name sit inside it, so the edges are free to cross.
  top: number
  bottom: number
}

export interface MapLine {
  id: DomainId | 'program'
  label: string
  color: string
  d: string
}

type Point = [number, number]

interface Column {
  left: number
  right: number
  outer: number
  inner: number
  stops: MapStop[]
}

export interface MapLayout {
  mode: MapMode
  width: number
  height: number
  stops: MapStop[]
  lines: MapLine[]
  heads: { id: DomainId | 'program'; label: string; ink: string; x: number; y: number; width: number }[]
  columns: Column[]
}

// Skills and lessons alternate along a line, so every line mixes big and small stops.
function lineOf(domain: DomainId): Piece[] {
  const own = skills.filter((piece) => piece.domain === domain)
  const short = lessons.filter((piece) => piece.domain === domain)
  const out: Piece[] = []
  for (let i = 0; i < Math.max(own.length, short.length); i++) {
    if (own[i]) out.push(own[i]!)
    if (short[i]) out.push(short[i]!)
  }
  return out
}

export const mapLines = domainList.map((domain) => ({ ...domain, pieces: lineOf(domain.id) }))

const programColor = '#94a3b8'

const groups = [
  ...mapLines.map((line) => ({
    id: line.id as DomainId | 'program',
    label: line.label,
    color: line.color,
    ink: line.ink,
    pieces: line.pieces,
  })),
  { id: 'program' as const, label: 'Whole programs', color: programColor, ink: '#475569', pieces: programs },
]

// Where a piece sits in the map's order: its line, then its place along it. The same at every width.
const rank = new Map<string, number>()
groups.forEach((group, g) => group.pieces.forEach((piece, i) => rank.set(piece.id, g * 100 + i)))

export function inMapOrder<T extends { id: string }>(pieces: T[]): T[] {
  return [...pieces].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0))
}

// A wide map needs this much room (the board's width) for six lines side by side with readable names.
export const wideFrom = 1120

export function layoutMap(width: number, mode: MapMode): MapLayout {
  return mode === 'wide' ? wide(width) : tall(width)
}

const radiusOf = (piece: Piece) => (piece.kind === 'lesson' ? 12 : 24)

function wide(width: number): MapLayout {
  // Whole programs share the last column with Management & Production, the shortest line, so the map has no empty
  // corner: five columns, each about as tall as the next.
  const count = groups.length - 1
  const column = width / count
  const head = 60
  const groupGap = 36
  const stops: MapStop[] = []
  const lines: MapLine[] = []
  const heads: MapLayout['heads'] = []
  const columns: Column[] = []
  let height = 0
  groups.forEach((group, g) => {
    const c = Math.min(g, count - 1)
    const left = c * column
    const x = left + 56
    const below = g > c ? columns[c]! : undefined
    let y = below ? below.stops.at(-1)!.bottom + groupGap : 0
    heads.push({ id: group.id, label: group.label, ink: group.ink, x: left + 32, y: y + 4, width: column - 36 })
    y += head
    const own: MapStop[] = []
    group.pieces.forEach((piece, index) => {
      const size = piece.kind === 'lesson' ? 84 : 96
      own.push({ piece, x, y: y + size / 2, room: column - 60, group: g, index, r: radiusOf(piece), top: y, bottom: y + size })
      y += size
    })
    stops.push(...own)
    if (below) below.stops.push(...own)
    else columns.push({ left, right: left + column, outer: left + 6, inner: left + 18, stops: own })
    // A line runs from its first stop to its last, so nothing sticks out past the end stops.
    lines.push({ id: group.id, label: group.label, color: group.color, d: `M ${x} ${own[0]!.y} V ${own.at(-1)!.y}` })
    height = Math.max(height, y + 20)
  })
  return { mode: 'wide', width, height, stops, lines, heads, columns }
}

function tall(width: number): MapLayout {
  const x = 74
  const head = 44
  const groupGap = 28
  const stops: MapStop[] = []
  const lines: MapLine[] = []
  const heads: MapLayout['heads'] = []
  let y = 8
  groups.forEach((group, g) => {
    heads.push({ id: group.id, label: group.label, ink: group.ink, x: 52, y, width: width - 52 })
    y += head
    const own: MapStop[] = []
    group.pieces.forEach((piece, index) => {
      const size = piece.kind === 'lesson' ? 58 : 76
      own.push({ piece, x, y: y + size / 2, room: width - x - 12, group: g, index, r: radiusOf(piece), top: y, bottom: y + size })
      y += size
    })
    y += groupGap
    stops.push(...own)
    lines.push({ id: group.id, label: group.label, color: group.color, d: `M ${x} ${own[0]!.y} V ${own.at(-1)!.y}` })
  })
  // One column holds every line: your line only ever moves down it.
  return {
    mode: 'tall',
    width,
    height: y,
    stops,
    lines,
    heads,
    columns: [{ left: 0, right: width, outer: 18, inner: 30, stops }],
  }
}

// One way through the picked stops: each line's stops down or up it (`ways`, one per line that has any), lines from
// left to right. Returns the corners, the stops in the order met, and how often the line turns back on itself
// vertically (down, then up, or the other way), which is what a good choice of ways keeps to the fewest.
function walk(layout: MapLayout, picked: Set<string>, ways: number[]) {
  const points: Point[] = []
  const order: MapStop[] = []
  // How far past a dot your line runs along its line before it steps into the gutter.
  const reach = (stop: MapStop) => stop.r + 10
  let heading = 0
  let turns = 0
  let climb = 0
  const go = (x: number, y: number) => {
    const from = points.at(-1)
    if (from) {
      const dy = Math.sign(y - from[1])
      if (dy) {
        if (heading && dy !== heading) turns++
        heading = dy
        climb += Math.abs(y - from[1])
      }
    }
    points.push([x, y])
  }
  const columns = layout.columns.map((column) => ({ column, own: column.stops.filter((stop) => picked.has(stop.piece.id)) }))
  const lastColumn = columns.findLastIndex((c) => c.own.length)
  let way = 0
  columns.forEach(({ column, own }, c) => {
    if (c > lastColumn) return
    if (!own.length) {
      // A line with nothing picked, on the way to one further right: cross it in a gap between two names, the next gap
      // the way your line is already heading when it can.
      if (!points.length) return
      const y = points.at(-1)![1]
      if (y <= column.stops[0]!.top || y >= column.stops.at(-1)!.bottom) return
      const edges = [column.stops[0]!.top, ...column.stops.map((stop) => stop.bottom)]
      const ahead = edges.filter((e) => (heading >= 0 ? e >= y : e <= y)).sort((a, b) => Math.abs(a - y) - Math.abs(b - y))[0]
      const near = ahead ?? edges.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a))
      if (near !== y) {
        go(column.outer, y)
        go(column.outer, near)
      }
      return
    }
    const d = ways[way++]!
    const run = d > 0 ? own : [...own].reverse()
    run.forEach((stop, i) => {
      if (!points.length) go(stop.x, stop.y)
      else if (i === 0) {
        // Into a line's first stop: along the gap from the left, up or down the outer track, then in from the left.
        const y = points.at(-1)![1]
        go(column.outer, y)
        go(column.outer, stop.y)
        go(stop.x, stop.y)
      } else {
        const prev = run[i - 1]!
        const next = prev.group === stop.group && Math.abs(prev.index - stop.index) === 1
        if (next) go(stop.x, stop.y)
        else {
          // Past stops that aren't picked: step aside into the inner track and back.
          const out = prev.y + d * reach(prev)
          const into = stop.y - d * reach(stop)
          go(prev.x, out)
          go(column.inner, out)
          go(column.inner, into)
          go(stop.x, into)
          go(stop.x, stop.y)
        }
      }
      order.push(stop)
    })
    // Out of a line toward the next one: on along it the way it was going, into the gap above or below the last name.
    if (c < lastColumn) {
      const end = run.at(-1)!
      go(end.x, d > 0 ? end.bottom : end.top)
    }
  })
  return { points, order, turns, climb }
}

// Your line through the picked stops. Lines are met from left to right (wide) or top to bottom (tall); on a wide map
// each line is run down or up, whichever way keeps your line from turning back on itself.
export function routeLine(layout: MapLayout, pickedIds: string[]) {
  const picked = new Set(pickedIds)
  const used = layout.columns.filter((column) => column.stops.some((stop) => picked.has(stop.piece.id)))
  const lines = used.length
  if (layout.mode === 'tall' || lines === 0) return walk(layout, picked, Array(lines).fill(1))
  // A column holding two lines with stops picked on both is run down, so the lines stay in the map's order.
  const downOnly = used.map((column) => new Set(column.stops.filter((stop) => picked.has(stop.piece.id)).map((stop) => stop.group)).size > 1)
  let best: ReturnType<typeof walk> | undefined
  for (let mask = 0; mask < 1 << lines; mask++) {
    if (downOnly.some((only, i) => only && mask & (1 << i))) continue
    const ways = Array.from({ length: lines }, (_, i) => (mask & (1 << i) ? -1 : 1))
    const tried = walk(layout, picked, ways)
    if (!best || tried.turns < best.turns || (tried.turns === best.turns && tried.climb < best.climb)) best = tried
  }
  return best!
}

// The picked pieces' ids in the order your line meets them: the order of the numbers and the ticket.
export function lineOrder(layout: MapLayout, pickedIds: string[]) {
  return routeLine(layout, pickedIds).order.map((stop) => stop.piece.id)
}

// Small arrows along your line, one in the middle of each straight stretch long enough to hold one, pointing the way
// it travels. Angles in degrees, 0 pointing right.
export function lineMarks(layout: MapLayout, pickedIds: string[], least = 64) {
  const { points } = routeLine(layout, pickedIds)
  const marks: { x: number; y: number; angle: number }[] = []
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1]!
    const [bx, by] = points[i]!
    if (Math.hypot(bx - ax, by - ay) < least) continue
    marks.push({ x: (ax + bx) / 2, y: (ay + by) / 2, angle: (Math.atan2(by - ay, bx - ax) * 180) / Math.PI })
  }
  return marks
}

// Which side of the first and last stops your line uses, so the Start and Finish tags can sit on the other side. Your
// line leaves its first stop up or down, and comes into its last one from above, below or the left.
export function endSides(layout: MapLayout, pickedIds: string[]) {
  const { points } = routeLine(layout, pickedIds)
  if (points.length < 2) return { start: 'down', finish: 'up' } as const
  const [a, b] = [points[0]!, points[1]!]
  const [p, l] = [points.at(-2)!, points.at(-1)!]
  return {
    start: b[1] < a[1] ? ('up' as const) : ('down' as const),
    finish: p[1] > l[1] ? ('down' as const) : p[1] < l[1] ? ('up' as const) : ('left' as const),
  }
}

// Your line, with its corners rounded. Corners at a stop stay sharp, so it always runs through the stop's centre.
export function drawLine(layout: MapLayout, pickedIds: string[], radius = 9): string {
  const { points } = routeLine(layout, pickedIds)
  if (!points.length) return ''
  const centres = new Set(layout.stops.filter((stop) => pickedIds.includes(stop.piece.id)).map((stop) => `${stop.x},${stop.y}`))
  return roundCorners(points, radius, centres)
}

function roundCorners(raw: Point[], radius: number, sharp: Set<string>): string {
  const same = (a: Point, b: Point) => a[0] === b[0] && a[1] === b[1]
  // Drop repeated points and the middle of straight runs that keep going the same way: only turns remain.
  let points = raw.filter((p, i) => i === 0 || !same(p, raw[i - 1]!))
  points = points.filter((p, i) => {
    if (i === 0 || i === points.length - 1 || sharp.has(`${p[0]},${p[1]}`)) return true
    const [a, b] = [points[i - 1]!, points[i + 1]!]
    const straight = (a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1])
    const onward = (p[0] - a[0]) * (b[0] - p[0]) + (p[1] - a[1]) * (b[1] - p[1]) > 0
    return !(straight && onward)
  })
  if (points.length === 1) {
    const [x, y] = points[0]!
    return `M ${x} ${y} h 0.01`
  }
  let d = `M ${points[0]![0]} ${points[0]![1]}`
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]!
    const [cx, cy] = points[i]!
    const [nx, ny] = points[i + 1]!
    const turn = (cx - px) * (ny - cy) - (cy - py) * (nx - cx) !== 0
    if (!turn || sharp.has(`${cx},${cy}`)) {
      d += ` L ${cx} ${cy}`
      continue
    }
    const inLength = Math.hypot(cx - px, cy - py)
    const outLength = Math.hypot(nx - cx, ny - cy)
    const r = Math.min(radius, inLength / 2, outLength / 2)
    const before = [cx - ((cx - px) / inLength) * r, cy - ((cy - py) / inLength) * r]
    const after = [cx + ((nx - cx) / outLength) * r, cy + ((ny - cy) / outLength) * r]
    d += ` L ${before[0]} ${before[1]} Q ${cx} ${cy} ${after[0]} ${after[1]}`
  }
  const end = points[points.length - 1]!
  return `${d} L ${end[0]} ${end[1]}`
}

export const toneOf = (piece: Piece) =>
  piece.domain
    ? { color: domains[piece.domain].color, ink: domains[piece.domain].ink, soft: domains[piece.domain].soft }
    : { color: programColor, ink: '#475569', soft: '#f1f5f9' }
