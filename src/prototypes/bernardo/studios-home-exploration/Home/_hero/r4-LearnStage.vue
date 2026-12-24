<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SkillCard from '../../Intent hero/_intent/SkillCard.vue'
import { origamiSkills } from '../../Intent hero/_intent/origami'
import type { Offer } from '../../Intent hero/_intent/offers'
import Lesson from './r2-v04-Learn.vue'
import type { GridMetrics } from './r3-grid'
import type { PaletteId } from './r2-sprite'

// Learn's stage (v09): the lesson window from the earlier round, and origami skill cards floating around the words.
// The cards are never the same ones in the same places: each visit deals other skills to places found free at that
// moment, clear of the words, and while the hero is open one card at a time leaves and another skill lands.
const props = defineProps<{
  metrics: GridMetrics
  running: boolean
  still: boolean
  ripple: (x: number, y: number, cells?: number) => void
  // The words the headline's changing word becomes: the cards leave room for the longest.
  swap?: string[]
}>()

const step = ref(1)
const palette = ref<PaletteId>('tangerine')
const played = ref(false)

// A card's size: its own unit in pixels, on a hero 1440 wide. The card is 300 × 390 units.
const UNIT = 0.6
const SHOWN = 4
const TURN_MS = 3200

interface Box {
  x: number
  y: number
  w: number
  h: number
}

interface Floating extends Box {
  key: number
  skill: Offer
  tilt: number
  bob: number
}

const stage = ref<HTMLElement>()
const cards = ref<Floating[]>([])
// The skills whose picture has arrived: a card is only dealt with its picture.
const drawn = new Set<string>()
let dealt = 0
let alive = true
let timer: ReturnType<typeof setTimeout> | undefined

// The cards shrink with the hero, and grow a little on a wide one.
const scale = computed(() => Math.max(0.84, Math.min(1.15, props.metrics.width / 1440)))

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]!
const overlap = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
const grown = (box: Box, across: number, down = across): Box => ({
  x: box.x - across,
  y: box.y - down,
  w: box.w + across * 2,
  h: box.h + down * 2,
})

// How much wider the line with the changing word gets on each side when the word is at its longest.
function slack(line: Element) {
  const word = line.querySelector('.ws-word')
  const pen = document.createElement('canvas').getContext('2d')
  if (!word || !pen || !props.swap) return 0
  const style = getComputedStyle(word)
  pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  pen.letterSpacing = style.letterSpacing
  const widest = Math.max(...props.swap.map((text) => pen.measureText(text).width))
  return Math.max(0, widest - word.getBoundingClientRect().width) / 2
}

// What a card must keep off, in the hero's own coordinates: the words, the actions and the menu, with room to
// spare, and the lesson window but for its edges.
function taken(area: HTMLElement) {
  const from = area.getBoundingClientRect()
  const box = (part: Element): Box => {
    const at = part.getBoundingClientRect()
    return { x: at.left - from.left, y: at.top - from.top, w: at.width, h: at.height }
  }
  const solid = [...area.querySelectorAll('[data-solid], [role="tablist"]')].map((part) =>
    grown(box(part), 10 + slack(part), part.closest('h1') ? 0 : 10),
  )
  const frame = area.querySelector('.ls-window')
  if (!frame) return solid
  // A card may lie over the window's two edges (the sidebar, which is only drawn, and the margin), never the lesson.
  return [...solid, grown(box(frame), -96, 12)]
}

