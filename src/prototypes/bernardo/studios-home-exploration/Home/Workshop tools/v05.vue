<!-- @studio-id jfj6trjtzgb3vqt2 -->
<!-- The strip: one long picture where the ground changes tool as the frog travels left to right (canvas, sound, tiles, the running game, two cursors), each tool named under its own stretch. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { useReducedMotion } from '../_kit/motion'
import Strip from '../_workshop-tools/r2-v05-Strip.vue'
import { lede, otherTools, passes, primary, seeAll, title } from '../_workshop-tools/r2-content'
import { toolById } from '../_workshop-tools/tools'

const stretches = passes.map((pass) => ({ pass, tool: toolById(pass.tool) }))

// One short line per stretch, so the picture leads and the words stay under it.
const short: Record<string, string> = {
  draw: 'Draw it one pixel at a time.',
  sound: 'Give it a croak.',
  scene: 'Lay a pond for it, tile by tile.',
  play: 'Make it jump in a real game engine.',
  share: 'Build the game with a teammate.',
}

// A phone shows the five stretches one under the other, each drawn alone and cropped to its own scene: no piece of a
// neighbour at the edges, every frog whole.
const views: [number, number, number, number][] = [
  [0, 4, 96, 46],
  [96, 10, 96, 42],
  [192, 16, 96, 40],
  [288, 6, 96, 48],
  [384, 6, 96, 48],
]

const reduced = useReducedMotion()
const seen = ref(passes.map(() => false))
const played = computed(() => (reduced.value ? passes.map(() => true) : seen.value))

const track = ref<HTMLElement>()
const root = ref<HTMLElement>()
const atStart = ref(true)
const atEnd = ref(false)

function stretchWidth() {
  const run = track.value?.querySelector<HTMLElement>('.wt5-run')
  return run ? run.offsetWidth / passes.length : 0
}

function measure() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 8
}

function step(by: 1 | -1) {
  track.value?.scrollBy({ left: by * stretchWidth(), behavior: reduced.value ? 'auto' : 'smooth' })
}

function arrowRoom() {
  const el = track.value
  if (!el) return 0
  return Math.round(parseFloat(getComputedStyle(el).paddingRight) || 0) + 160
}

// A mouse can drag the strip; touch and trackpads scroll it natively.
const dragging = ref(false)
let dragFrom = 0
let scrollFrom = 0
let moved = 0
function down(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || event.button !== 0 || !track.value) return
  dragging.value = true
  dragFrom = event.clientX
  scrollFrom = track.value.scrollLeft
  moved = 0
}
function move(event: PointerEvent) {
  if (!dragging.value || !track.value) return
  moved = Math.max(moved, Math.abs(event.clientX - dragFrom))
  track.value.scrollLeft = scrollFrom - (event.clientX - dragFrom)
}
function up() {
  dragging.value = false
}
// A drag that ends on a tool's name doesn't open it.
function guard(event: MouseEvent) {
  if (moved > 4) event.preventDefault()
  moved = 0
}

// Each stretch's moment plays once, the first time most of it is on screen.
let watcher: IntersectionObserver | undefined
let fitter: IntersectionObserver | undefined
let sizer: ResizeObserver | undefined
// A caption shows only while all of it is inside the strip's window, so no sentence is ever cut at the edge.
const whole = ref(passes.map(() => true))
onMounted(() => {
  measure()
  if (track.value) {
    sizer = new ResizeObserver(measure)
    sizer.observe(track.value)
    fitter = new IntersectionObserver(
      (entries) => {
        const next = [...whole.value]
        for (const entry of entries) {
          next[Number((entry.target as HTMLElement).dataset.caption)] = entry.intersectionRatio > 0.98
        }
        whole.value = next
      },
      // The arrows sit at the right end of the caption row: a caption under them counts as cut.
      { root: track.value, threshold: [0, 0.98, 1], rootMargin: `0px -${arrowRoom()}px 0px 0px` },
    )
    track.value.querySelectorAll('[data-caption]').forEach((el) => fitter!.observe(el))
  }
  if (!root.value) return
  watcher = new IntersectionObserver(
    (entries) => {
      const next = [...seen.value]
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        next[Number((entry.target as HTMLElement).dataset.stretch)] = true
      }
      seen.value = next
    },
    { threshold: 0.6 },
  )
  root.value.querySelectorAll('[data-stretch]').forEach((el) => watcher!.observe(el))
})
onBeforeUnmount(() => {
  watcher?.disconnect()
  fitter?.disconnect()
  sizer?.disconnect()
})

