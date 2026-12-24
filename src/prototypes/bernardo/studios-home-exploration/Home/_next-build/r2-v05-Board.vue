<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSection } from '../_kit/motion'
import PixelHero from '../_hero/r2-PixelHero.vue'
import {
  aesthetics,
  aiExample,
  pixelStitch,
  quest,
  recognition,
  route as route_,
  routeCaption,
  sidequest,
  subjects,
  toolShots,
} from './r2-content'

// v05's board: five subjects with no frame around them, joined by one route. The page's pixel hero walks it,
// stop by stop (a sidequest, the tools, its XP, the AI note, a pathway), and each cell answers once as it arrives.
// On a desktop every subject holds one picture of the same height on the same row, so the five weigh the same.
// Every cell is always in its finished state; the answer is a moment, so any still is whole. Reduced motion: the
// hero stands at the end of the route. The walk waits off screen and while the board is pointed at or has focus.
const { running, reduced } = useSection()

const order = ['quests', 'tools', 'xp', 'ai', 'pathways'] as const
type Stop = (typeof order)[number]

const board = ref<HTMLElement>()
const measure = ref<SVGPathElement>()
const hero = ref<HTMLElement>()
const route = ref('')
const chevrons = ref<string[]>([])
const at = ref(0)
const hit = ref<Stop | null>(null)
const moving = ref(false)
const facing = ref<'left' | 'right'>('right')
const ready = ref(false)
const hold = ref(false)

let stops: { x: number; y: number; d: number }[] = []
let alive = true
let leg: Animation | undefined
let observer: ResizeObserver | undefined

type Point = [number, number]

// A polyline with its corners rounded (radius r). Returns the path and, for each vertex, the path up to it.
function rounded(points: Point[], r: number) {
  const parts: string[] = [`M${points[0]![0]} ${points[0]![1]}`]
  const upTo: string[] = [parts[0]!]
  for (let i = 1; i < points.length; i++) {
    const v = points[i]!
    const p = points[i - 1]!
    const n = points[i + 1]
    const turns = n && (Math.sign(v[0] - p[0]) !== Math.sign(n[0] - v[0]) || Math.sign(v[1] - p[1]) !== Math.sign(n[1] - v[1]))
    upTo.push([...parts, `L${v[0]} ${v[1]}`].join(' '))
    if (!turns) {
      parts.push(`L${v[0]} ${v[1]}`)
      continue
    }
    const lin = Math.hypot(v[0] - p[0], v[1] - p[1])
    const lout = Math.hypot(n[0] - v[0], n[1] - v[1])
    const k = Math.min(r, lin / 2, lout / 2)
    const a: Point = [v[0] - ((v[0] - p[0]) / lin) * k, v[1] - ((v[1] - p[1]) / lin) * k]
    const c: Point = [v[0] + ((n[0] - v[0]) / lout) * k, v[1] + ((n[1] - v[1]) / lout) * k]
    parts.push(`L${a[0]} ${a[1]} Q${v[0]} ${v[1]} ${c[0]} ${c[1]}`)
  }
  return { d: parts.join(' '), upTo }
}

