import { domains, type DomainId } from '../_kit/tokens'
import aesthetics from './art/aesthetics.webp'
import animation from './art/animation.webp'
import core from './art/core.webp'
import gameFeel from './art/game-feel.webp'
import marketing from './art/marketing.webp'
import music from './art/music.webp'
import narrative from './art/narrative.webp'
import optimization from './art/optimization.webp'
import progression from './art/progression.webp'
import project from './art/project.webp'
import publishing from './art/publishing.webp'
import qa from './art/qa.webp'
import systems from './art/systems.webp'

// Learning Pathways as an orbit: the learner at the centre, the thirteen skills on rings around them, and three
// example routes that leave the centre and pass through a few skills each. Everything is worked out here, in the
// stage's own pixels, so the component only draws.

export const stage = { width: 807, height: 488, cx: 403.5, cy: 262 }

// The rings the skills sit on, and three wider ones that only show at the stage's sides.
export const rings = [62, 116, 170]
export const farRings = [
  { r: 228, opacity: 0.9 },
  { r: 292, opacity: 0.68 },
  { r: 360, opacity: 0.45 },
]

// One lap, in seconds: the routes draw one after another, hold, leave together at `leave`, and start again.
export const lap = { length: 12, leave: 9.5 }

type SkillId =
  | 'narrative'
  | 'aesthetics'
  | 'systems'
  | 'marketing'
  | 'music'
  | 'publishing'
  | 'progression'
  | 'core'
  | 'animation'
  | 'optimization'
  | 'game-feel'
  | 'qa'
  | 'project'

// Each skill's domain, the ring it sits on (0 is the nearest; 3 is the first wide ring) and its angle in degrees,
// clockwise from the right.
const placed: Record<SkillId, { name: string; domain: DomainId; art: string; ring: number; angle: number }> = {
  narrative: { name: 'Narrative & Storytelling', domain: 'game-design', art: narrative, ring: 0, angle: -55 },
  aesthetics: { name: 'Aesthetics & Visual Design', domain: 'art', art: aesthetics, ring: 1, angle: -18 },
  systems: { name: 'Gameplay & Systems Programming', domain: 'engineering', art: systems, ring: 2, angle: 14 },
  marketing: { name: 'Marketing', domain: 'go-to-market', art: marketing, ring: 3, angle: 32 },
  music: { name: 'Music & Sound', domain: 'art', art: music, ring: 0, angle: 65 },
  publishing: { name: 'Publishing & Distribution', domain: 'go-to-market', art: publishing, ring: 1, angle: 105 },
  progression: { name: 'Progression & Motivation', domain: 'game-design', art: progression, ring: 2, angle: 140 },
  core: { name: 'Core Gameplay & Mechanics', domain: 'game-design', art: core, ring: 0, angle: 175 },
  animation: { name: 'Animation & Effects', domain: 'art', art: animation, ring: 1, angle: 205 },
  optimization: { name: 'Optimization & Performance', domain: 'engineering', art: optimization, ring: 2, angle: 230 },
  'game-feel': { name: 'Game Feel & UX', domain: 'game-design', art: gameFeel, ring: 1, angle: -80 },
  qa: { name: 'Quality Assurance & Playtesting', domain: 'management-production', art: qa, ring: 2, angle: 80 },
  project: { name: 'Project & Workflow Management', domain: 'management-production', art: project, ring: 3, angle: 170 },
}

// The three routes and when each draws, in seconds from the lap's start. The next starts just before the last ends.
const routes: { stops: SkillId[]; from: number; to: number }[] = [
  { stops: ['narrative', 'aesthetics', 'systems', 'marketing'], from: 0.5, to: 2.3 },
  { stops: ['music', 'publishing', 'progression'], from: 2.0, to: 3.6 },
  { stops: ['core', 'animation', 'optimization'], from: 3.3, to: 5.1 },
]

type Point = [number, number]

const radii = [...rings, ...farRings.map((ring) => ring.r)]

function place(id: SkillId): Point {
  const { ring, angle } = placed[id]
  const turn = (angle * Math.PI) / 180
  return [stage.cx + radii[ring]! * Math.cos(turn), stage.cy + radii[ring]! * Math.sin(turn)]
}

