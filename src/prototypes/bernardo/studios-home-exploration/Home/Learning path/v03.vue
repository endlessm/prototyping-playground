<!-- @studio-id manwqgzn45h558sv -->
<!-- Route map: every piece is a stop on a map of upright lines, one color per domain and a gray one for whole programs. Your line joins the stops you pick in the map's own order, line by line, never in the order you tapped them; the ticket adds up the time. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import KitAction from '../_kit/KitAction.vue'
import { createAccount } from '../_kit/actions'
import { useReducedMotion } from '../_kit/motion'
import { domains } from '../_kit/tokens'
import { kindLabel, type Piece } from '../_learning-path/pieces'
import { createPath, formatTime, speakTime } from '../_learning-path/path'
import { drawLine, endSides, inMapOrder, layoutMap, lineMarks, lineOrder, mapLines, toneOf, wideFrom } from '../_learning-path/route-map'

// A short line to start from, so the map shows its idea before anyone touches it.
const path = createPath(['core', 'q2', 'systems'])
const reduced = useReducedMotion()
const said = ref('')

const board = ref<HTMLElement>()
const map = ref<HTMLElement>()
const boardWidth = ref(0)
const mapWidth = ref(0)
let sizes: ResizeObserver | undefined

const wide = computed(() => boardWidth.value >= wideFrom)
const layout = computed(() => (mapWidth.value ? layoutMap(mapWidth.value, wide.value ? 'wide' : 'tall') : null))
// Your line runs in the map's order, whatever order the stops were tapped in: every list and number follows it.
const ordered = computed(() => {
  if (!layout.value) return inMapOrder(path.list.value)
  const ids = lineOrder(layout.value, path.ids.value)
  return ids.map((id) => path.list.value.find((piece) => piece.id === id)!).filter(Boolean)
})
const placeOf = (id: string) => ordered.value.findIndex((piece) => piece.id === id) + 1
const yourLine = computed(() => (layout.value ? drawLine(layout.value, path.ids.value) : ''))
// Small arrows show which way your line runs; its first and last stops are tagged Start and Finish.
const marks = computed(() => (layout.value ? lineMarks(layout.value, path.ids.value, 72) : []))
// Start and Finish sit where your line doesn't run: Start on a narrow map left of the dot, on a wide one above or
// below it; Finish below its dot, or above when your line comes up into it.
const tagSides = computed(() => {
  const sides = layout.value ? endSides(layout.value, path.ids.value) : null
  return {
    Start: !sides ? 'above' : layout.value!.mode === 'tall' ? 'left' : sides.start === 'up' ? 'below' : 'above',
    Finish: sides?.finish === 'down' ? 'above' : 'below',
  }
})
const endOf = (id: string) => {
  if (ordered.value.length < 2) return ''
  if (ordered.value[0]!.id === id) return 'Start'
  return ordered.value.at(-1)!.id === id ? 'Finish' : ''
}
// Changes on every pick, so the line fades in again where it now runs.
const lineKey = computed(() => ordered.value.map((piece) => piece.id).join('-'))

const legend = [...mapLines.map((line) => ({ id: line.id, label: line.label, color: line.color })), { id: 'program', label: 'Whole programs', color: '#94a3b8' }]

const stopCount = (n: number) => `${n} ${n === 1 ? 'stop' : 'stops'}`

function toggle(piece: Piece) {
  path.toggle(piece.id)
  said.value = path.has(piece.id)
    ? `${piece.name} added as stop ${placeOf(piece.id)} of ${ordered.value.length}. ${speakTime(path.minutes.value)}.`
    : `${piece.name} removed. ${stopCount(ordered.value.length)}, ${speakTime(path.minutes.value)}.`
}

function drop(piece: Piece) {
  path.remove(piece.id)
  said.value = `${piece.name} removed. ${stopCount(ordered.value.length)}, ${speakTime(path.minutes.value)}.`
}

function clear() {
  path.clear()
  said.value = 'Your line is empty.'
}

const stopName = (piece: Piece) =>
  `${piece.name}, ${piece.domain ? domains[piece.domain].label : 'program'}, ${speakTime(piece.minutes)}`

const counts = computed(() => {
  const stops = path.list.value.length
  const fields = path.domainCount.value
  const parts = [`${stops} ${stops === 1 ? 'stop' : 'stops'}`]
  if (fields) parts.push(`${fields} ${fields === 1 ? 'domain' : 'domains'}`)
  return parts.join(' · ')
})

