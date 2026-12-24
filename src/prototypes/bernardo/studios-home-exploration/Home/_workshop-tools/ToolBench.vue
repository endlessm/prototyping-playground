<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import KitAction from '../_kit/KitAction.vue'
import { useSection } from '../_kit/motion'
import JourneyStage from './JourneyStage.vue'
import { groups, thumbs, toolColor, tools, toolsIn, type Tool, type ToolId } from './tools'

// Every tool in a list beside one window. Choosing a tool opens it in the window, a picture of the real tool (or a
// drawn piece of it), where a pointer moves in and uses it once. The list is a set of tabs: arrows move between them.
const props = withDefaults(defineProps<{ start?: ToolId }>(), { start: 'pixel-stitch' })

const { reduced } = useSection()
const current = ref<ToolId>(props.start)
const tool = computed(() => tools.find((item) => item.id === current.value)!)
const colors = computed(() => toolColor(tool.value))

// Where the pointer comes to rest on each picture, in percent of its width and height.
const targets: Partial<Record<ToolId, [number, number]>> = {
  'pixel-stitch': [66, 36],
  'melody-loom': [11, 79],
  patchworkshop: [53, 40],
  'whispering-well': [84, 64],
  nameforge: [50, 76],
  signposting: [44, 52],
  skillweaver: [27, 47],
  godot: [72, 70],
  backstitch: [62, 46],
}
const target = computed(() => targets[current.value])

// The drawn tools stand in for pictures that would only show a start page.
const drawn = (item: Tool) => item.id === 'godot' || item.id === 'backstitch'

const ordered = groups.flatMap((group) => toolsIn(group.id))
const tabs = ref<HTMLButtonElement[]>([])

function choose(id: ToolId) {
  current.value = id
}