function layout() {
  const el = board.value
  const m = measure.value
  if (!el || !m) return
  const b = el.getBoundingClientRect()
  const centre = (id: Stop): Point => {
    const r = el.querySelector(`[data-stop="${id}"]`)!.getBoundingClientRect()
    return [Math.round(r.left + r.width / 2 - b.left), Math.round(r.top + r.height / 2 - b.top)]
  }
  const pts = order.map(centre)
  const down = getComputedStyle(el).getPropertyValue('--nb5-route').trim() === 'down'
  let points: Point[]
  let runs: [Point, Point][]
  if (down) {
    // One straight line down the gutter, from the first stop to the last.
    points = pts
    runs = pts.slice(1).map((q, i) => [pts[i]!, q] as [Point, Point])
  } else {
    // Along the top row, down the right edge, back along the bottom row to the pathway.
    const right = Math.round(b.width - 20)
    points = [pts[0]!, pts[1]!, [right, pts[1]![1]], [right, pts[2]![1]], pts[2]!, pts[3]!, pts[4]!]
    runs = [
      [pts[0]!, pts[1]!],
      [
        [right, pts[1]![1]],
        [right, pts[2]![1]],
      ],
      [pts[2]!, pts[3]!],
      [pts[3]!, pts[4]!],
    ]
  }
  const index = down ? [0, 1, 2, 3, 4] : [0, 1, 4, 5, 6]
  const { d, upTo } = rounded(points, 28)
  route.value = d
  // One small chevron halfway along two straight runs, pointing the way the hero walks.
  chevrons.value = runs.map(([p, q]) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
    const u: Point = [(q[0] - p[0]) / len, (q[1] - p[1]) / len]
    const mid: Point = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const tip: Point = [mid[0] + u[0] * 5, mid[1] + u[1] * 5]
    const a: Point = [mid[0] - u[0] * 5 - u[1] * 8, mid[1] - u[1] * 5 + u[0] * 8]
    const c: Point = [mid[0] - u[0] * 5 + u[1] * 8, mid[1] - u[1] * 5 - u[0] * 8]
    return `M${a[0]} ${a[1]} L${tip[0]} ${tip[1]} L${c[0]} ${c[1]}`
  })
  stops = index.map((i, k) => {
    m.setAttribute('d', upTo[i]!)
    return { x: pts[k]![0], y: pts[k]![1], d: i === 0 ? 0 : m.getTotalLength() }
  })
  leg?.cancel()
  moving.value = false
  place(stops[at.value]!.d)
  ready.value = true
}

function place(d: number) {
  if (hero.value) hero.value.style.offsetDistance = `${d}px`
}

const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms))

async function until(ok: () => boolean) {
  while (alive && !ok()) await sleep(200)
}

function arrive(i: number) {
  at.value = i
  hit.value = order[i]!
  setTimeout(() => {
    if (hit.value === order[i]) hit.value = null
  }, 1400)
}

async function walk() {
  while (alive) {
    await until(() => ready.value && running.value && !hold.value && !reduced.value)
    if (!alive) return
    const i = at.value
    if (i === order.length - 1) {
      // At the end: rest, then start again from the sidequest.
      await sleep(2600)
      await until(() => running.value && !hold.value && !reduced.value)
      if (!alive || reduced.value) continue
      hero.value?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' })
      await sleep(320)
      at.value = 0
      place(stops[0]!.d)
      facing.value = 'right'
      hero.value?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' })
      arrive(0)
      await sleep(1800)
      continue
    }
    const from = stops[i]!
    const to = stops[i + 1]!
    facing.value = to.x >= from.x ? 'right' : 'left'
    moving.value = true
    const duration = Math.min(2600, Math.max(900, (to.d - from.d) * 2.2))
    leg = hero.value?.animate([{ offsetDistance: `${from.d}px` }, { offsetDistance: `${to.d}px` }], {
      duration,
      easing: 'cubic-bezier(0.45, 0, 0.25, 1)',
      fill: 'forwards',
    })
    try {
      await leg?.finished
    } catch {
      // A new layout cancelled the leg; it starts again from the stop the hero stands at.
      continue
    }
    place(to.d)
    leg?.cancel()
    moving.value = false
    arrive(i + 1)
    await sleep(1800)
  }
}

// Under reduced motion the hero stands at the end of the route.
watch(
  reduced,
  (still) => {
    if (still) {
      leg?.cancel()
      moving.value = false
      at.value = order.length - 1
      if (stops.length) place(stops[at.value]!.d)
    }
  },
  { immediate: true },
)

onMounted(async () => {
  await nextTick()
  layout()
  observer = new ResizeObserver(() => layout())
  if (board.value) observer.observe(board.value)
  walk()
})

onBeforeUnmount(() => {
  alive = false
  leg?.cancel()
  observer?.disconnect()
})

const heroStyle = computed(() => ({ offsetPath: route.value ? `path('${route.value}')` : 'none' }))
const [melody, patch] = [toolShots[1]!, toolShots[2]!]
const toolNames = toolShots.map((t) => t.name).join(' · ')
// The pathway after Pixel art: Sound is next.
const pathRoute = route_
const next = route_[2]!
// The code line broken where a person would break it, so it can be set large.
const [codeHead, codeTail] = aiExample.code.split(' += ')
// The editor's palette: the page's papers.
const swatches = ['#17181c', '#d3205f', '#9c1145', '#f79bbb', '#f5c02c', '#f58a1f', '#2156d1', '#1f7f3c']
</script>

