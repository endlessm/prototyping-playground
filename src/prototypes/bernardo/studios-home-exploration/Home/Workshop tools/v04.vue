<!-- @studio-id 1d8mq3t9nwy9d90r -->
<!-- One picture, five passes: a single pond scene where each tool adds its layer to the same frog, drawn, given a croak, set on a pond, made to hop in Godot and joined by a teammate's friend; five words under it choose the pass. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { useReducedMotion } from '../_kit/motion'
import Stage from '../_workshop-tools/r2-v04-Stage.vue'
import { croak } from '../_workshop-tools/r2-croak'
import { lede, otherTools, passes, primary, seeAll, title } from '../_workshop-tools/r2-content'
import { toolById } from '../_workshop-tools/tools'

// At rest the section shows the finished pond (the last pass). Arriving by scrolling plays the five passes once.
const index = ref(passes.length - 1)
const replay = ref(0)
const croaking = ref(false)
const pass = computed(() => passes[index.value]!)
const tool = computed(() => toolById(pass.value.tool))
const reduced = useReducedMotion()

const root = ref<HTMLElement>()
const tabs = ref<HTMLButtonElement[]>([])
const tablist = ref<HTMLElement>()

// On a phone the five words scroll sideways: the chosen one is always brought fully into view.
function keepVisible() {
  const list = tablist.value
  const tab = tabs.value[index.value]
  if (!list || !tab || list.scrollWidth <= list.clientWidth) return
  const from = list.getBoundingClientRect()
  const at = tab.getBoundingClientRect()
  const shift = at.left < from.left ? at.left - from.left : at.right > from.right ? at.right - from.right : 0
  if (shift) list.scrollTo({ left: list.scrollLeft + shift, behavior: reduced.value ? 'auto' : 'smooth' })
}
watch(index, () => nextTick(keepVisible))

let tour: ReturnType<typeof setInterval> | undefined
let croakTimer: ReturnType<typeof setTimeout> | undefined
function stopTour() {
  clearInterval(tour)
  tour = undefined
}

function choose(i: number) {
  stopTour()
  index.value = i
  replay.value++
}

// Left and right arrows, Home and End move along the five words.
function keys(event: KeyboardEvent, i: number) {
  const last = passes.length - 1
  const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last }[event.key]
  if (to === undefined) return
  event.preventDefault()
  const next = (to + passes.length) % passes.length
  choose(next)
  tabs.value[next]?.focus()
}

function hear() {
  stopTour()
  clearTimeout(croakTimer)
  croaking.value = false
  const length = croak()
  requestAnimationFrame(() => (croaking.value = true))
  croakTimer = setTimeout(() => (croaking.value = false), Math.max(length, 480))
}

let seen = false
function watchArrival(entry: IntersectionObserverEntry | undefined) {
  if (!entry) return
  if (!entry.isIntersecting) return stopTour()
  if (seen || reduced.value) return
  seen = true
  // Only when the visitor scrolls the section into view: it was below the window when it was first seen.
  if (entry.boundingClientRect.top < (entry.rootBounds?.height ?? window.innerHeight) * 0.6) return
  index.value = 0
  replay.value++
  tour = setInterval(() => {
    if (index.value >= passes.length - 1) return stopTour()
    index.value++
    replay.value++
  }, 2400)
}

