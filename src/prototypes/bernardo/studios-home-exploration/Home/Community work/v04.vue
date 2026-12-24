<!-- @studio-id bgp0yy3q51sktnnh -->
<!-- The exhibition wall: every work hangs on one long white wall along a shared eye line; the chosen one hangs large beside its wall label, and choosing another slides the wall and brings it forward. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { centreOf } from '../_community-work/games'
import { playNoteFor, threadbareUrl, useDrag, useWorks, works } from '../_community-work/r2-works'

const { index, current, count, place, go, next, prev, onKey } = useWorks()

const stage = ref<HTMLElement>()
const wall = ref<HTMLElement>()
const { offset, dragging, listeners, swallowClick } = useDrag(wall, { next, prev })

// The wall's width and where the content column starts inside it, kept current.
const wallWidth = ref(1440)
const columnLeft = ref(112)
const columnWidth = ref(1216)
let observer: ResizeObserver | undefined
function measure() {
  if (!wall.value || !stage.value) return
  const w = wall.value.getBoundingClientRect()
  const s = stage.value.getBoundingClientRect()
  wallWidth.value = w.width
  columnLeft.value = s.left - w.left
  columnWidth.value = s.width
}
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (stage.value) observer.observe(stage.value)
})
onBeforeUnmount(() => observer?.disconnect())

// Three hangs: a wide section puts the label left of the large work and the rest trailing off the right edge;
// narrower ones centre the large work with a neighbour peeking on each side.
const hang = computed(() => {
  const C = columnWidth.value
  if (wallWidth.value >= 1200) {
    const label = 280
    const gap = 40
    const left = columnLeft.value + label + gap
    // As large as fits with the next work beside it, at 0.4 of its size, running a little past the page's edge.
    const big = Math.round(Math.min(720, (wallWidth.value - left - gap + 40) / 1.4))
    // Further along the wall the works are hung smaller, so the wall seems to go on.
    return { mode: 'wide', label, gap, big, scales: [1, 0.4, 0.3, 0.24], step: 28, left }
  }
  const big = Math.round(wallWidth.value >= 640 ? Math.min(520, C * 0.72) : C * 0.8)
  const small = wallWidth.value >= 640 ? 0.4 : 0.42
  return {
    mode: 'narrow',
    label: 0,
    gap: wallWidth.value >= 640 ? 24 : 12,
    big,
    scales: [1, small, small],
    step: wallWidth.value >= 640 ? 24 : 12,
    left: (wallWidth.value - big) / 2,
  }
})
const bigHeight = computed(() => Math.round((hang.value.big * 280) / 480))

// The neighbour being pointed at or focused rises a little on its nail.
const raised = ref<number | null>(null)

// Each work's place on the wall from its distance to the chosen one (wrapping): 0 is the large one, 1, 2… hang
// after it, -1 before it. Only the near ones show.
function distance(i: number) {
  const d = (i - index.value + count) % count
  return d > count - 3 ? d - count : d
}
function shows(i: number) {
  const d = distance(i)
  if (hang.value.mode !== 'wide') return Math.abs(d) <= 1
  // Along a wide wall, a work shows while at least 80px of it is on the page: never a sliver at the edge.
  return d >= 0 && d <= 3 && xOf(d) < wallWidth.value - 80
}
function scaleOf(d: number) {
  const s = hang.value.scales
  return s[Math.min(Math.abs(d), s.length - 1)]!
}
function xOf(d: number) {
  const h = hang.value
  let x = h.left
  if (d > 0) {
    x = h.left + h.big + h.gap
    for (let k = 1; k < d; k++) x += h.big * scaleOf(k) + h.step
  }
  if (d < 0) {
    x = h.left - h.gap
    for (let k = -1; k >= d; k--) x -= h.big * scaleOf(k) + (k < -1 ? h.step : 0)
    // On a wide wall the work before hangs out of sight: the wall starts at the label and runs off the right edge.
    if (h.mode === 'wide' && d === -1) x = -h.big * scaleOf(1) - 40
  }
  return x
}
function placeOf(i: number) {
  const h = hang.value
  const d = distance(i)
  const scale = scaleOf
  const x = xOf(d)
  // On narrow walls only an edge of each neighbour shows: its picture slides so the character stands in that edge.
  let shift = 0
  if (h.mode === 'narrow' && Math.abs(d) === 1) {
    const edge = (h.gap > 12 ? 64 : 52) / h.scales[1]!
    const centre = centreOf(works[i]!) * h.big
    shift = d > 0 ? edge / 2 - centre : h.big - edge / 2 - centre
  }
  return {
    '--x': `${Math.round(x)}px`,
    '--s': scale(d),
    '--shift': `${Math.round(shift)}px`,
    '--lift': raised.value === i && d !== 0 ? '-8px' : '0px',
    opacity: shows(i) ? 1 : 0,
    zIndex: d === 0 ? 2 : 1,
  }
}