// On a phone the ticket sits under a long map: a small bar stands in for it while it is out of sight.
const ticket = ref<HTMLElement>()
const ticketOnScreen = ref(false)
let watcher: IntersectionObserver | undefined

function showTicket() {
  ticket.value?.scrollIntoView({ behavior: reduced.value ? 'auto' : 'smooth', block: 'start' })
  ticket.value?.focus({ preventScroll: true })
}

onMounted(() => {
  sizes = new ResizeObserver(() => {
    boardWidth.value = board.value?.clientWidth ?? 0
    nextTick(() => (mapWidth.value = map.value?.clientWidth ?? 0))
  })
  if (board.value) sizes.observe(board.value)
  if (map.value) sizes.observe(map.value)
  watcher = new IntersectionObserver(([entry]) => (ticketOnScreen.value = Boolean(entry?.isIntersecting)))
  if (ticket.value) watcher.observe(ticket.value)
})
onBeforeUnmount(() => {
  sizes?.disconnect()
  watcher?.disconnect()
})
</script>

<template>
  <KitSection lines glow="right" :tints="[domains.engineering.color, domains.art.color]" :strength="0.28">
    <SectionHeading
      title="Make your own"
      highlight="learning path"
      lede="You can specialize in something or you can branch out and pursue multiple domains."
    />

    <div ref="board" class="lp3-board" :class="wide ? 'lp3-wide' : 'lp3-tall'">
      <div class="lp3-mapcard">
        <ul class="lp3-legend" aria-label="Lines on the map">
          <li v-for="line in legend" :key="line.id">
            <i class="lp3-swatch" :style="{ background: line.color }" aria-hidden="true" />
            {{ line.label }}
          </li>
          <li class="lp3-legend-you">
            <i class="lp3-swatch lp3-swatch-you" aria-hidden="true" />
            Your line
          </li>
        </ul>

        <div ref="map" class="lp3-map" :style="{ height: layout ? `${layout.height}px` : undefined }">
          <template v-if="layout">
            <svg class="lp3-lines" :viewBox="`0 0 ${layout.width} ${layout.height}`" :width="layout.width" :height="layout.height" aria-hidden="true">
              <path
                v-for="line in layout.lines"
                :key="line.id"
                :d="line.d"
                class="lp3-line"
                :class="{ 'lp3-trunk': line.id === 'program' }"
                :style="{ stroke: line.color }"
              />
              <g :key="lineKey" class="lp3-you">
                <path :d="yourLine" class="lp3-you-casing" />
                <path :d="yourLine" class="lp3-you-line" data-your-line />
                <path
                  v-for="(mark, i) in marks"
                  :key="i"
                  d="M -6 -7.5 L 8 0 L -6 7.5 Z"
                  class="lp3-you-mark"
                  data-line-mark
                  :transform="`translate(${mark.x} ${mark.y}) rotate(${mark.angle})`"
                />
              </g>
            </svg>

            <p
              v-for="head in layout.heads"
              :key="head.id"
              class="lp3-head"
              :style="{ top: `${head.y}px`, left: `${head.x}px`, width: `${head.width}px`, color: head.ink }"
              aria-hidden="true"
            >
              {{ head.label }}
            </p>

            <button
              v-for="stop in layout.stops"
              :key="stop.piece.id"
              type="button"
              class="lp3-stop"
              :class="[`lp3-${stop.piece.kind}`, { 'lp3-on': path.has(stop.piece.id) }]"
              :style="{
                '--lp3-x': `${stop.x}px`,
                '--lp3-y': `${stop.y}px`,
                '--lp3-room': `${stop.room}px`,
                '--lp3-color': toneOf(stop.piece).color,
                '--lp3-ink': toneOf(stop.piece).ink,
                '--lp3-soft': toneOf(stop.piece).soft,
              }"
              :aria-pressed="path.has(stop.piece.id)"
              :aria-label="stopName(stop.piece)"
              :data-stop="stop.piece.id"
              @click="toggle(stop.piece)"
            >
              <span class="lp3-dot">
                <img v-if="stop.piece.art" :src="stop.piece.art" alt="" draggable="false" />
                <span v-if="path.has(stop.piece.id)" class="lp3-number">{{ placeOf(stop.piece.id) }}</span>
                <span
                  v-if="endOf(stop.piece.id)"
                  class="lp3-end"
                  :class="`lp3-end-${tagSides[endOf(stop.piece.id) as 'Start' | 'Finish']}`"
                  data-line-end
                  aria-hidden="true"
                  >{{ endOf(stop.piece.id) }}</span
                >
              </span>
              <span class="lp3-label">
                <span class="lp3-name">{{ stop.piece.name }}</span>
                <span class="lp3-meta">
                  {{ formatTime(stop.piece.minutes) }}<template v-if="stop.piece.age"> · {{ stop.piece.age }}</template>
                </span>
              </span>
            </button>
          </template>
        </div>
      </div>

      <aside ref="ticket" class="lp3-ticket" tabindex="-1" aria-labelledby="lp3-ticket-title">
        <div class="lp3-ticket-sum">
          <div class="lp3-ticket-head">
            <h3 id="lp3-ticket-title" class="lp3-ticket-title">Your line</h3>
            <UButton v-if="path.list.value.length" color="neutral" variant="ghost" size="md" class="lp3-clear" @click="clear">
              Clear
            </UButton>
          </div>
          <p class="lp3-total" :aria-label="`Total time ${speakTime(path.minutes.value)}`">{{ path.time.value }}</p>
          <p class="lp3-counts">{{ path.list.value.length ? counts : 'Tap stops on the map to draw it' }}</p>
          <div v-if="path.shares.value.length" class="lp3-mix" aria-hidden="true">
            <span v-for="share in path.shares.value" :key="share.id" :style="{ flexGrow: share.minutes, background: share.color }" />
          </div>
          <KitAction v-bind="createAccount" size="lg" block class="lp3-action" />
          <p class="lp3-keep">Create an account to keep your path.</p>
        </div>

        <ol v-if="path.list.value.length" class="lp3-stops" aria-label="Stops on your line">
          <li v-for="(piece, index) in ordered" :key="piece.id" class="lp3-row" :style="{ '--lp3-color': toneOf(piece).color, '--lp3-ink': toneOf(piece).ink }">
            <span class="lp3-row-number" aria-hidden="true">{{ index + 1 }}</span>
            <span class="lp3-row-words">
              <span class="lp3-row-name">{{ piece.name }}</span>
              <span class="lp3-row-meta">{{ kindLabel[piece.kind] }} · {{ formatTime(piece.minutes) }}</span>
            </span>
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-lucide-x"
              class="lp3-remove"
              :aria-label="`Remove ${piece.name}`"
              @click="drop(piece)"
            />
          </li>
        </ol>
        <p v-else class="lp3-empty">Tap stops on the map. Your line joins them in the map's order, line by line.</p>

        <div v-if="path.list.value.length" class="lp3-makes">
          <p class="lp3-makes-title">You'd make</p>
          <ul>
            <li v-for="piece in ordered" :key="piece.id">{{ piece.makes }}</li>
          </ul>
        </div>
      </aside>

      <Transition name="lp3-dock">
        <div v-if="!wide && path.list.value.length && !ticketOnScreen" class="lp3-dock">
          <span class="lp3-dock-words">
            <span class="lp3-dock-total">{{ path.time.value }}</span>
            <span class="lp3-dock-count">{{ counts }}</span>
          </span>
          <UButton color="neutral" variant="solid" size="lg" trailing-icon="i-lucide-arrow-down" class="lp3-dock-go" @click="showTicket">
            See your line
          </UButton>
        </div>
      </Transition>
    </div>
    <p class="sr-only" aria-live="polite">{{ said }}</p>
  </KitSection>
