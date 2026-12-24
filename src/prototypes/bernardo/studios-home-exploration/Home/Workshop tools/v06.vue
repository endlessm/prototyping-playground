<!-- @studio-id pk0c9ketx7mn89z4 -->
<!-- The bench: every tool's name in one flowing paragraph; pointing at a name puts its real screen, large, on the bench beside it, and the frog from Pixel Stitch moves to it, so one thing still passes from tool to tool. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { useReducedMotion } from '../_kit/motion'
import Frog from '../_workshop-tools/r2-Frog.vue'
import { frogHeight, frogWidth, sampleFrog } from '../_workshop-tools/r2-frog'
import { primary, seeAll, title } from '../_workshop-tools/r2-content'
import { tools, type Tool, type ToolId } from '../_workshop-tools/tools'

const lede = 'Take one frog through every tool, from its first pixel to a game.'

// What the frog gets from each tool, one sentence each. Proposed copy, built on what each tool makes (tools.ts).
const forFrog: Partial<Record<ToolId, string>> = {
  'pixel-stitch': 'Draw your frog one pixel at a time.',
  'melody-loom': 'Give it a croak and a little tune.',
  patchworkshop: 'Build it a house from ready-made parts.',
  'whispering-well': 'Find its story: who, what, when and where.',
  nameforge: 'Give it a name.',
  godot: 'Make it hop, in the engine Threadbare is built in.',
  signposting: 'Map the level it hops through.',
  skillweaver: 'Plan the skills it learns as it grows.',
  backstitch: 'Build its game with your team, in one shared Godot project.',
  endstar: 'Build a world for it with friends, in real time.',
}

// Every tool in the paragraph, in the order a game gets made. Baby Godot has no screen and no link yet.
const shown = tools.filter((tool) => tool.shot)

// Each real screen cropped to its telling part, in the picture's own pixels: [x, y, width]. Every crop is 7:5, the
// bench's shape, so the screen fills the bench edge to edge and the bench never changes size between tools. The
// pale screens start on their own coloured header line, so the bench's top edge (where the frog stands) always shows.
const ratio = 7 / 5
const crops: Partial<Record<ToolId, { size: [number, number]; crop: [number, number, number] }>> = {
  'pixel-stitch': { size: [1600, 1000], crop: [78, 196, 824] },
  'melody-loom': { size: [1600, 1000], crop: [80, 110, 1100] },
  patchworkshop: { size: [1600, 1000], crop: [30, 100, 1180] },
  'whispering-well': { size: [1600, 1000], crop: [470, 99, 656] },
  nameforge: { size: [1600, 1000], crop: [280, 100, 1040] },
  godot: { size: [1600, 1000], crop: [400, 40, 800] },
  signposting: { size: [1600, 1000], crop: [0, 0, 1400] },
  skillweaver: { size: [1600, 1000], crop: [100, 0, 1400] },
  backstitch: { size: [1600, 1000], crop: [200, 40, 1200] },
  endstar: { size: [1222, 469], crop: [565, 0, 657] },
}
function placeShot(tool: Tool) {
  const c = crops[tool.id]
  if (!c) return {}
  const [w] = c.size
  const [x, y, cw] = c.crop
  const ch = cw / ratio
  return { width: `${(w / cw) * 100}%`, left: `${(-x / cw) * 100}%`, top: `${(-y / ch) * 100}%` }
}
const sizeOf = (tool: Tool) => crops[tool.id]?.size ?? [1600, 1000]
const chosenId = ref<ToolId>('pixel-stitch')
const chosen = computed(() => shown.find((tool) => tool.id === chosenId.value)!)
// Changes whenever the screen changes, so the frog's hop plays again.
const hops = ref(0)
const reduced = useReducedMotion()

function show(id: ToolId) {
  if (id === chosenId.value) return
  chosenId.value = id
  hops.value++
}

let tour: ReturnType<typeof setInterval> | undefined
function stopTour() {
  clearInterval(tour)
  tour = undefined
}

function choose(tool: Tool) {
  if (!tool.shot) return
  stopTour()
  show(tool.id)
}

// Arriving by scrolling plays the frog's own trip once, 2.4 s a tool, and settles on the team's game.
const journey: ToolId[] = ['pixel-stitch', 'melody-loom', 'patchworkshop', 'godot', 'backstitch']
const root = ref<HTMLElement>()
const screen = ref<HTMLElement>()
const frogEl = ref<SVGSVGElement>()