const announce = ref('')
watch(index, () => {
  announce.value = `${current.value.name}, ${place.value}, by ${current.value.credit}`
})

// Choosing a work on the wall turns it into the large one, so focus moves to its label rather than getting lost.
async function choose(i: number) {
  go(i)
  await nextTick()
  stage.value?.querySelector<HTMLElement>('.cw4-shown .cw4-name')?.focus({ preventScroll: true })
}

// Arrow keys move along the wall. The neighbour that had focus may just have become the large work (and lost its
// button), so focus then rests on the wall itself, which outlines the large work.
async function key(event: KeyboardEvent) {
  if (!onKey(event)) return
  await nextTick()
  const active = document.activeElement as HTMLElement | null
  if (!active || !wall.value?.contains(active) || !active.checkVisibility()) wall.value?.focus()
}
</script>

<template>
  <Sheet>
    <div class="cw4">
      <Title
        class="cw4-head"
        title="Selected work from the community"
        lede="Seven games made by learners, alongside Threadbare."
      />

      <div
        ref="stage"
        class="cw4-stage"
        :class="`cw4-${hang.mode}`"
        :style="{ '--big': `${hang.big}px`, '--big-h': `${bigHeight}px`, '--label': `${hang.label}px`, '--gap': `${hang.gap}px` }"
      >
        <div
          ref="wall"
          class="cw4-wall"
          role="group"
          aria-roledescription="gallery"
          aria-label="Works on the wall"
          tabindex="-1"
          :class="{ 'cw4-dragging': dragging }"
          v-on="listeners"
          @click.capture="swallowClick"
          @keydown="key"
        >
          <div class="cw4-line" :style="{ transform: `translate3d(${offset}px, 0, 0)` }">
            <div
              v-for="(work, i) in works"
              :key="work.id"
              class="cw4-work"
              :class="{ 'cw4-on': i === index }"
              :style="placeOf(i)"
              :aria-hidden="i === index ? undefined : 'true'"
            >
              <div
                class="cw4-art"
                :style="{ background: work.ground }"
                :role="i === index ? 'img' : undefined"
                :aria-label="i === index ? `Cover of ${work.name}` : undefined"
              >
                <img
                  :src="work.art"
                  alt=""
                  :width="work.width"
                  :height="work.height"
                  :style="{ objectPosition: work.position }"
                  draggable="false"
                />
              </div>
            </div>
            <!-- The neighbours are buttons of their own, laid over their pictures, so a hidden one is never in reach. -->
            <button
              v-for="(work, i) in works"
              v-show="i !== index && shows(i)"
              :key="`pick-${work.id}`"
              type="button"
              class="cw4-pick"
              :style="placeOf(i)"
              :aria-label="`Show ${work.name}`"
              @click="choose(i)"
              @pointerenter="raised = i"
              @pointerleave="raised = null"
              @focus="raised = i"
              @blur="raised = null"
            />
          </div>
          <!-- The whole neighbour beside the large work gets a museum caption: its name, under its picture. -->
          <p
            v-if="hang.mode === 'wide'"
            class="cw4-caption"
            aria-hidden="true"
            :style="{
              left: `${hang.left + hang.big + hang.gap}px`,
              top: `${Math.round(bigHeight * (0.5 + hang.scales[1]! / 2)) + 12}px`,
              width: `${Math.round(Math.min(hang.big * hang.scales[1]!, wallWidth - (hang.left + hang.big + hang.gap) - 24))}px`,
            }"
          >
            <span
              v-for="(work, i) in works"
              :key="work.id"
              :class="{ 'cw4-shown': distance(i) === 1 }"
              :lang="work.lang"
              >{{ work.name }}</span
            >
          </p>
        </div>

        <div class="cw4-nav">
          <span class="cw4-count" aria-hidden="true">{{ place }}</span>
          <UButton
            class="cw4-arrow"
            icon="i-lucide-arrow-left"
            color="neutral"
            variant="ghost"
            aria-label="Previous work"
            @click="prev"
          />
          <UButton
            class="cw4-arrow"
            icon="i-lucide-arrow-right"
            color="neutral"
            variant="ghost"
            aria-label="Next work"
            @click="next"
          />
        </div>

        <div class="cw4-label">
          <!-- Every label is laid in the same place, so the block always has the tallest one's height and nothing
               below it moves when the work changes. -->
          <div class="cw4-labels">
            <div
              v-for="(work, i) in works"
              :key="work.id"
              class="cw4-words"
              :class="{ 'cw4-shown': i === index }"
              :aria-hidden="i === index ? undefined : 'true'"
            >
              <h3 class="cw4-name" tabindex="-1" :lang="work.lang">{{ work.name }}</h3>
              <p class="cw4-story">{{ work.line }}</p>
              <p class="cw4-by">By {{ work.credit }}</p>
            </div>
          </div>
          <div class="cw4-play">
            <Action label="Play Threadbare" :href="threadbareUrl" />
            <p class="cw4-note">{{ playNoteFor(current) }}</p>
          </div>
        </div>
      </div>
      <p class="sr-only" aria-live="polite">{{ announce }}</p>
    </div>
  </Sheet>