</template>

<style scoped>
.lp3-board {
  --lp3-you: #1e293b;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--kit-gap);
  margin-top: 40px;
}

.lp3-mapcard {
  min-width: 0;
  padding: 16px 12px 20px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-xl);
  background-color: #fff;
  background-image:
    linear-gradient(#94a3b814 1px, transparent 1px),
    linear-gradient(90deg, #94a3b814 1px, transparent 1px);
  background-size: 28px 28px;
  box-shadow: 0 24px 56px -40px #0f172a59;
}

.lp3-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 0 0 12px;
  padding: 0 4px 12px;
  border-bottom: 1px solid var(--kit-line);
  list-style: none;
  color: var(--kit-text);
  font-size: 13px;
  font-weight: 500;
}

.lp3-legend li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.lp3-swatch {
  width: 22px;
  height: 5px;
  border-radius: 999px;
}

.lp3-swatch-you {
  height: 6px;
  background: var(--lp3-you);
  box-shadow: 0 0 0 2px #fff, 0 0 0 3px #cbd5e1;
}

.lp3-legend-you {
  color: var(--kit-ink);
  font-weight: 700;
}

.lp3-map {
  position: relative;
  min-height: 200px;
}

.lp3-lines {
  position: absolute;
  inset: 0;
  overflow: visible;
}

.lp3-line {
  fill: none;
  stroke-width: 6;
  stroke-linecap: round;
}