<template>
  <div
    ref="board"
    class="nb5-board"
    @pointerenter="hold = true"
    @pointerleave="hold = false"
    @focusin="hold = true"
    @focusout="hold = false"
  >
    <!-- Each subject: title, line, one picture of weight, a short caption. On a desktop the four parts sit on rows
         the cells of a row share. -->
    <section class="nb5-cell nb5-quests" :class="{ 'nb5-hit': hit === 'quests' }" aria-labelledby="nb5-quests">
      <h3 id="nb5-quests" class="nb5-title">{{ subjects.quests.title }}</h3>
      <p class="nb5-line">{{ subjects.quests.line }}</p>
      <img :src="quest.banner" :alt="`${quest.name}, the program's cover`" class="nb5-weight nb5-cover" />
      <dl class="nb5-caption nb5-menu">
        <div class="nb5-row">
          <dt>{{ quest.name }}</dt>
          <dd>{{ quest.detail }}</dd>
        </div>
        <div class="nb5-row nb5-side">
          <dt>{{ sidequest.name }}</dt>
          <dd>{{ sidequest.detail }}</dd>
        </div>
      </dl>
      <span class="nb5-stop" data-stop="quests" aria-hidden="true" />
    </section>

    <section class="nb5-cell nb5-tools" :class="{ 'nb5-hit': hit === 'tools' }" aria-labelledby="nb5-tools">
      <h3 id="nb5-tools" class="nb5-title">{{ subjects.tools.title }}</h3>
      <p class="nb5-line">{{ subjects.tools.line }}</p>
      <ul class="nb5-weight nb5-fan">
        <li class="nb5-shot nb5-shot-back-left">
          <img :src="melody.shot" :alt="`${melody.name}, the music editor`" />
        </li>
        <li class="nb5-shot nb5-shot-back-right">
          <img :src="patch.shot" :alt="`${patch.name}, the editor for houses and props`" />
        </li>
        <li class="nb5-shot nb5-shot-front nb5-editor">
          <div
            class="nb5-canvas"
            role="img"
            :aria-label="`Sample: ${pixelStitch.name}'s canvas with the hero drawn on it`"
          >
            <span class="nb5-selection">
              <PixelHero palette="berry" :live="false" class="nb5-ghost" />
            </span>
          </div>
          <ul class="nb5-swatches" aria-hidden="true">
            <li v-for="c in swatches" :key="c" :style="{ background: c }" />
          </ul>
        </li>
      </ul>
      <p class="nb5-caption nb5-tool-names">{{ toolNames }}</p>
      <span class="nb5-stop" data-stop="tools" aria-hidden="true" />
    </section>

    <section class="nb5-cell nb5-xp" :class="{ 'nb5-hit': hit === 'xp' }" aria-labelledby="nb5-xp">
      <h3 id="nb5-xp" class="nb5-title">{{ subjects.xp.title }}</h3>
      <p class="nb5-line">{{ subjects.xp.line }}</p>
      <div class="nb5-weight nb5-reward">
        <img :src="aesthetics.art" :alt="recognition.skill" class="nb5-token" />
        <strong>+{{ recognition.xp }} XP</strong>
      </div>
      <div class="nb5-caption nb5-by">
        <PixelHero palette="berry" :live="false" class="nb5-work" />
        <span>
          Sample work: Pixel hero<br />
          {{ recognition.workshop }}, recognised by the program leader
        </span>
      </div>
      <span class="nb5-stop" data-stop="xp" aria-hidden="true" />
    </section>

    <section class="nb5-cell nb5-ai" :class="{ 'nb5-hit': hit === 'ai' }" aria-labelledby="nb5-ai">
      <h3 id="nb5-ai" class="nb5-title">{{ subjects.ai.title }}</h3>
      <p class="nb5-line">{{ subjects.ai.line }}</p>
      <div class="nb5-weight nb5-code" role="img" :aria-label="`Sample code: ${aiExample.code}`">
        <pre>{{ codeHead }} +=
  {{ codeTail }}</pre>
      </div>
      <p class="nb5-caption nb5-answer">{{ aiExample.disclosed }}</p>
      <span class="nb5-stop" data-stop="ai" aria-hidden="true" />
    </section>

    <section class="nb5-cell nb5-pathways" :class="{ 'nb5-hit': hit === 'pathways' }" aria-labelledby="nb5-pathways">
      <h3 id="nb5-pathways" class="nb5-title">{{ subjects.pathways.title }}</h3>
      <p class="nb5-line">{{ subjects.pathways.line }}</p>
      <img :src="next.art" :alt="next.name" class="nb5-weight nb5-next-art" />
      <div class="nb5-caption nb5-path">
        <ol class="nb5-sequence">
          <li v-for="s in pathRoute" :key="s.id" :class="{ 'nb5-now': s.id === next.id }">{{ s.short }}</li>
        </ol>
        <span class="nb5-path-note">{{ routeCaption }}</span>
      </div>
      <span class="nb5-stop" data-stop="pathways" aria-hidden="true" />
    </section>

    <svg class="nb5-route" aria-hidden="true">
      <path :d="route" class="nb5-route-line" />
      <path v-for="(c, i) in chevrons" :key="i" :d="c" class="nb5-route-line" />
      <path ref="measure" class="nb5-measure" />
    </svg>
    <div ref="hero" class="nb5-hero" :class="{ 'nb5-ready': ready }" :style="heroStyle" aria-hidden="true">
      <PixelHero palette="berry" :live="moving" :look="facing" />
    </div>
  </div>