</template>

<style scoped>
.cw4 {
  display: grid;
  gap: 40px;
}

.cw4-stage {
  position: relative;
  display: grid;
  gap: 12px;
}

/* The wall runs the whole width of the section, past the content column on both sides. */
.cw4-wall {
  position: relative;
  width: 100cqw;
  height: var(--big-h);
  margin-inline: calc(50% - 50cqw);
  touch-action: pan-y;
  user-select: none;
}

.cw4-line {
  position: absolute;
  inset: 0;
}

.cw4-work,
.cw4-pick {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--big);
  height: var(--big-h);
  transform: translate3d(var(--x), var(--lift), 0) scale(var(--s));
  transform-origin: 0 50%;
  transition:
    transform 0.56s var(--k2-ease),
    opacity 0.4s var(--k2-ease);
}

.cw4-art {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: calc(8px / var(--s));
  box-shadow:
    0 1px 2px rgb(23 24 28 / 0.06),
    0 18px 32px -20px rgb(23 24 28 / 0.35);
}

.cw4-art img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
  pointer-events: none;
  transform: translateX(var(--shift));
  transition: transform 0.56s var(--k2-ease);
}

.cw4-caption {
  position: absolute;
  display: grid;
  margin: 0;
  color: var(--k2-text);
  font-size: 16px;
  line-height: 1.35;
  pointer-events: none;
}

.cw4-caption span {
  grid-area: 1 / 1;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.2s var(--k2-ease),
    visibility 0s linear 0.2s;
}

.cw4-caption .cw4-shown {
  opacity: 1;
  visibility: visible;
  transition:
    opacity 0.32s var(--k2-ease) 0.36s,
    visibility 0s;
}