// Where the frog sits: on the bench's top edge, feet on the edge. It walks along that edge as the tools go by, from
// the left for the first tool to the right for the last, so its place says how far the game has come. Where the
// screen already shows the frog (Pixel Stitch's own drawing), it steps away.
const frogAt = ref<{ x: number; y: number } | undefined>()
const frogAway = computed(() => chosenId.value === 'pixel-stitch')
function place() {
  const box = root.value?.getBoundingClientRect()
  const shot = screen.value?.getBoundingClientRect()
  const frog = frogEl.value
  if (!box || !shot || !frog) return
  const w = frog.clientWidth
  const h = frog.clientHeight
  const y = shot.top - box.top - h
  let from = shot.left - box.left + 16
  // Clear of the lede's last line when the frog would stand beside it.
  const lede = root.value?.querySelector('.k2-lede')
  if (lede) {
    const range = document.createRange()
    range.selectNodeContents(lede)
    const last = [...range.getClientRects()].at(-1)
    if (last && last.bottom - box.top > y - 8) from = Math.max(from, last.right - box.left + 96)
  }
  const to = shot.right - box.left - w - 16
  const index = Math.max(0, shown.findIndex((tool) => tool.id === chosenId.value) - 1)
  const t = shown.length > 2 ? index / (shown.length - 2) : 0
  frogAt.value = { x: from + Math.max(0, to - from) * t, y }
}
watch(chosenId, () => nextTick(place))

let seen = false
let observer: IntersectionObserver | undefined
let sizer: ResizeObserver | undefined
onMounted(() => {
  place()
  if (root.value) {
    sizer = new ResizeObserver(() => place())
    sizer.observe(root.value)
  }
  if (!root.value) return
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1)
      if (!entry) return
      if (!entry.isIntersecting) return stopTour()
      if (seen || reduced.value) return
      seen = true
      if (entry.boundingClientRect.top < (entry.rootBounds?.height ?? window.innerHeight) * 0.6) return
      let step = 0
      show(journey[0]!)
      tour = setInterval(() => {
        step++
        if (step >= journey.length) return stopTour()
        show(journey[step]!)
      }, 2400)
    },
    { rootMargin: '0px 0px -25% 0px' },
  )
  observer.observe(root.value)
  document.fonts?.ready.then(() => place())
})
onBeforeUnmount(() => {
  observer?.disconnect()
  sizer?.disconnect()
  stopTour()
})

const joiner = (i: number) => (i < tools.length - 2 ? ',' : i === tools.length - 2 ? ' and' : '.')
const label = (tool: Tool) => `${tool.name}: ${tool.makes.charAt(0).toLowerCase()}${tool.makes.slice(1)}.`
</script>

<template>
  <Sheet>
    <div ref="root" class="wt6">
      <Title class="wt6-head" :title="title" :lede="lede" />

      <p class="wt6-names">
        <template v-for="(tool, i) in tools" :key="tool.id">
          <span class="wt6-item"
            ><button
              v-if="tool.shot"
              type="button"
              class="wt6-name"
              :class="{ 'wt6-on': tool.id === chosenId }"
              :aria-pressed="tool.id === chosenId"
              aria-controls="wt6-screen"
              @pointerenter="choose(tool)"
              @focus="choose(tool)"
              @click="choose(tool)"
            >
              {{ tool.name }}</button
            ><span v-else class="wt6-later">{{ tool.name }}<span class="wt6-soon"> (coming soon)</span></span
            >{{ joiner(i) }}</span
          >{{ ' ' }}
        </template>
      </p>

      <div class="wt6-detail" aria-live="polite">
        <p class="wt6-makes">{{ forFrog[chosen.id] }}</p>
        <a :href="chosen.url" target="_blank" rel="noopener" class="wt6-open">
          Open {{ chosen.name }}<UIcon name="i-lucide-arrow-up-right" class="wt6-arrow" aria-hidden="true" />
        </a>
      </div>

      <div class="wt6-actions">
        <Action :label="primary" />
        <Action :label="seeAll.label" kind="ghost" :href="seeAll.href" />
      </div>

      <!-- The bench: the chosen tool's real screen, cropped to its telling part and filling the bench. -->
      <figure id="wt6-screen" class="wt6-bench">
        <div ref="screen" class="wt6-screen">
          <img
            v-for="tool in shown"
            :key="tool.id"
            :src="tool.shot"
            :alt="tool.id === chosenId ? label(tool) : ''"
            :aria-hidden="tool.id === chosenId ? undefined : 'true'"
            class="wt6-shot"
            :class="{ 'wt6-shown': tool.id === chosenId }"
            :style="placeShot(tool)"
            :width="sizeOf(tool)[0]"
            :height="sizeOf(tool)[1]"
            decoding="async"
          />
        </div>
      </figure>

      <!-- The frog from Pixel Stitch, the one thing that travels: it walks along the bench's top edge and hops as it lands. -->
      <div
        class="wt6-perch"
        :class="{ 'wt6-away': frogAway }"
        :style="frogAt ? { transform: `translate(${frogAt.x}px, ${frogAt.y}px)` } : { visibility: 'hidden' }"
        aria-hidden="true"
      >
        <svg
          ref="frogEl"
          :key="hops"
          class="wt6-frog"
          :class="{ 'wt6-hop': hops > 0 }"
          :viewBox="`0 0 ${frogWidth} ${frogHeight}`"
          shape-rendering="crispEdges"
        >
          <Frog :palette="sampleFrog" />
        </svg>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
/* A phone reads top to bottom: the screen, every tool's name right under it, what the frog gets there, then the
   actions. */
.wt6 {
  position: relative;
  display: grid;
  grid-template-areas:
    'head'
    'bench'
    'names'
    'detail'
    'actions';
}

.wt6-head {
  grid-area: head;
}