// Another skill somewhere free: places are tried at random until one is clear of the words and the other cards.
function deal(): Floating | null {
  const area = stage.value?.closest<HTMLElement>('section')
  const shown = new Set(cards.value.map((card) => card.skill.id))
  const skills = origamiSkills.filter((skill) => drawn.has(skill.id) && !shown.has(skill.id))
  if (!area || !skills.length) return null
  const { width, height } = props.metrics
  const w = 300 * UNIT * scale.value
  const h = 390 * UNIT * scale.value
  const blocked = [...taken(area), ...cards.value.map((card) => grown(card, 24))]
  for (let attempt = 0; attempt < 400; attempt++) {
    // The room is at the hero's two sides: most tries land near an edge, on the side with fewer cards.
    const lefts = cards.value.filter((card) => card.x + w / 2 < width / 2).length
    const left = lefts * 2 === cards.value.length ? Math.random() < 0.5 : lefts * 2 < cards.value.length
    const inset = 8 + Math.random() ** 2 * (width / 3)
    const spot = { x: left ? inset : width - w - inset, y: 14 + Math.random() * (height - h - 130), w, h }
    // A card leans away from the words, more or less, and a leaning card reaches past its own box.
    const lean = spot.x + w / 2 < width / 2 ? -1 : 1
    const tilt = lean * (1.5 + Math.random() * 5) * (Math.random() < 0.2 ? -1 : 1)
    const turn = (Math.abs(tilt) * Math.PI) / 180
    // It also rises and falls by ten pixels as it floats.
    const reach = grown(
      spot,
      (h * Math.sin(turn) + w * Math.cos(turn) - w) / 2 + 2,
      (w * Math.sin(turn) + h * Math.cos(turn) - h) / 2 + 12,
    )
    if (blocked.some((other) => overlap(reach, other))) continue
    return { ...spot, key: dealt++, skill: pick(skills), tilt, bob: 6 + Math.random() * 2.5 }
  }
  return null
}

// Waits, and keeps waiting while the hero is out of sight.
function wait(ms: number) {
  return new Promise<void>((resolve, reject) => {
    const check = () => {
      if (!alive) return reject(new Error('gone'))
      if (!props.running && !props.still) return (timer = setTimeout(check, 300))
      resolve()
    }
    timer = setTimeout(check, ms)
  })
}

async function float() {
  // The words rise in first: the cards are placed around where they come to rest.
  await wait(props.still ? 0 : 650)
  for (let tries = 0; cards.value.length < SHOWN && tries < 24; tries++) {
    const card = deal()
    if (card) cards.value = [...cards.value, card]
    await wait(card ? (props.still ? 0 : 140) : 250)
  }
  if (props.still) return
  while (alive) {
    await wait(TURN_MS)
    // With every place taken, or no free one found, a card leaves first and makes room.
    let card = cards.value.length < SHOWN ? deal() : null
    if (!card && cards.value.length) {
      const leaving = pick(cards.value)
      cards.value = cards.value.filter((other) => other !== leaving)
      await wait(450)
      card = deal()
    }
    if (card) cards.value = [...cards.value, card]
  }
}

// Leaving the stage ends the loop by rejecting its wait: only that is expected.
onMounted(() => {
  for (const skill of origamiSkills) {
    const picture = new Image()
    picture.onload = () => drawn.add(skill.id)
    picture.src = skill.art
  }
})
onMounted(() => float().catch((error) => alive && console.error(error)))
onBeforeUnmount(() => {
  alive = false
  clearTimeout(timer)
})

const rows = [64, 40, 52, 44, 76]
</script>

<template>
  <div ref="stage" class="ls-stage">
    <TransitionGroup tag="div" name="ls-card" class="ls-cards" aria-hidden="true">
      <div
        v-for="card in cards"
        :key="card.key"
        class="ls-spot"
        :style="{
          left: `${card.x}px`,
          top: `${card.y}px`,
          width: `${card.w}px`,
          height: `${card.h}px`,
          '--u': `${UNIT * scale}px`,
          '--ls-tilt': `${card.tilt}deg`,
          '--ls-bob': `${card.bob}s`,
        }"
      >
        <div class="ls-bob">
          <SkillCard :skill="card.skill" tabindex="-1" />
        </div>
      </div>
    </TransitionGroup>

    <div class="ls-window">
      <div class="ls-bar">
        <i /><i /><i />
        <span>Pixel Stitch</span>
      </div>
      <div class="ls-body">
        <div class="ls-side" aria-hidden="true">
          <span class="ls-row ls-row-head" />
          <span
            v-for="(width, index) in rows"
            :key="index"
            class="ls-row"
            :class="{ 'ls-row-on': index === 2 }"
            :style="{ '--ls-wide': `${width}px` }"
          />
        </div>
        <div class="ls-lesson">
          <Lesson v-model:step="step" v-model:palette="palette" v-model:played="played" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The cards float over the whole hero, beside the words and over the window's corners. */
.ls-cards {
  position: absolute;
  z-index: 1;
  inset: 0;
  display: none;
  pointer-events: none;
}