.cw4-pick {
  z-index: 3;
  border-radius: calc(8px / var(--s));
  cursor: pointer;
}

.cw4-wall:focus {
  outline: none;
}

.cw4-wall:focus-visible .cw4-on .cw4-art {
  outline: 3px solid var(--k2-ink);
  outline-offset: 6px;
}

.cw4-pick:focus-visible {
  outline: calc(3px / var(--s)) solid var(--k2-ink);
  outline-offset: calc(4px / var(--s));
}

.cw4-dragging .cw4-line {
  cursor: grabbing;
}

.cw4-line {
  transition: transform 0.3s var(--k2-ease);
}

.cw4-dragging .cw4-line {
  transition: none;
}

.cw4-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.cw4-count {
  margin-right: 8px;
  color: var(--k2-muted);
  font-size: 16px;
  font-variant-numeric: tabular-nums;
}

.cw4-arrow {
  width: 44px;
  height: 44px;
  justify-content: center;
  border-radius: 8px;
}

.cw4-arrow :deep([class*='i-lucide']) {
  width: 20px;
  height: 20px;
}

.cw4-label {
  display: grid;
  align-content: start;
  gap: 24px;
}

.cw4-labels {
  display: grid;
}

.cw4-words {
  display: grid;
  grid-area: 1 / 1;
  align-content: start;
  gap: 8px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(6px);
  transition:
    opacity 0.2s var(--k2-ease),
    transform 0.2s var(--k2-ease),
    visibility 0s linear 0.2s;
}

.cw4-shown {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 0.32s var(--k2-ease) 0.12s,
    transform 0.32s var(--k2-ease) 0.12s,
    visibility 0s;
}

.cw4-name {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.12;
  text-wrap: balance;
  outline: none;
}

.cw4-by {
  margin: 0;
  color: var(--k2-text);
  font-size: 15px;
  line-height: 21px;
}

.cw4-story {
  margin: 4px 0 4px;
  color: var(--k2-ink);
  font-size: 18px;
  line-height: 26px;
  text-wrap: pretty;
}

.cw4-play {
  display: grid;
  justify-items: start;
  gap: 10px;
}

.cw4-play :deep(.k2-action) {
  border-radius: 8px;
}

.cw4-note {
  margin: 0;
  color: var(--k2-muted);
  font-size: 14px;
  line-height: 1.4;
}

/* Wide: the label hangs left of the large work, centred on the eye line; the arrows sit under the work.
   The label and the wall share one grid row, so a long label makes the row taller instead of covering the lede. */
.cw4-wide {
  grid-template-columns: var(--label) minmax(0, 1fr);
  column-gap: var(--gap);
  row-gap: 20px;
}

.cw4-wide .cw4-wall {
  grid-row: 1;
  grid-column: 1 / -1;
  align-self: end;
}

.cw4-wide .cw4-label {
  z-index: 4;
  grid-row: 1;
  grid-column: 1;
  align-self: center;
}

.cw4-wide .cw4-nav {
  grid-row: 2;
  grid-column: 2;
  width: var(--big);
  justify-content: center;
}

.cw4-wide .cw4-words {
  align-content: center;
}

.cw4-wide .cw4-name {
  font-size: 30px;
}

.cw4-wide .cw4-story {
  font-size: 20px;
  line-height: 28px;
}

@container kit-section (min-width: 1024px) {
  .cw4 {
    gap: 48px;
  }
}

/* Between a phone and a wide section the label sits under the wall in two columns: the work's words, then the
   action. */
@container kit-section (min-width: 640px) {
  .cw4-narrow .cw4-label {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 40px;
  }

  .cw4-narrow .cw4-play {
    align-self: end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cw4-work,
  .cw4-pick,
  .cw4-line,
  .cw4-words,
  .cw4-art img,
  .cw4-caption span {
    transition: none;
  }
}
</style>