</template>

<style scoped>
/* No frame and no lines between the subjects: space separates them, the route joins them. Phone and tablet: one
   column, the route down the left gutter. */
.nb5-board {
  --nb5-route: down;
  --nb5-gutter: 40px;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 8px;
}

.nb5-cell {
  position: relative;
  display: grid;
  align-content: start;
  padding: 12px 0 16px var(--nb5-gutter);
}

.nb5-title {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 28px;
}

.nb5-line {
  max-width: 28em;
  margin: 6px 0 0;
  color: var(--k2-text);
  font-size: 16px;
  line-height: 24px;
  text-wrap: pretty;
}

.nb5-weight {
  margin: 14px 0 0;
}

.nb5-caption {
  margin: 10px 0 0;
  color: var(--k2-muted);
  font-size: 14px;
  line-height: 20px;
}

/* Where the hero stops in each cell: a small ring on the route. */
.nb5-stop {
  position: absolute;
  top: 20px;
  left: calc(var(--nb5-gutter) / 2 - 6px - 4px);
  z-index: 1;
  width: 12px;
  height: 12px;
  border: 2px solid #f58a1f;
  border-radius: 50%;
  background: #fff;
}

.nb5-route {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.nb5-route-line {
  fill: none;
  stroke: #f58a1f;
  stroke-width: 2;
}

.nb5-measure {
  fill: none;
  stroke: none;
}

/* The walker: its feet on the route. */
.nb5-hero {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: 36px;
  height: 36px;
  offset-anchor: 50% 92%;
  offset-rotate: 0deg;
  opacity: 0;
  pointer-events: none;
}

.nb5-hero.nb5-ready {
  opacity: 1;
}

.nb5-hero :deep(svg) {
  width: 100%;
  height: 100%;
}

/* Quests: the program's real cover, then the program and a lesson set like a short menu. */
.nb5-cover {
  display: block;
  width: 100%;
  height: 96px;
  border-radius: 8px;
  object-fit: cover;
  object-position: 48% 50%;
}

.nb5-menu {
  display: grid;
}

.nb5-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  column-gap: 12px;
}

.nb5-row dt {
  color: var(--k2-ink);
  font-size: 15px;
  font-weight: 600;
}

.nb5-row dd {
  margin: 0;
  white-space: nowrap;
}

.nb5-side dt {
  transition: color 0.4s var(--k2-ease);
}

.nb5-hit .nb5-side dt {
  color: #8f3600;
}

/* Tools: two real screens fanned behind a Pixel Stitch canvas; they open a little more when the hero comes by. */
.nb5-fan {
  position: relative;
  height: 150px;
  padding: 0;
  list-style: none;
}

.nb5-shot {
  position: absolute;
  top: 18px;
  left: 50%;
  width: 150px;
  margin-left: -75px;
  overflow: hidden;
  border-radius: 8px;
  background: #fff;
  box-shadow:
    0 0 0 1px #17181c14,
    0 12px 28px -14px #17181c4d;
  transition: transform 0.6s var(--k2-ease);
}

.nb5-shot img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
}

.nb5-shot-back-left {
  transform: translateX(-38%) rotate(-7deg);
}

.nb5-shot-back-right {
  transform: translateX(38%) rotate(7deg);
}