async function move(event: KeyboardEvent) {
  const index = ordered.findIndex((item) => item.id === current.value)
  const last = ordered.length - 1
  const next =
    event.key === 'ArrowDown' || event.key === 'ArrowRight'
      ? (index + 1) % ordered.length
      : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
        ? (index - 1 + ordered.length) % ordered.length
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? last
            : -1
  if (next < 0) return
  event.preventDefault()
  current.value = ordered[next]!.id
  await nextTick()
  const tab = tabs.value.find((el) => el.dataset.tool === current.value)
  tab?.focus()
  tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
// On a phone the bar has room for the site's name only.
const site = (url: string) => new URL(url).hostname
</script>

<template>
  <div
    class="wtb"
    :style="{ '--wtb-color': colors.color, '--wtb-ink': colors.ink, '--wtb-soft': colors.soft }"
  >
    <div class="wtb-list" role="tablist" aria-label="Workshop tools" aria-orientation="vertical" @keydown="move">
      <template v-for="group in groups" :key="group.id">
        <p class="wtb-group" aria-hidden="true">{{ group.label }}</p>
        <button
          v-for="item in toolsIn(group.id)"
          :id="`wtb-tab-${item.id}`"
          ref="tabs"
          :key="item.id"
          type="button"
          role="tab"
          class="wtb-tab"
          :data-tool="item.id"
          :aria-selected="item.id === current"
          aria-controls="wtb-window"
          :tabindex="item.id === current ? 0 : -1"
          :style="{
            '--wtb-tab-color': toolColor(item).color,
            '--wtb-tab-ink': toolColor(item).ink,
            '--wtb-tab-soft': toolColor(item).soft,
          }"
          @click="choose(item.id)"
        >
          <span class="wtb-icon" aria-hidden="true">
            <img v-if="item.mark" :src="item.mark" alt="" width="18" height="18" />
            <UIcon v-else :name="item.icon" class="size-4" />
          </span>
          <span class="wtb-tab-text">
            <span class="wtb-tab-name">{{ item.name }}</span>
            <span class="wtb-tab-tag">{{ item.soon ? 'Coming soon' : item.tag }}</span>
          </span>
        </button>
      </template>
    </div>

    <div id="wtb-window" class="wtb-window" role="tabpanel" :aria-labelledby="`wtb-tab-${tool.id}`">
      <div class="wtb-bar" aria-hidden="true">
        <span class="wtb-dots"><i /><i /><i /></span>
        <span class="wtb-address">
          <UIcon :name="tool.url ? 'i-lucide-lock' : 'i-lucide-clock'" class="size-3.5 flex-none" />
          <span class="wtb-address-full">{{ tool.url ? host(tool.url) : 'Baby Godot · coming soon' }}</span>
          <span class="wtb-address-short">{{ tool.url ? site(tool.url) : 'Coming soon' }}</span>
        </span>
      </div>

      <div :key="tool.id" class="wtb-screen" :class="{ 'wtb-still': reduced }">
        <div v-if="drawn(tool)" class="wtb-drawn">
          <div class="wtb-drawn-inner">
            <JourneyStage :step="tool.id" />
          </div>
        </div>
        <div v-else-if="tool.soon" class="wtb-soon">
          <img v-if="tool.mark" :src="tool.mark" alt="" width="72" height="72" />
          <p class="wtb-soon-name">{{ tool.name }}</p>
          <span class="wtb-soon-badge">Coming soon</span>
        </div>
        <template v-else>
          <img
            class="wtb-shot wtb-shot-wide"
            :src="tool.shot"
            :alt="`${tool.name} at work`"
            :style="{ objectPosition: tool.id === 'endstar' ? '50% 50%' : '0 0' }"
          />
          <img class="wtb-shot wtb-shot-close" :src="thumbs[tool.id] ?? tool.shot" :alt="`${tool.name} at work`" />
        </template>
        <span
          v-if="target && !reduced"
          class="wtb-pointer"
          aria-hidden="true"
          :style="{ left: `${target[0]}%`, top: `${target[1]}%` }"
        >
          <span class="wtb-ripple" />
          <UIcon name="i-lucide-mouse-pointer-2" class="wtb-arrow size-6" />
        </span>
      </div>

      <div class="wtb-caption">
        <div class="wtb-caption-text">
          <h3 class="wtb-name">
            {{ tool.name }}
            <span class="wtb-tag">{{ tool.tag }}</span>
          </h3>
          <p class="wtb-makes">{{ tool.makes }}</p>
          <p class="wtb-meta">
            <span><UIcon name="i-lucide-monitor" class="size-4" aria-hidden="true" />{{ tool.runs }}</span>
            <span v-if="tool.exports"><UIcon name="i-lucide-file-output" class="size-4" aria-hidden="true" />{{ tool.exports }}</span>
          </p>
        </div>
        <KitAction
          v-if="tool.url"
          class="wtb-open"
          kind="secondary"
          :label="`Open ${tool.name}`"
          :href="tool.url"
        />
        <span v-else class="wtb-later">No link yet</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wtb {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

/* A phone or tablet: the tools as one row of tabs that scrolls sideways, cropped at the edge. */
.wtb-list {
  display: flex;
  gap: 8px;
  margin-inline: calc(var(--kit-gutter) * -1);
  padding: 4px var(--kit-gutter) 8px;
  overflow-x: auto;
  scrollbar-width: none;
}

.wtb-group {
  display: none;
}

.wtb-tab {
  display: flex;
  min-height: 48px;
  flex: none;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 6px;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-md);
  background: #fff;
  color: var(--kit-ink);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.wtb-tab:hover {
  border-color: color-mix(in srgb, var(--wtb-tab-color) 50%, #e2e8f0);
}

.wtb-tab[aria-selected='true'] {
  border-color: var(--wtb-tab-ink);
  background: var(--wtb-tab-soft);
  box-shadow: inset 0 0 0 1px var(--wtb-tab-ink);
}

.wtb-tab:focus-visible {
  outline: 2px solid var(--wtb-tab-ink);
  outline-offset: 2px;
}

/* White with a ring of the tool's colour, so the tile reads on the section's tint, whatever the tool's colour. */
.wtb-icon {
  display: grid;
  width: 34px;
  height: 34px;
  flex: none;
  place-items: center;
  border-radius: var(--kit-radius-sm);
  background: #fff;
  box-shadow:
    inset 0 0 0 1.5px color-mix(in srgb, var(--wtb-tab-color) 70%, var(--wtb-tab-ink)),
    0 1px 2px #0f172a14;
  color: var(--wtb-tab-ink);
}

.wtb-tab[aria-selected='true'] .wtb-icon {
  background: #fff;
}

.wtb-tab-text {
  display: grid;
}

.wtb-tab-name {
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
  white-space: nowrap;
}

.wtb-tab-tag {
  color: var(--kit-muted);
  font-size: 13px;
  line-height: 18px;
  white-space: nowrap;
}

.wtb-window {
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-lg);
  background: #fff;
  box-shadow: 0 30px 60px -36px #0f172a66;
}

.wtb-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.wtb-dots {
  display: flex;
  gap: 6px;
}

.wtb-dots i {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #cbd5e1;
}

.wtb-address {
  display: inline-flex;
  min-width: 0;
  flex: 1;
  align-items: center;
  gap: 6px;
  overflow: hidden;
  padding: 4px 10px;
  border-radius: 999px;
  background: #fff;
  box-shadow: inset 0 0 0 1px #e2e8f0;
  color: var(--kit-muted);
  font-size: 13px;
  line-height: 18px;
  white-space: nowrap;
}

.wtb-address-full,
.wtb-address-short {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wtb-address-full {
  display: none;
}

@container kit-section (min-width: 640px) {
  .wtb-address-full {
    display: block;
  }

  .wtb-address-short {
    display: none;
  }
}

/* The picture keeps one shape for every tool, so switching never moves the page. */
.wtb-screen {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--wtb-soft);
  animation: wtb-in 0.35s ease-out both;
  animation-play-state: var(--kit-play, running);
}

.wtb-shot {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* On a phone the whole tool would be too small to read, so the window shows its telling part, without a pointer. */
.wtb-shot-wide,
.wtb-screen:has(.wtb-shot-close) .wtb-pointer {
  display: none;
}

@container kit-section (min-width: 640px) {
  .wtb-shot-wide,
  .wtb-screen:has(.wtb-shot-close) .wtb-pointer {
    display: block;
  }

  .wtb-shot-close {
    display: none;
  }
}

/* A drawn tool is drawn at half size and doubled, so its pixel art and labels grow with the window. */
.wtb-drawn {
  position: absolute;
  inset: 0;
}

.wtb-drawn-inner {
  width: 50%;
  height: 50%;
  transform: scale(2);
  transform-origin: top left;
}

.wtb-drawn-inner :deep(.wtj-stage) {
  border-radius: 0;
}

.wtb-soon {
  display: grid;
  height: 100%;
  align-content: center;
  justify-items: center;
  gap: 10px;
  background-color: #f8fafc;
  background-image: repeating-linear-gradient(-45deg, transparent 0 14px, #e2e8f0 14px 15px);
}

.wtb-soon img {
  opacity: 0.7;
}

.wtb-soon-name {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
}

.wtb-soon-badge {
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--ui-text-highlighted);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
}

/* The pointer glides in, clicks once and rests. */
.wtb-pointer {
  position: absolute;
  width: 0;
  height: 0;
  animation: wtb-glide 1.1s 0.25s cubic-bezier(0.3, 0.7, 0.2, 1) both;
  animation-play-state: var(--kit-play, running);
}

.wtb-arrow {
  position: absolute;
  top: -3px;
  left: -3px;
  color: #0f172a;
  filter: drop-shadow(0 0 1px #fff) drop-shadow(0 2px 3px #0f172a66);
}

.wtb-ripple {
  position: absolute;
  top: -18px;
  left: -18px;
  width: 36px;
  height: 36px;
  border: 3px solid var(--wtb-color);
  border-radius: 999px;
  opacity: 0;
  animation: wtb-click 0.7s 1.35s ease-out both;
  animation-play-state: var(--kit-play, running);
}

@keyframes wtb-in {
  from {
    opacity: 0.4;
  }
  to {
    opacity: 1;
  }
}

@keyframes wtb-glide {
  from {
    opacity: 0;
    transform: translate(120px, 80px);
  }
  30% {
    opacity: 1;
  }
  to {
    opacity: 1;
    transform: translate(0, 0);
  }
}

@keyframes wtb-click {
  from {
    opacity: 1;
    transform: scale(0.3);
  }
  to {
    opacity: 0;
    transform: scale(1.4);
  }
}

.wtb-caption {
  display: grid;
  gap: 14px;
  min-height: 176px;
  align-content: start;
  padding: 18px 18px 20px;
  border-top: 1px solid #e2e8f0;
}

.wtb-caption-text {
  display: grid;
  gap: 6px;
}

.wtb-name {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
}

.wtb-tag {
  padding: 1px 9px;
  border-radius: 999px;
  background: var(--wtb-soft);
  color: var(--wtb-ink);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
}

.wtb-makes {
  margin: 0;
  color: var(--kit-text);
  font-size: 16px;
  line-height: 1.5;
  text-wrap: pretty;
}

.wtb-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin: 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 20px;
}

.wtb-meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.wtb-open {
  justify-content: center;
  min-height: 44px;
}

.wtb-later {
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 44px;
}

@container kit-section (min-width: 640px) {
  .wtb-caption {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    min-height: 132px;
    padding: 22px 24px;
  }

  .wtb-open {
    min-height: 40px;
  }
}

/* A desktop: the list on the left, grouped, the window beside it. */
@container kit-section (min-width: 1024px) {
  .wtb {
    grid-template-columns: 300px minmax(0, 1fr);
    gap: 32px;
    align-items: start;
  }

  .wtb-list {
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 0;
    overflow: visible;
  }

  .wtb-group {
    display: block;
    margin: 14px 0 4px 8px;
    color: var(--kit-muted);
    font-size: 13px;
    font-weight: 600;
    line-height: 18px;
  }

  .wtb-group:first-child {
    margin-top: 0;
  }

  .wtb-tab {
    min-height: 52px;
    border-color: transparent;
    background: transparent;
  }

  .wtb-tab:hover {
    border-color: #e2e8f0;
    background: #fff;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wtb-screen,
  .wtb-tab {
    animation: none;
    transition: none;
  }
}
</style>