const joiner = (i: number) => (i < otherTools.length - 2 ? ', ' : i === otherTools.length - 2 ? ' and ' : '.')
</script>

<template>
  <Sheet>
    <div ref="root" class="wt5">
      <div class="wt5-head">
        <Title :title="title" :lede="lede" />
        <div class="wt5-actions">
          <Action :label="primary" />
          <Action :label="seeAll.label" kind="ghost" :href="seeAll.href" />
        </div>
      </div>

      <!-- From a tablet up: one long picture that runs past the right edge, moved by drag, keys and the arrows. -->
      <div class="wt5-stage">
      <div
        ref="track"
        class="wt5-track"
        :class="{ 'wt5-dragging': dragging }"
        tabindex="0"
        role="region"
        aria-label="The frog’s trip through five tools. Scroll sideways to follow it."
        @scroll.passive="measure"
        @pointerdown="down"
        @pointermove="move"
        @pointerup="up"
        @pointercancel="up"
        @pointerleave="up"
        @click.capture="guard"
      >
        <div class="wt5-run">
          <div class="wt5-band">
            <Strip :played="played" />
            <span
              v-for="(s, i) in stretches"
              :key="s.pass.id"
              class="wt5-mark"
              :data-stretch="i"
              :style="{ '--i': i }"
            />
          </div>
          <ol class="wt5-captions">
            <li v-for="(s, i) in stretches" :key="s.pass.id" class="wt5-caption">
              <div class="wt5-cap" :class="{ 'wt5-part': !whole[i] }" :data-caption="i">
                <a :href="s.tool.url" target="_blank" rel="noopener" class="wt5-name" draggable="false">
                  {{ s.tool.name }}<UIcon name="i-lucide-arrow-up-right" class="wt5-arrow" aria-hidden="true" />
                </a>
                <p class="wt5-line">{{ short[s.pass.id] }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
        <div class="wt5-arrows">
          <UButton
            icon="i-lucide-arrow-left"
            color="neutral"
            variant="outline"
            aria-label="Back one tool"
            :disabled="atStart"
            class="wt5-step"
            @click="step(-1)"
          />
          <UButton
            icon="i-lucide-arrow-right"
            color="neutral"
            variant="outline"
            aria-label="On to the next tool"
            :disabled="atEnd"
            class="wt5-step"
            @click="step(1)"
          />
        </div>
      </div>

      <!-- On a phone: the same picture, its five stretches one under the other. -->
      <ol class="wt5-stack">
        <li v-for="(s, i) in stretches" :key="s.pass.id" class="wt5-slice" :data-stretch="i">
          <Strip
            :played="played"
            :view="views[i]"
            :only="i"
            :style="{ aspectRatio: `${views[i]![2]} / ${views[i]![3]}` }"
          />
          <a :href="s.tool.url" target="_blank" rel="noopener" class="wt5-label">
            {{ s.tool.name }}<UIcon name="i-lucide-arrow-up-right" class="wt5-arrow" aria-hidden="true" />
          </a>
        </li>
      </ol>

      <p class="wt5-more">
        Also in The Workshop:
        <template v-for="(t, i) in otherTools" :key="t.id">
          <a v-if="t.url" :href="t.url" target="_blank" rel="noopener">{{ t.name }}</a>
          <span v-else class="wt5-soon">{{ t.name }} (coming soon)</span>{{ joiner(i) }}
        </template>
      </p>
    </div>
  </Sheet>
</template>

<style scoped>
.wt5 {
  --wt5-h: 240px;
  --wt5-inset: max(var(--kit-gutter), calc((100cqw - 1216px) / 2));
  display: grid;
  gap: 20px;
}

.wt5-head {
  display: grid;
  gap: 20px;
}

.wt5-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.wt5-actions :deep(.k2-action) {
  border-radius: 8px;
}

/* The phone's column of stretches. */
.wt5-stack {
  display: grid;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border-radius: 8px;
  list-style: none;
}

.wt5-slice {
  position: relative;
}

/* Each stretch's name, set straight on the pale picture. */
.wt5-label {
  position: absolute;
  top: 10px;
  left: 16px;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-height: 32px;
  color: var(--k2-ink);
  font-size: 16px;
  font-weight: 600;
}

.wt5-label::after {
  position: absolute;
  inset: -6px;
  content: '';
}

/* On a phone the last stretch names one person, the teammate who brings the friend; your cursor stays unnamed. */
.wt5-slice :deep(.wt5s-tag-you) {
  display: none;
}

.wt5-stage {
  position: relative;
}

.wt5-track,
.wt5-arrows {
  display: none;
}

.wt5-more {
  max-width: 40em;
  margin: 0;
  color: var(--k2-muted);
  font-size: 15px;
  line-height: 1.6;
}

.wt5-more a {
  color: var(--k2-text);
  text-decoration: underline;
  text-decoration-color: #17181c33;
  text-underline-offset: 3px;
}

.wt5-more a:hover {
  color: var(--k2-ink);
  text-decoration-color: currentColor;
}

.wt5-soon {
  white-space: nowrap;
}

.wt5-arrow {
  width: 16px;
  height: 16px;
}

.wt5-name:focus-visible,
.wt5-label:focus-visible,
.wt5-more a:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--k2-ink);
  outline-offset: 2px;
}