/* The paragraph of names: one ink for the chosen one, a quieter one for the rest, a pale one for what isn't out. */
.wt6-names {
  grid-area: names;
  margin: 20px 0 0;
  color: #525866;
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 34px;
  word-spacing: 0.12em;
  text-wrap: balance;
}

.wt6-name {
  display: inline;
  padding: 0;
  border-radius: 4px;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  word-spacing: normal;
  text-decoration: underline;
  text-decoration-color: var(--k2-rule);
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
  cursor: pointer;
  transition:
    color 0.2s var(--k2-ease),
    text-decoration-color 0.2s var(--k2-ease);
}

.wt6-name:hover,
.wt6-name:focus-visible {
  text-decoration-color: #52586680;
}

/* Where a pointer can hover, the names rest without lines (hover shows one), so the paragraph reads as words and
   only the chosen name is underlined. A touch screen keeps the hairlines as the only sign they can be tapped. */
@media (hover: hover) {
  .wt6-name {
    text-decoration-color: transparent;
  }
}

.wt6-on,
.wt6-on:hover {
  color: var(--k2-ink);
  text-decoration-thickness: 3px;
  text-decoration-color: currentColor;
}

.wt6-name:focus-visible {
  outline: 2px solid var(--k2-ink);
  outline-offset: 3px;
}

.wt6-item {
  white-space: nowrap;
}

.wt6-later {
  color: #858b96;
  word-spacing: normal;
}

.wt6-soon {
  font-family: var(--font-sans, inherit);
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
}

.wt6-detail {
  display: grid;
  grid-area: detail;
  gap: 8px;
  margin-top: 24px;
}

.wt6-makes {
  min-height: 3em;
  margin: 0;
  color: var(--k2-text);
  font-size: 17px;
  line-height: 1.5;
  text-wrap: pretty;
}

.wt6-open {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 4px;
  min-height: 44px;
  margin-top: -8px;
  color: var(--k2-ink);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: #17181c40;
  text-underline-offset: 5px;
}

.wt6-open:hover {
  text-decoration-color: currentColor;
}

.wt6-open:focus-visible {
  border-radius: 2px;
  outline: 2px solid var(--k2-ink);
  outline-offset: 2px;
}

.wt6-arrow {
  width: 16px;
  height: 16px;
}

.wt6-actions {
  display: grid;
  grid-area: actions;
  gap: 8px;
  margin-top: 28px;
}

.wt6-actions :deep(.k2-action) {
  border-radius: 8px;
}

/* The bench: the real screen, cropped to fill it edge to edge. No panel, no outline: the screen is the picture. */
.wt6-bench {
  position: relative;
  grid-area: bench;
  margin: 72px 0 0;
}

.wt6-screen {
  position: relative;
  aspect-ratio: 7 / 5;
  overflow: hidden;
  border-radius: 8px;
}

.wt6-shot {
  position: absolute;
  max-width: none;
  height: auto;
  opacity: 0;
  transform: scale(1.015);
  transform-origin: center;
  transition:
    opacity 0.36s var(--k2-ease),
    transform 0.5s var(--k2-ease);
}

.wt6-shown {
  opacity: 1;
  transform: none;
}

/* The frog walks along the bench's top edge: placed in script, moved in 420ms. Two screen pixels per drawing pixel
   on a phone, three on a desktop. */
.wt6-perch {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  transition:
    transform 0.42s var(--k2-ease),
    opacity 0.3s var(--k2-ease);
}

.wt6-away {
  opacity: 0;
}

.wt6-frog {
  display: block;
  width: 82px;
  height: auto;
}

.wt6-hop {
  animation: wt6-hop 0.42s cubic-bezier(0.3, 0, 0.3, 1) both;
}

@keyframes wt6-hop {
  45% {
    transform: translateY(-20px);
  }
}

@container kit-section (min-width: 640px) {
  .wt6-names {
    font-size: 34px;
    line-height: 44px;
  }

  .wt6-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .wt6-bench {
    margin-top: 88px;
  }
}

/* Desktop: the paragraph, the frog's line and the actions on the left; the bench on the right, 62% wide, with the
   frog standing on its top edge. */
@container kit-section (min-width: 1024px) {
  .wt6 {
    grid-template-columns: minmax(0, 38fr) minmax(0, 62fr);
    grid-template-rows: auto auto auto 1fr;
    grid-template-areas:
      'head head'
      'names bench'
      'detail bench'
      'actions bench';
    column-gap: 64px;
  }

  .wt6-names {
    margin-top: 48px;
  }

  .wt6-bench {
    align-self: start;
    margin-top: 56px;
  }

  .wt6-frog {
    width: 123px;
  }

  .wt6-detail {
    margin-top: 28px;
  }

  .wt6-makes {
    min-height: 3em;
    font-size: 18px;
  }
}

/* A wide desktop: the names grow, the paragraph still six lines. */
@container kit-section (min-width: 1200px) {
  .wt6-names {
    font-size: 38px;
    line-height: 48px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wt6-name,
  .wt6-shot,
  .wt6-perch {
    transition: none;
  }

  .wt6-hop {
    animation: none;
  }
}
</style>