.nb5-hit .nb5-shot-back-left {
  transform: translateX(-46%) rotate(-10deg);
}

.nb5-hit .nb5-shot-back-right {
  transform: translateX(46%) rotate(10deg);
}

/* The front card: a canvas and the page's papers as its palette. */
.nb5-editor {
  top: 0;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  width: 150px;
  margin-left: -75px;
  padding: 8px;
}

.nb5-hit .nb5-editor {
  transform: translateY(-6px);
}

.nb5-canvas {
  position: relative;
  display: grid;
  aspect-ratio: 1;
  place-items: center;
  border-radius: 4px;
  background: repeating-conic-gradient(#f3f3f1 0 25%, #fff 0 50%) 0 0 / 12px 12px;
}

/* The hero as drawn, in the middle of the canvas: the walker is the same drawing, out on the route. */
.nb5-selection {
  display: grid;
  width: 62%;
  height: 70%;
  border-radius: 2px;
}

/* The one flat colour: the tools lie on a pale paper, the route running over it. */
.nb5-tools {
  background: #dbe7ff;
  border-radius: 8px;
}

.nb5-tool-names {
  color: #1a439f;
}

.nb5-swatches {
  display: grid;
  grid-template-columns: repeat(2, 10px);
  align-content: start;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nb5-swatches li {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}

/* XP: the skill's own origami piece is the reward, the amount beside it, the work and who recognised it under
   both; the piece hops when the hero arrives. */
.nb5-reward {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nb5-token {
  width: 96px;
  height: 76px;
  flex: none;
  object-fit: contain;
  object-position: left center;
  transition: transform 0.5s var(--k2-ease);
}

.nb5-hit .nb5-token {
  transform: translateY(-10px) rotate(-4deg);
}

.nb5-reward strong {
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 26px;
  letter-spacing: -0.02em;
  line-height: 1;
  white-space: nowrap;
}

.nb5-by {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nb5-work {
  width: 40px;
  height: 40px;
  flex: none;
}

.nb5-ghost {
  width: 100%;
  height: 100%;
  opacity: 1;
}

/* AI: the line of code set large; the sentence under it lights when the hero arrives. */
.nb5-code {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 14px 16px;
  border-radius: 8px;
  background: #f5f5f3;
  color: var(--k2-ink);
}

.nb5-code pre {
  margin: 0;
  font-size: 18px;
  line-height: 26px;
}

.nb5-answer {
  color: var(--k2-ink);
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  transition: transform 0.5s var(--k2-ease);
}

.nb5-hit .nb5-answer {
  transform: translateX(6px);
}

/* Pathways: the next workshop on the example path, large, and the path as one line of names. */
.nb5-next-art {
  width: 112px;
  height: 96px;
  object-fit: contain;
  object-position: left bottom;
  transition: transform 0.5s var(--k2-ease);
}

.nb5-hit .nb5-next-art {
  transform: translateY(-10px);
}

.nb5-path {
  display: grid;
  gap: 2px;
}

.nb5-sequence {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-weight: 600;
}

.nb5-sequence li + li::before {
  content: '→';
  margin: 0 8px;
  color: #17181c4d;
  font-weight: 400;
}

.nb5-sequence .nb5-now {
  color: #1a439f;
}

/* Phone: the line under the title goes where the picture and its caption already say it. */
@container kit-section (max-width: 639px) {
  .nb5-quests .nb5-line,
  .nb5-ai .nb5-line {
    display: none;
  }

  .nb5-tools {
    padding-right: 12px;
  }
}

/* Tablet: still one column and the route down the gutter, each subject's words on the left and its picture and
   caption on the right. */
@container kit-section (min-width: 640px) and (max-width: 1199px) {
  .nb5-board {
    --nb5-gutter: 64px;
    row-gap: 16px;
  }

  .nb5-cell {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    grid-template-rows: auto auto 1fr;
    column-gap: 40px;
    padding: 28px 28px 28px var(--nb5-gutter);
  }

  .nb5-title,
  .nb5-line {
    grid-column: 1;
  }

  .nb5-weight {
    grid-column: 2;
    grid-row: 1 / span 3;
    align-self: center;
    margin: 0;
  }

  .nb5-caption {
    grid-column: 1;
    grid-row: 3;
    align-self: end;
    margin-top: 16px;
  }

  .nb5-stop {
    top: 34px;
  }

  .nb5-cover {
    height: 140px;
  }

  .nb5-fan {
    height: 170px;
  }

  .nb5-shot,
  .nb5-editor {
    width: 180px;
    margin-left: -90px;
  }

  .nb5-token {
    width: 150px;
    height: 120px;
  }

  .nb5-next-art {
    width: 150px;
    height: 130px;
  }

  .nb5-code pre {
    font-size: 22px;
    line-height: 32px;
  }
}

/* Desktop: two rows of three. Each row's cells share four rows (title, line, picture, caption), so their pictures
   stand at one height. The route runs along the foot of each row: right along the top, down the right edge, left
   along the bottom to the pathway. */
@container kit-section (min-width: 1200px) {
  .nb5-board {
    --nb5-route: across;
    --nb5-foot: 104px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: auto auto 232px auto auto auto 200px auto;
    column-gap: 32px;
    row-gap: 0;
  }

  .nb5-cell {
    grid-row: span 4;
    grid-template-rows: subgrid;
    padding: 0 0 var(--nb5-foot);
  }

  .nb5-weight {
    align-self: stretch;
    margin-top: 24px;
  }

  .nb5-caption {
    margin-top: 16px;
  }

  .nb5-quests {
    grid-area: 1 / 1 / span 4;
  }

  /* The paper reaches the foot of the row; its words keep the other cells' rows. */
  .nb5-tools {
    grid-area: 1 / 2 / span 4 / span 2;
    margin-top: -32px;
    padding: 32px 32px var(--nb5-foot);
  }

  .nb5-pathways {
    grid-area: 5 / 1 / span 4;
    padding-top: 56px;
  }

  .nb5-ai {
    grid-area: 5 / 2 / span 4;
    padding-top: 56px;
  }

  .nb5-xp {
    grid-area: 5 / 3 / span 4;
    padding-top: 56px;
    padding-right: 32px;
  }

  .nb5-stop {
    top: auto;
    bottom: calc(var(--nb5-foot) / 2 - 6px);
    left: calc(50% - 6px);
  }

  /* The end of the route: a filled stop under the pathway. */
  .nb5-pathways .nb5-stop {
    bottom: calc(var(--nb5-foot) / 2 - 7px);
    left: calc(50% - 7px);
    width: 14px;
    height: 14px;
    background: #f58a1f;
  }

  .nb5-tool-names {
    margin-top: 12px;
    text-align: center;
  }

  .nb5-cover {
    height: calc(100% - 24px);
  }

  .nb5-fan {
    height: auto;
  }

  .nb5-shot {
    top: 30px;
    width: 268px;
    margin-left: -134px;
  }

  .nb5-shot-back-left {
    transform: translateX(-46%) rotate(-6deg);
  }

  .nb5-shot-back-right {
    transform: translateX(46%) rotate(6deg);
  }

  .nb5-hit .nb5-shot-back-left {
    transform: translateX(-54%) rotate(-9deg);
  }

  .nb5-hit .nb5-shot-back-right {
    transform: translateX(54%) rotate(9deg);
  }

  .nb5-editor {
    top: 0;
    gap: 14px;
    width: 268px;
    margin-left: -134px;
    padding: 14px;
  }

  .nb5-canvas {
    background-size: 16px 16px;
  }

  .nb5-swatches {
    grid-template-columns: repeat(2, 16px);
    gap: 6px;
  }

  .nb5-swatches li {
    width: 16px;
    height: 16px;
  }

  .nb5-hero {
    width: 48px;
    height: 48px;
  }

  .nb5-code {
    padding: 0 28px;
  }

  .nb5-code pre {
    font-size: 26px;
    line-height: 40px;
  }

  .nb5-answer {
    font-size: 17px;
    line-height: 24px;
  }

  .nb5-token {
    width: 200px;
    height: 100%;
    object-position: left bottom;
  }

  .nb5-reward {
    align-items: flex-end;
  }

  .nb5-reward strong {
    padding-bottom: 10px;
    font-size: 30px;
  }

  .nb5-next-art {
    width: 232px;
    height: calc(100% - 24px);
  }

  .nb5-work {
    width: 44px;
    height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb5-shot,
  .nb5-token,
  .nb5-answer,
  .nb5-next-art,
  .nb5-side dt {
    transition: none;
  }
}
</style>