let observer: IntersectionObserver | undefined
let sizer: ResizeObserver | undefined
onMounted(() => {
  if (tablist.value) {
    sizer = new ResizeObserver(() => keepVisible())
    sizer.observe(tablist.value)
  }
  if (!root.value) return
  observer = new IntersectionObserver((entries) => watchArrival(entries.at(-1)), { rootMargin: '0px 0px -25% 0px' })
  observer.observe(root.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  sizer?.disconnect()
  stopTour()
  clearTimeout(croakTimer)
})

const stageLabel = computed(
  () =>
    ({
      draw: 'A frog being drawn pixel by pixel on an empty canvas, with its colours beside it.',
      sound: 'The frog with its croak drawn as a sound wave from its mouth.',
      scene: 'The frog sitting on a lily pad in a pond with reeds.',
      play: 'The frog hopping to the far lily pad, with the editor’s selection around it.',
      share: 'The finished game: the green frog hops above the far pad, croaking, and a teammate’s cursor has added a blue friend on the near one.',
    })[pass.value.id],
)

const joiner = (i: number) => (i < otherTools.length - 2 ? ', ' : i === otherTools.length - 2 ? ' and ' : '.')
</script>

<template>
  <Sheet>
    <div ref="root" class="wt4-grid">
      <Title class="wt4-head" :title="title" :lede="lede" />

      <div class="wt4-stage">
        <div id="wt4-panel" role="tabpanel" :aria-labelledby="`wt4-tab-${pass.id}`" class="wt4-picture">
          <Stage :pass="index + 1" :replay="replay" :croaking="croaking" :label="stageLabel" />
          <UButton
            v-if="pass.id === 'sound'"
            class="wt4-hear"
            color="neutral"
            variant="solid"
            icon="i-lucide-volume-2"
            label="Hear the croak"
            @click="hear"
          />
        </div>

        <div ref="tablist" class="wt4-tabs" role="tablist" aria-label="The frog’s five passes">
          <button
            v-for="(p, i) in passes"
            :id="`wt4-tab-${p.id}`"
            :key="p.id"
            ref="tabs"
            type="button"
            role="tab"
            class="wt4-tab"
            :class="{ 'wt4-on': index === i }"
            :aria-selected="index === i"
            aria-controls="wt4-panel"
            :tabindex="index === i ? 0 : -1"
            @click="choose(i)"
            @keydown="keys($event, i)"
          >
            <span class="wt4-word">{{ p.word }}</span>
            <span class="wt4-tool">{{ toolById(p.tool).name }}</span>
          </button>
        </div>
      </div>

      <div class="wt4-side">
        <div class="wt4-detail">
          <p class="wt4-name">{{ tool.name }}</p>
          <p class="wt4-line">{{ pass.line }}</p>
          <p class="wt4-open">
            <a :href="tool.url" target="_blank" rel="noopener" class="wt4-link">
              {{ pass.open }}<UIcon name="i-lucide-arrow-up-right" class="wt4-arrow" aria-hidden="true" />
            </a>
            <span v-if="pass.runs" class="wt4-runs">{{ pass.runs }}</span>
          </p>
        </div>

        <div class="wt4-actions">
          <Action :label="primary" />
          <Action :label="seeAll.label" kind="ghost" :href="seeAll.href" />
        </div>
      </div>

      <p class="wt4-more">
        Also in The Workshop:
        <template v-for="(t, i) in otherTools" :key="t.id">
          <a v-if="t.url" :href="t.url" target="_blank" rel="noopener">{{ t.name }}</a>
          <span v-else class="wt4-soon">{{ t.name }} (coming soon)</span>{{ joiner(i) }}
        </template>
      </p>
    </div>
  </Sheet>
</template>

<style scoped>
.wt4-grid {
  display: grid;
  grid-template-areas:
    'head'
    'stage'
    'side'
    'more';
  gap: 32px;
}

.wt4-head {
  grid-area: head;
}

.wt4-stage {
  grid-area: stage;
  min-width: 0;
}

.wt4-picture {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

.wt4-soon {
  white-space: nowrap;
}

.wt4-hear {
  position: absolute;
  right: 12px;
  bottom: 12px;
  min-height: 44px;
  padding-inline: 14px;
  border-radius: 8px;
}

.wt4-tabs {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  margin-top: 12px;
}

.wt4-tab {
  display: grid;
  align-content: start;
  gap: 2px;
  min-height: 48px;
  padding: 14px 0 6px;
  box-shadow: inset 0 1px 0 var(--k2-rule);
  color: var(--k2-muted);
  text-align: center;
  cursor: pointer;
  transition:
    color 0.2s var(--k2-ease),
    box-shadow 0.25s var(--k2-ease);
}

.wt4-word {
  font-family: var(--font-heading);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.15;
}

/* On a phone the verbs stand alone: the chosen tool's name is the heading under them. */
.wt4-tool {
  display: none;
}

.wt4-tab:hover,
.wt4-on {
  color: var(--k2-ink);
}

.wt4-on {
  box-shadow: inset 0 3px 0 var(--k2-ink);
}

.wt4-tab:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--k2-ink);
  outline-offset: -2px;
}

.wt4-side {
  display: flex;
  grid-area: side;
  flex-direction: column;
}

.wt4-detail {
  display: grid;
  gap: 10px;
}

.wt4-name {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.1;
}

.wt4-line {
  max-width: 30em;
  min-height: 4.5em;
  margin: 0;
  color: var(--k2-text);
  font-size: 17px;
  line-height: 1.5;
  text-wrap: pretty;
}

.wt4-open {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 16px;
  margin: -2px 0 0;
}

.wt4-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 44px;
  color: var(--k2-ink);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: #17181c40;
  text-underline-offset: 5px;
}

.wt4-link:hover {
  text-decoration-color: currentColor;
}

.wt4-arrow {
  width: 16px;
  height: 16px;
}

.wt4-runs {
  color: var(--k2-muted);
  font-size: 14px;
}

.wt4-actions {
  display: grid;
  gap: 8px;
  margin-top: 16px;
}

.wt4-actions :deep(.k2-action) {
  border-radius: 8px;
}

.wt4-more {
  grid-area: more;
  max-width: 34em;
  margin: 0;
  color: var(--k2-muted);
  font-size: 15px;
  line-height: 1.6;
}

.wt4-more a {
  color: var(--k2-text);
  text-decoration: underline;
  text-decoration-color: #17181c33;
  text-underline-offset: 3px;
}

.wt4-more a:hover {
  color: var(--k2-ink);
  text-decoration-color: currentColor;
}

.wt4-link:focus-visible,
.wt4-more a:focus-visible {
  border-radius: 2px;
  outline: 2px solid var(--k2-ink);
  outline-offset: 2px;
}

@container kit-section (min-width: 640px) {
  .wt4-tab {
    min-height: 64px;
    text-align: left;
  }

  .wt4-word {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  .wt4-tool {
    display: block;
    font-size: 14px;
    line-height: 1.3;
  }

  .wt4-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
}

/* Desktop: the title across the top, the picture with its five words on the left (two thirds), the chosen tool
   and the actions beside it, the other tools in one line under everything. */
@container kit-section (min-width: 1024px) {
  .wt4-grid {
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    grid-template-areas:
      'head head'
      'stage side'
      'more more';
    column-gap: 56px;
    row-gap: 40px;
  }

  .wt4-side {
    align-self: center;
    padding-bottom: 48px;
  }

  .wt4-more {
    max-width: none;
    margin-top: -8px;
  }

  .wt4-name {
    font-size: 30px;
  }

  .wt4-line {
    min-height: 3em;
    font-size: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wt4-tab {
    transition: none;
  }
}
</style>