@container kit-section (min-width: 640px) {
  .wt5-stack {
    display: none;
  }

  .wt5-head {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 32px;
  }

  .wt5-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  /* The track runs from the content column's left edge to the window's right edge, and scrolls inside. */
  .wt5-track {
    display: block;
    width: 100cqw;
    margin-inline: calc(50% - 50cqw);
    padding-inline: var(--wt5-inset);
    overflow-x: auto;
    scroll-padding-inline: var(--wt5-inset);
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    cursor: grab;
    overscroll-behavior-x: contain;
  }

  .wt5-track::-webkit-scrollbar {
    display: none;
  }

  .wt5-track:focus-visible {
    outline: 2px solid var(--k2-ink);
    outline-offset: -2px;
  }

  .wt5-dragging {
    cursor: grabbing;
    scroll-snap-type: none;
    user-select: none;
  }

  .wt5-run {
    width: calc(var(--wt5-h) * 7.5);
  }

  .wt5-band {
    position: relative;
    height: var(--wt5-h);
  }

  .wt5-band :deep(.wt5s-frame),
  .wt5-band :deep(.wt5s) {
    height: 100%;
  }

  .wt5-band :deep(.wt5s) {
    border-radius: 8px;
  }

  /* One invisible mark per stretch, so its moment waits until most of it is on screen. */
  .wt5-mark {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--i) * 20%);
    width: 20%;
    pointer-events: none;
  }

  .wt5-captions {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    margin: 20px 0 0;
    padding: 0;
    list-style: none;
  }

  .wt5-caption {
    padding-right: 40px;
    scroll-snap-align: start;
  }

  .wt5-cap {
    display: grid;
    gap: 6px;
    width: fit-content;
    transition: opacity 0.3s var(--k2-ease);
  }

  .wt5-part {
    opacity: 0;
  }

  .wt5-name {
    display: inline-flex;
    align-items: center;
    justify-self: start;
    gap: 4px;
    min-height: 44px;
    margin-block: -8px -4px;
    color: var(--k2-ink);
    font-family: var(--font-heading);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.02em;
    text-decoration: underline;
    text-decoration-color: transparent;
    text-underline-offset: 5px;
    transition: text-decoration-color 0.2s var(--k2-ease);
  }

  .wt5-name:hover {
    text-decoration-color: currentColor;
  }

  .wt5-line {
    max-width: 26em;
    margin: 0;
    color: var(--k2-text);
    font-size: 16px;
    line-height: 1.5;
    text-wrap: pretty;
  }

  .wt5-arrows {
    position: absolute;
    top: calc(var(--wt5-h) + 20px);
    right: 0;
    display: flex;
    gap: 8px;
  }

  .wt5-step {
    width: 46px;
    height: 46px;
    justify-content: center;
    border-radius: 8px;
  }
}

@container kit-section (min-width: 1024px) {
  .wt5 {
    --wt5-h: 280px;
    gap: 40px;
  }

  .wt5-more {
    max-width: none;
  }
}

/* A wide desktop: three stretches in view, the third almost whole. */
@container kit-section (min-width: 1200px) {
  .wt5 {
    --wt5-h: 300px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wt5-name,
  .wt5-cap {
    transition: none;
  }
}
</style>