.ls-spot {
  position: absolute;
  pointer-events: auto;
}

.ls-bob {
  width: 100%;
  height: 100%;
  animation: ls-bob var(--ls-bob) ease-in-out infinite;
  rotate: var(--ls-tilt);
}

/* At this size the card's smallest line would be too small to read: it keeps a least size. */
.ls-bob :deep(.domain) {
  font-size: max(8px, calc(var(--u) * 11));
}

.ls-card-enter-active {
  transition:
    opacity 0.5s ease-out,
    transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
}

.ls-card-leave-active {
  transition:
    opacity 0.35s ease-in,
    transform 0.35s ease-in;
}

.ls-card-enter-from {
  opacity: 0;
  transform: translateY(22px) scale(0.9) rotate(-6deg);
}

.ls-card-leave-to {
  opacity: 0;
  transform: translateY(-14px) scale(0.94);
}

@keyframes ls-bob {
  50% {
    rotate: calc(var(--ls-tilt) + 1.5deg);
    translate: 0 -10px;
  }
}

/* The site's container: 1216 pixels of content, or the hero less the site's gutters. */
.ls-stage {
  --ls-row: min(1216px, 100cqw - 40px);
}

@container g9 (min-width: 640px) {
  .ls-stage {
    --ls-row: min(1216px, 100cqw - 56px);
  }
}

@container g9 (min-width: 1024px) {
  .ls-stage {
    --ls-row: min(1216px, 100cqw - 64px);
  }
}

/* The window is as wide as the container, so it lines up with the top bar and the sections under the hero.
   `--g7-row-over` is one pixel on a grid whose lines fall on the container's edges. */
.ls-window {
  width: calc(var(--ls-row) + var(--g7-row-over, 0px));
  max-width: 100%;
  margin: 0 auto 0 calc((100% - var(--ls-row)) / 2);
  overflow: hidden;
  border: 1px solid var(--ui-border-accented);
  border-radius: calc(var(--ui-radius) * 2);
  background: var(--ui-bg);
  box-shadow: 0 24px 48px -28px color-mix(in oklab, var(--ui-primary) 40%, transparent);
  animation: ls-rise 0.6s cubic-bezier(0.23, 1, 0.32, 1) 0.15s both;
}

@keyframes ls-rise {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}

.ls-bar {
  display: flex;
  height: 36px;
  align-items: center;
  gap: 6px;
  padding-inline: 14px;
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-muted);
  font-size: 13px;
  font-weight: 600;
}

.ls-bar i {
  width: 8px;
  height: 8px;
  background: var(--ui-border-accented);
}

.ls-bar span {
  margin-inline-start: 8px;
}

.ls-body {
  display: grid;
}

.ls-side {
  display: none;
  flex-direction: column;
  gap: 22px;
  padding: 28px 24px;
  border-inline-end: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
}

/* The app's sidebar as plain bars: a square for each icon and a bar for each name. */
.ls-row {
  position: relative;
  display: block;
  width: var(--ls-wide);
  height: 8px;
  margin-inline-start: 26px;
  background: var(--ui-border);
}

.ls-row::before {
  position: absolute;
  top: -2px;
  left: -26px;
  width: 12px;
  height: 12px;
  background: inherit;
  content: '';
}

.ls-row-head {
  width: 84px;
  height: 12px;
  margin: 0 0 8px;
}

.ls-row-head::before {
  display: none;
}

.ls-row-on {
  background: var(--ui-border-accented);
}

/* The lesson lays itself out by the room it has, under the name its own styles look for. */
.ls-lesson {
  container: kit-section / inline-size;
  min-width: 0;
  padding: 16px;
  text-align: start;
}

@container g9 (min-width: 900px) {
  .ls-body {
    grid-template-columns: 168px minmax(0, 1fr);
  }

  .ls-side {
    display: flex;
  }

  .ls-lesson {
    padding: 20px 32px 20px 20px;
  }
}

/* Narrower than this there is no room beside the words. */
@container g9 (min-width: 1240px) {
  .ls-cards {
    display: block;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ls-bob,
  .ls-window {
    animation: none;
  }

  .ls-card-enter-active,
  .ls-card-leave-active {
    transition: none;
  }
}
</style>