// A smooth curve through the points (Catmull-Rom), as short straight pieces: `steps` per span.
function curve(points: Point[], steps = 12): Point[][] {
  const padded = [points[0]!, ...points, points.at(-1)!]
  const spans: Point[][] = []
  for (let i = 1; i < padded.length - 2; i++) {
    const [a, b, c, d] = [padded[i - 1]!, padded[i]!, padded[i + 1]!, padded[i + 2]!]
    const span: Point[] = []
    for (let k = 0; k <= steps; k++) {
      const t = k / steps
      const at = (axis: 0 | 1) =>
        0.5 *
        (2 * b[axis] +
          (-a[axis] + c[axis]) * t +
          (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t +
          (-a[axis] + 3 * b[axis] - 3 * c[axis] + d[axis]) * t * t * t)
      span.push([at(0), at(1)])
    }
    spans.push(span)
  }
  return spans
}

const channels = (hex: string) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))

function mix(from: string, to: string, share: number) {
  const [a, b] = [channels(from), channels(to)]
  return `rgb(${a.map((value, i) => Math.round(value + (b[i]! - value) * share)).join(' ')})`
}

// The share of the time at which an ease-in-out line, cubic-bezier(0.45, 0, 0.55, 1), has covered `share` of its
// length, so each piece and each skill answers exactly when the line's tip reaches it.
function timeAt(share: number) {
  let [low, high] = [0, 1]
  for (let i = 0; i < 40; i++) {
    const t = (low + high) / 2
    const covered = 3 * (1 - t) * t * t + t * t * t
    if (covered < share) low = t
    else high = t
  }
  const t = (low + high) / 2
  return 3 * (1 - t) * (1 - t) * t * 0.45 + 3 * (1 - t) * t * t * 0.55 + t * t * t
}

export interface Piece {
  d: string
  color: string
  // When it appears and for how long, in seconds.
  at: number
  for: number
}

// A route's line leaves the centre in a neutral grey and takes each skill's domain colour as it arrives.
const neutral = '#cbd5e1'
const reached: Partial<Record<SkillId, number>> = {}

export const pieces: Piece[] = routes.flatMap((route) => {
  const points = [[stage.cx, stage.cy] as Point, ...route.stops.map(place)]
  const colors = [neutral, ...route.stops.map((id) => domains[placed[id].domain].color)]
  const raw: { from: Point; to: Point; color: string; start: number; end: number }[] = []
  const ends: number[] = []
  let length = 0
  curve(points).forEach((span, index) => {
    for (let k = 0; k < span.length - 1; k++) {
      const [from, to] = [span[k]!, span[k + 1]!]
      const start = length
      length += Math.hypot(to[0] - from[0], to[1] - from[1])
      raw.push({
        from,
        to,
        color: mix(colors[index]!, colors[index + 1]!, (k + 0.5) / (span.length - 1)),
        start,
        end: length,
      })
    }
    ends.push(length)
  })
  const time = (covered: number) => route.from + timeAt(covered / length) * (route.to - route.from)
  // The skill answers a moment before the tip arrives, so the two read as one beat.
  route.stops.forEach((id, index) => (reached[id] = time(ends[index]!) - 0.12))
  return raw.map((piece) => ({
    d: `M${piece.from[0].toFixed(1)} ${piece.from[1].toFixed(1)} L${piece.to[0].toFixed(1)} ${piece.to[1].toFixed(1)}`,
    color: piece.color,
    at: Number(time(piece.start).toFixed(3)),
    for: Number(Math.max(0.02, time(piece.end) - time(piece.start)).toFixed(3)),
  }))
})

export interface OrbitSkill {
  id: string
  name: string
  art: string
  x: number
  y: number
  color: string
  soft: string
  // When a route reaches it, in seconds; null for a skill no route passes.
  at: number | null
}

export const skills: OrbitSkill[] = (Object.keys(placed) as SkillId[]).map((id) => {
  const [x, y] = place(id)
  const domain = domains[placed[id].domain]
  const at = reached[id]
  return {
    id,
    name: placed[id].name,
    art: placed[id].art,
    x: Math.round(x),
    y: Math.round(y),
    color: domain.color,
    soft: domain.soft,
    at: at === undefined ? null : Number(at.toFixed(3)),
  }
})

export const routeCount = routes.length