.lp3-trunk {
  stroke-width: 8;
}

.lp3-you-casing,
.lp3-you-line {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Thin enough that two tracks of your line sit side by side and still read as two. */
.lp3-you-casing {
  stroke: #fff;
  stroke-width: 9;
}

.lp3-you-line {
  stroke: var(--lp3-you);
  stroke-width: 5;
}

.lp3-you {
  animation: lp3-draw 0.35s ease-out both;
}

@keyframes lp3-draw {
  from {
    opacity: 0;
  }
}

/* Indented past your line's gutter. */
.lp3-head {
  position: absolute;
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  line-height: 24px;
}

/* A stop: its dot sits on the line at (x, y); the whole stop, label included, is the button. */
.lp3-stop {
  --lp3-dot: 48px;
  position: absolute;
  display: flex;
  gap: 10px;
  padding: 0;
  border: 0;
  border-radius: var(--kit-radius-md);
  background: transparent;
  color: var(--kit-ink);
  text-align: start;
  cursor: pointer;
}

.lp3-lesson {
  --lp3-dot: 24px;
}

.lp3-stop:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 4px;
}

.lp3-dot {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: var(--lp3-dot);
  height: var(--lp3-dot);
  border: 4px solid var(--lp3-color);
  border-radius: 999px;
  background: #fff;
  transition: transform 0.15s ease-out;
}

.lp3-program .lp3-dot {
  border-radius: var(--kit-radius-md);
  background: var(--lp3-soft);
}

.lp3-dot img {
  width: 82%;
  height: 82%;
  object-fit: contain;
  pointer-events: none;
}

.lp3-stop:hover .lp3-dot {
  transform: scale(1.08);
}

/* Picked: the domain ring stays, with your line's dark ring around it, on large and small stops alike. */
.lp3-on .lp3-dot {
  box-shadow:
    0 0 0 2px #fff,
    0 0 0 6px var(--lp3-you);
}

.lp3-number {
  position: absolute;
  top: -10px;
  right: -12px;
  display: grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding-inline: 5px;
  border: 2px solid #fff;
  border-radius: 999px;
  background: var(--lp3-you);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}

/* Start and Finish hang beside the end stops' dots, on the side your line doesn't use. */
.lp3-end {
  position: absolute;
  padding: 3px 7px;
  border: 1.5px solid var(--lp3-you);
  border-radius: 999px;
  background: #fff;
  color: var(--lp3-you);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  pointer-events: none;
}

.lp3-end-below {
  top: calc(100% + 4px);
  left: 50%;
  transform: translateX(-50%);
}

.lp3-end-above {
  right: calc(50% - 8px);
  bottom: calc(100% + 4px);
}

.lp3-end-left {
  top: 50%;
  right: calc(100% + 6px);
  transform: translateY(-50%);
}

.lp3-you-mark {
  fill: var(--lp3-you);
  stroke: #fff;
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.lp3-lesson .lp3-number {
  top: -14px;
  right: -16px;
}

.lp3-label {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.lp3-name {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
}

.lp3-lesson .lp3-name {
  font-weight: 500;
}

.lp3-meta {
  color: var(--kit-muted);
  font-size: 13px;
}

/* Wide: lines run down side by side, each name to the right of its dot and centred on it, so the gap under a name
   is free for your line to cross. */
.lp3-wide .lp3-stop {
  top: var(--lp3-y);
  left: calc(var(--lp3-x) - 24px);
  align-items: center;
  width: calc(var(--lp3-room) + 24px);
  translate: 0 -50%;
}

.lp3-wide .lp3-lesson .lp3-dot {
  margin-inline: 12px;
}

.lp3-wide .lp3-name {
  font-size: 13px;
}

.lp3-wide .lp3-meta {
  font-size: 12px;
}

.lp3-wide .lp3-program .lp3-name {
  font-weight: 700;
}

/* Tall: lines run down, labels to the right of their dots, all labels starting at one edge. The dot stays on its
   line however many lines its label takes. */
.lp3-tall .lp3-stop {
  top: calc(var(--lp3-y) - var(--lp3-dot) / 2);
  left: calc(var(--lp3-x) - 24px);
  align-items: flex-start;
  width: calc(var(--lp3-room) + 24px);
}

.lp3-tall .lp3-label {
  justify-content: center;
  min-height: var(--lp3-dot);
}

.lp3-tall .lp3-lesson {
  top: calc(var(--lp3-y) - 22px);
}

.lp3-tall .lp3-lesson .lp3-dot {
  margin: 10px 12px 0;
}

.lp3-tall .lp3-lesson .lp3-label {
  min-height: 44px;
}

.lp3-ticket {
  display: grid;
  align-content: start;
  gap: 18px;
  padding: 24px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-xl);
  background: #fff;
  box-shadow: 0 24px 56px -36px #0f172a4d;
}

.lp3-ticket:focus-visible,
.lp3-clear:focus-visible,
.lp3-remove:focus-visible,
.lp3-dock-go:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 3px;
}

