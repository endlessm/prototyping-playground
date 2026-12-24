import type { GridMetrics } from './r3-grid'

// What Teach's three stories (v09) share: where on the grid a class can be made. Each teacher makes a class in a free
// place, teaches it, ends it and makes the next one somewhere else, for as long as the hero is open. Several
// teachers do this at once, each in a place of their own.

export const teachLooks = [
  { id: 'pixel', label: 'Pixel people' },
  { id: 'lines', label: 'Dots and lines' },
  { id: 'cards', label: 'Cards and avatars' },
] as const

export type TeachLook = (typeof teachLooks)[number]['id']

export interface Point {
  x: number
  y: number
}

export interface Box extends Point {
  w: number
  h: number
}

export interface Site {
  room: Box
  // A block is the room's unit: it seats one learner, and the gate is one block.
  block: number
  // Where the learners come from: a block of the grid in the row under the room, to its left or its right.
  gate: Box
  gateSide: 'left' | 'right'
}

export const overlap = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
export const grown = (box: Box, by: number): Box => ({ x: box.x - by, y: box.y - by, w: box.w + by * 2, h: box.h + by * 2 })

// A block is the fewest whole cells that hold a learner: one cell of 56 pixels, two of 37 or of 27, three of 17.
export function blockOf(metrics: GridMetrics) {
  return Math.ceil(40 / metrics.cell) * metrics.cell
}

// Everything on the hero a class must keep clear of, in the hero's own coordinates.
export function solidsOf(area: HTMLElement): Box[] {
  const from = area.getBoundingClientRect()
  return [...area.querySelectorAll<HTMLElement>('[data-solid], [role="tablist"]')].map((part) => {
    const box = part.getBoundingClientRect()
    return { x: box.left - from.left, y: box.top - from.top, w: box.width, h: box.height }
  })
}

// All the room a class takes: the room, the teacher's place above it, the gate and the row the learners walk in.
export function footprint({ room, block, gate }: Site): Box {
  const x = Math.min(room.x, gate.x) - 8
  return { x, y: room.y - block, w: Math.max(room.x + room.w, gate.x + gate.w) + 8 - x, h: room.h + block * 2 }
}

// Every place a room of one of the given sizes (in grid cells) can stand: on the grid's lines, clear of the words,
// with room above it for the teacher, a free way down to the walking line at `lane`, and a gate for the learners.
export function sitesFor(metrics: GridMetrics, solids: Box[], sizes: [number, number][], lane: number, bottom: number): Site[] {
  const { width, cell, x0 } = metrics
  const block = blockOf(metrics)
  const edge = width >= 760 ? Math.max(cell, 56) * 1.5 : 6
  const clear = (box: Box) => !solids.some((solid) => overlap(box, solid))
  const sites: Site[] = []
  for (const [cols, rows] of sizes) {
    const w = cols * cell
    const h = rows * cell
    for (let x = x0; x + w <= width - edge; x += cell) {
      if (x < edge) continue
      for (let y = cell; y + h + block <= bottom; y += cell) {
        // The teacher and what they say must fit between the room and the hero's top edge.
        if (y < block * 1.3) continue
        const room = { x, y, w, h }
        const middle = x + w / 2
        // The teacher stands on the room's top wall, with what they say beside them, up and to the right.
        const above = { x: middle - block / 2, y: y - block * 1.3, w: block * 2, h: block * 1.3 }
        const way = { x: middle - 14, y: Math.min(y, lane), w: 28, h: Math.abs(y - lane) }
        if (!clear(grown(room, 10)) || !clear(above) || !clear(way)) continue
        const gates: [Site['gateSide'], Box, Box][] = [
          ['left', { x: x - block * 2, y: y + h, w: block, h: block }, { x: x - block * 2, y: y + h + 2, w: w / 2 + block * 2, h: block - 4 }],
          ['right', { x: x + w + block, y: y + h, w: block, h: block }, { x: middle, y: y + h + 2, w: w / 2 + block * 2, h: block - 4 }],
        ]
        const open = gates.filter(
          ([, gate, path]) => gate.x >= edge - block / 2 && gate.x + block <= width - edge + block / 2 && clear(grown(gate, 4)) && clear(path),
        )
        if (!open.length) continue
        const [gateSide, gate] = open[Math.floor(Math.random() * open.length)]!
        sites.push({ room, block, gate, gateSide })
      }
    }
  }
  return sites
}

// A place away from the teacher's last one, so each class is made somewhere else, and clear of the classes the
// other teachers have going (`busy`).
export function pickSite(sites: Site[], last: Site | null, busy: Box[] = []): Site | null {
  const free = sites.filter((site) => !busy.some((other) => overlap(footprint(site), other)))
  if (!free.length) return null
  const middle = (site: Site) => ({ x: site.room.x + site.room.w / 2, y: site.room.y + site.room.h / 2 })
  const far = last
    ? free.filter((site) => Math.hypot(middle(site).x - middle(last).x, middle(site).y - middle(last).y) > last.block * 6)
    : free
  const pool = far.length ? far : free
  return pool[Math.floor(Math.random() * pool.length)]!
}