.lp3-ticket-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.lp3-ticket-title {
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 22px;
  font-weight: 700;
}

.lp3-total {
  margin-top: 6px;
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 44px;
  font-weight: 700;
  line-height: 1.05;
}

.lp3-counts {
  margin-top: 4px;
  color: var(--kit-muted);
  font-size: 14px;
}

.lp3-mix {
  display: flex;
  gap: 2px;
  height: 10px;
  margin-top: 14px;
  overflow: hidden;
  border-radius: 999px;
}

.lp3-action {
  margin-top: 20px;
}

.lp3-keep {
  margin-top: 8px;
  color: var(--kit-muted);
  font-size: 13px;
  text-align: center;
}

/* Your stops, joined by your line, as on a ticket. */
.lp3-stops {
  position: relative;
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* The list's line runs from each circle's centre to the next one's, so it starts and ends at the circles. */
.lp3-row:not(:last-child)::before {
  position: absolute;
  top: 50%;
  bottom: calc(-50% - 4px);
  left: 13px;
  width: 4px;
  background: var(--lp3-you);
  content: '';
}

.lp3-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
}

.lp3-row-number {
  position: relative;
  z-index: 1;
  display: grid;
  flex: none;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 3px solid var(--lp3-color);
  border-radius: 999px;
  background: #fff;
  color: var(--kit-ink);
  font-size: 12px;
  font-weight: 700;
}

.lp3-row-words {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.lp3-row-name {
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
}

.lp3-row-meta {
  color: var(--kit-muted);
  font-size: 13px;
}

.lp3-empty {
  padding: 14px;
  border: 1.5px dashed var(--kit-line-strong);
  border-radius: var(--kit-radius-md);
  color: var(--kit-muted);
  font-size: 14px;
}

.lp3-makes-title {
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 700;
}

.lp3-makes ul {
  display: grid;
  gap: 4px;
  margin: 6px 0 0;
  padding-left: 18px;
  list-style: disc;
  color: var(--kit-text);
  font-size: 14px;
}

.lp3-clear,
.lp3-remove,
.lp3-dock-go {
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
}

.lp3-dock {
  position: sticky;
  bottom: 12px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 10px 10px 16px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  box-shadow: 0 16px 40px -20px #0f172a59;
}

.lp3-dock-words {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lp3-dock-total {
  color: var(--kit-ink);
  font-size: 17px;
  font-weight: 700;
}

.lp3-dock-count {
  color: var(--kit-muted);
  font-size: 13px;
}

.lp3-dock-enter-active,
.lp3-dock-leave-active {
  transition:
    opacity 0.2s ease-out,
    transform 0.2s ease-out;
}

.lp3-dock-enter-from,
.lp3-dock-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

@container kit-section (min-width: 640px) {
  .lp3-tall {
    grid-template-columns: minmax(0, 1fr) 300px;
    align-items: start;
  }

  .lp3-tall .lp3-ticket {
    position: sticky;
    top: 24px;
  }

  .lp3-tall .lp3-dock {
    display: none;
  }

  .lp3-mapcard {
    padding: 20px 20px 24px;
  }
}

@container kit-section (min-width: 1024px) {
  .lp3-board {
    margin-top: 48px;
  }

  .lp3-tall {
    grid-template-columns: minmax(0, 1fr) 340px;
  }

  /* Wide: the ticket runs under the map in three parts: the sum, your stops, what you'd make. */
  .lp3-wide .lp3-ticket {
    grid-template-columns: 300px minmax(0, 1fr) minmax(0, 1fr);
    gap: 40px;
    padding: 28px 32px;
  }

  .lp3-wide .lp3-ticket > * + * {
    padding-left: 40px;
    border-left: 1px solid var(--kit-line-strong);
  }

  .lp3-clear,
  .lp3-remove {
    min-width: 32px;
    min-height: 32px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp3-you {
    animation: none;
  }

  .lp3-dot {
    transition: none;
  }

  .lp3-stop:hover .lp3-dot {
    transform: none;
  }

  .lp3-dock-enter-active,
  .lp3-dock-leave-active {
    transition: none;
  }
}
</style>
