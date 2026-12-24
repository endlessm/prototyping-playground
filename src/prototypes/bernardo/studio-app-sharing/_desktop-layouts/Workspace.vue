<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import AppWindow from '../_hifi/AppWindow.vue'
import HomePage from '../_card/HomePage.vue'
import { currentNode, firstRound } from '../_card/model'
import { threads } from '../_data/comments'
import PersistentChat from './PersistentChat.vue'
import ReviewTools from './ReviewTools.vue'
import { layouts, type LayoutId, type ReviewTool } from './layouts'

const props = defineProps<{ layout: LayoutId }>()
const treatment = computed(() =>
  layouts.find((item) => item.id === props.layout)!,
)
const views = [
  { name: 'Home', icon: 'i-lucide-app-window' },
  { name: 'Program details', icon: 'i-lucide-file-text' },
  { name: 'Join a cohort', icon: 'i-lucide-app-window' },
]
const view = ref('Home')
const tool = ref<ReviewTool | null>(null)
const panel = ref<HTMLElement>()
const trigger = ref<HTMLElement | null>(null)
const chat = ref<InstanceType<typeof PersistentChat>>()
const selected = ref(1)
const alternates = [currentNode(), ...firstRound()]
const active = ref('current')
const committed = ref('current')
const replies = ref<Record<number, string[]>>({})
const resolved = ref<number[]>(
  threads.filter((thread) => 'resolved' in thread).map((thread) => thread.n),
)
const message = ref('')
const alt = computed(
  () => alternates.find((item) => item.id === active.value) ?? alternates[0]!,
)
const location = computed(() => {
  if (props.layout === 'dock') return 'left'
  if (
    props.layout === 'drawer' ||
    (props.layout === 'filmstrip' && tool.value === 'alternates')
  )
    return 'bottom'
  return 'canvas'
})
const populated = computed(() => Boolean(tool.value))
const bindings = computed(() => ({
  tool: tool.value!,
  selected: selected.value,
  alternates,
  active: active.value,
  committed: committed.value,
  replies: replies.value,
  resolved: resolved.value,
}))
async function close(restore = true) {
  tool.value = null
  active.value = committed.value
  if (restore) {
    await nextTick()
    trigger.value?.focus()
  }
}
async function show(next: ReviewTool, event?: Event, id?: number) {
  if (id === undefined && tool.value === next) {
    await close()
    return
  }
  if (event?.currentTarget instanceof HTMLElement)
    trigger.value = event.currentTarget
  else if (id !== undefined && document.activeElement instanceof HTMLElement)
    trigger.value = document.activeElement
  if (id !== undefined) selected.value = id
  tool.value = next
  view.value = 'Home'
  await nextTick()
  panel.value?.querySelector<HTMLElement>('[data-panel-heading]')?.focus()
}
function switchView(name: string) {
  view.value = name
  if (name !== 'Home') void close(false)
}
function remember(id: number, text: string) {
  replies.value = {
    ...replies.value,
    [id]: [...(replies.value[id] ?? []), text],
  }
}
function resolve(id: number) {
  resolved.value = resolved.value.includes(id)
    ? resolved.value.filter((item) => item !== id)
    : [...resolved.value, id]
}
function apply() {
  committed.value = active.value
  message.value = alt.value.name + ' applied to this preview.'
}
function onEscape(event: KeyboardEvent) {
  if (tool.value && panel.value?.contains(document.activeElement)) {
    event.stopPropagation()
    void close()
  }
}

const listeners = {
  close: () => close(),
  comment: (id: number) => {
    selected.value = id
  },
  preview: (id: string) => {
    active.value = id
  },
  use: apply,
  reply: remember,
  resolve,
  compose: (text: string) => chat.value?.append('Comment: “' + text + '”'),
}
</script>

<template>
  <div class="workspace" :data-layout="layout" @keydown.esc="onEscape">
    <AppWindow
      :active="view"
      version="v03"
      share="never"
      share-to="Hi-Fi/2 Share"
    >
      <template #tree>
        <nav aria-label="Views" class="view-tree">
          <div class="view-context">
            <span class="font-heading text-sm font-semibold text-highlighted"
              >Program discovery</span
            >
            <span class="text-xs text-muted">System · Endless Studios</span>
          </div>
          <div class="view-list">
            <button
              v-for="item in views"
              :key="item.name"
              type="button"
              class="view-button"
              :aria-current="view === item.name ? 'page' : undefined"
              @click="switchView(item.name)"
            >
              <UIcon :name="item.icon" class="size-4 shrink-0 text-muted" />
              {{ item.name }}
            </button>
          </div>
          <div
            v-if="populated && location === 'left'"
            ref="panel"
            class="left-review"
          >
            <ReviewTools v-bind="bindings" v-on="listeners" />
          </div>
          <div class="view-bottom">
            <span class="text-xs text-muted"
              >{{ treatment.title }} · Layout study</span
            >
            <a href="#workspace-chat" class="small-chat text-sm font-medium"
              >Go to chat ↓</a
            >
          </div>
        </nav>
      </template>

      <template #comments>
        <div
          v-if="layout !== 'rail'"
          class="tools"
          role="group"
          aria-label="Workspace review tools"
        >
          <UButton
            :icon="'i-lucide-panels-top-left'"
            :aria-pressed="tool === 'alternates'"
            label="Alternatives"
            size="sm"
            color="neutral"
            :variant="tool === 'alternates' ? 'soft' : 'ghost'"
            @click="show('alternates', $event)"
          />
          <UButton
            :icon="'i-lucide-messages-square'"
            :aria-pressed="tool === 'comments'"
            label="Comments"
            size="sm"
            color="neutral"
            :variant="tool === 'comments' ? 'soft' : 'ghost'"
            @click="show('comments', $event)"
          />
        </div>
        <UBadge v-else color="neutral" variant="soft">Tool rail</UBadge>
      </template>

      <template #canvas>
        <div
          class="canvas-stage"
          :class="{ 'inspector-open': layout === 'inspector' && populated }"
        >
          <div
            v-if="layout === 'rail'"
            class="tool-rail"
            role="group"
            aria-label="Canvas tool rail"
          >
            <UButton
              icon="i-lucide-panels-top-left"
              aria-label="Alternatives"
              :aria-pressed="tool === 'alternates'"
              color="neutral"
              :variant="tool === 'alternates' ? 'soft' : 'ghost'"
              @click="show('alternates', $event)"
            />
            <UButton
              icon="i-lucide-messages-square"
              aria-label="Comments"
              :aria-pressed="tool === 'comments'"
              color="neutral"
              :variant="tool === 'comments' ? 'soft' : 'ghost'"
              @click="show('comments', $event)"
            />
          </div>
          <div class="canvas-paper" :class="{ 'no-heading': view === 'Home' }">
            <template v-if="view === 'Home'">
              <HomePage
                :base="alt.base"
                :tweaks="alt.tweaks"
                :pins="layout === 'filmstrip'"
                @pin="show('comments', undefined, $event)"
              />
              <div
                v-if="message"
                class="canvas-status text-xs text-muted"
                role="status"
              >
                {{ message }}
              </div>
            </template>
            <section
              v-else-if="view === 'Program details'"
              class="canvas-placeholder"
            >
              <UBadge color="info" variant="soft">Sample program</UBadge>
              <h1 class="font-heading text-2xl font-semibold text-highlighted">
                Game Makers · Spring
              </h1>
              <p class="text-muted">
                Learn game making by building a playable scene with your cohort.
              </p>
              <UButton
                label="View the join screen"
                trailing-icon="i-lucide-arrow-right"
                @click="switchView('Join a cohort')"
              />
            </section>
            <HomePage v-else state="joined" />
          </div>
          <div
            v-if="populated && location === 'canvas'"
            ref="panel"
            class="canvas-review"
            :class="{
              inset: layout === 'inspector',
              'pinned-review': layout === 'filmstrip',
            }"
          >
            <ReviewTools v-bind="bindings" v-on="listeners" />
          </div>
        </div>
      </template>

      <template #strip>
        <div
          v-if="populated && location === 'bottom'"
          ref="panel"
          class="bottom-review"
          :class="{ filmstrip: layout === 'filmstrip' }"
        >
          <template v-if="layout === 'filmstrip' && tool === 'alternates'">
            <div class="filmbar">
              <h2
                tabindex="-1"
                data-panel-heading
                class="text-sm font-semibold text-highlighted"
              >
                Access code alternatives
              </h2>
              <UButton
                icon="i-lucide-x"
                aria-label="Close review tools"
                color="neutral"
                variant="ghost"
                size="xs"
                @click="close()"
              />
            </div>
            <div class="frames">
              <button
                v-for="option in alternates"
                :key="option.id"
                type="button"
                class="mini-frame"
                :aria-pressed="active === option.id"
                @click="active = option.id"
              >
                <span
                  class="mini-preview"
                  :data-shape="option.base"
                  aria-hidden="true"
                  ><span /><span /><span /></span
                ><span>{{ option.name }}</span>
              </button>
              <UButton
                label="Apply to preview"
                size="xs"
                color="neutral"
                variant="outline"
                :disabled="active === committed"
                @click="apply"
              />
            </div>
          </template>
          <ReviewTools v-else horizontal v-bind="bindings" v-on="listeners" />
        </div>
      </template>

      <template #chat><PersistentChat ref="chat" :view="view" /></template>
    </AppWindow>
  </div>
</template>

<style scoped>
.workspace {
  color: var(--ui-text);
}
.workspace :deep(.grid.h-screen) {
  height: 100dvh;
}
.workspace :deep(.grid.h-screen > .grid) {
  grid-template-columns: 52px clamp(155px, 16vw, 240px) minmax(0, 1fr) clamp(
      252px,
      24vw,
      352px
    );
}
.workspace[data-layout='dock'] :deep(.grid.h-screen > .grid) {
  grid-template-columns: 52px clamp(190px, 19vw, 276px) minmax(0, 1fr) clamp(
      252px,
      24vw,
      352px
    );
}
.workspace :deep(.relative.min-h-0 > .h-full.overflow-auto) {
  padding: clamp(8px, 1.35vw, 24px);
}
.view-tree {
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  border-inline-end: 1px solid var(--ui-border);
}
.view-context {
  display: grid;
  gap: 3px;
  padding: 12px;
}
.view-list {
  display: grid;
  gap: 2px;
  padding: 0 8px 8px;
}
.view-button {
  cursor: pointer;
  display: flex;
  min-height: 34px;
  gap: 8px;
  align-items: center;
  border-radius: 6px;
  text-align: start;
  padding: 3px 7px;
  font-size: 13px;
}
.view-button:hover,
.view-button[aria-current='page'] {
  background: var(--ui-bg-elevated);
}
.view-button[aria-current='page'] {
  font-weight: 650;
}
.view-button:focus-visible,
.mini-frame:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: -2px;
}
.view-bottom {
  margin-top: auto;
  padding: 9px;
  border-top: 1px solid var(--ui-border);
}
.small-chat {
  display: none;
}
.left-review {
  flex: 1;
  min-height: 180px;
  overflow: hidden;
  border-top: 1px solid var(--ui-border);
}
.tools {
  display: flex;
  gap: 2px;
  align-items: center;
  flex-wrap: wrap;
}
.canvas-stage {
  position: relative;
  min-height: 100%;
  min-width: 0;
}
.canvas-stage.inspector-open {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(190px, 34%);
  align-items: start;
  gap: 9px;
}
.canvas-paper {
  width: 100%;
  max-width: 965px;
  min-width: 0;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--ui-border);
  border-radius: 11px;
  background: var(--ui-bg);
}
.canvas-paper :deep(main) {
  padding-inline: clamp(12px, 2.5vw, 38px);
}
.canvas-paper :deep(header) {
  padding-inline: clamp(12px, 2vw, 26px);
}
.canvas-placeholder {
  display: grid;
  gap: 10px;
  justify-items: start;
  padding: 28px;
}
.canvas-status {
  padding: 8px 12px;
  border-top: 1px solid var(--ui-border);
}
.canvas-review {
  position: absolute;
  top: 46px;
  left: 44px;
  width: min(330px, calc(100% - 49px));
  height: min(420px, 82%);
  min-height: 230px;
  background: var(--ui-bg);
  box-shadow: 0 12px 32px #1d293d30;
  border: 1px solid var(--ui-border);
  border-radius: 10px;
  z-index: 4;
  overflow: hidden;
}
.canvas-review.inset {
  position: sticky;
  top: 0;
  left: auto;
  width: 100%;
  height: min(580px, 64vh);
  box-shadow: none;
}
.workspace[data-layout='rail'] .canvas-review {
  top: 158px;
}
.pinned-review {
  top: 114px;
  left: auto;
  right: 10px;
}
.tool-rail {
  position: absolute;
  top: 7px;
  left: 4px;
  z-index: 3;
  display: grid;
  place-items: center;
  gap: 3px;
  padding: 3px;
  border-radius: 8px;
  background: var(--ui-bg);
  border: 1px solid var(--ui-border);
}
.workspace[data-layout='rail'] .canvas-paper {
  width: calc(100% - 44px);
  margin-inline-start: 44px;
}
.bottom-review {
  height: clamp(170px, 32vh, 300px);
  min-height: 0;
  border-top: 1px solid var(--ui-border);
  background: var(--ui-bg);
}
.filmstrip {
  height: auto;
  min-height: 104px;
}
.filmbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px;
}
.frames {
  display: flex;
  overflow-x: auto;
  align-items: center;
  gap: 8px;
  padding: 5px 8px 9px;
}
.mini-frame {
  flex: 0 0 80px;
  border: 1px solid var(--ui-border);
  padding: 4px;
  border-radius: 7px;
  font-size: 10px;
  text-align: start;
  cursor: pointer;
}
.mini-frame[aria-pressed='true'] {
  border-color: var(--ui-primary);
  background: var(--ui-bg-elevated);
}
.mini-preview {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 22px;
  padding: 4px;
  margin-bottom: 4px;
  background: var(--ui-bg-muted);
  border-radius: 3px;
}
.mini-preview span {
  flex: 1;
  height: 9px;
  background: var(--ui-bg-accented);
  border: 1px solid var(--ui-border);
  border-radius: 2px;
}
.mini-preview:not([data-shape='boxes']) span:first-child {
  flex: 4;
}
.mini-preview:not([data-shape='boxes']) span:last-child {
  background: var(--ui-primary);
}
@media (max-width: 1000px) {
  .workspace :deep(.grid.h-screen > .grid),
  .workspace[data-layout='dock'] :deep(.grid.h-screen > .grid) {
    grid-template-columns: 39px 147px minmax(0, 1fr) 252px;
  }
  .canvas-stage.inspector-open {
    grid-template-columns: minmax(0, 1fr);
  }
  .canvas-review.inset {
    position: relative;
    height: 270px;
  }
}
@media (max-width: 800px) {
  .workspace :deep(.grid.h-screen) {
    height: auto;
    overflow: visible;
  }
  .workspace :deep(.grid.h-screen > .grid),
  .workspace[data-layout='dock'] :deep(.grid.h-screen > .grid) {
    grid-template-columns: minmax(0, 1fr);
  }
  .workspace :deep(nav[aria-label='Studio']) {
    display: none;
  }
  .workspace :deep(.grid.h-screen > .grid > .relative.grid) {
    grid-template-rows: auto minmax(440px, 1fr) auto;
  }
  .workspace :deep(.grid.h-screen > .grid > .relative.grid > div:first-child) {
    flex-wrap: wrap;
    min-height: 48px;
    padding-block: 5px;
  }
  .workspace
    :deep(.grid.h-screen > .grid > .relative.grid > div:first-child > div) {
    flex-wrap: wrap;
  }
  .view-context {
    padding-block: 6px;
  }
  .view-list {
    display: flex;
    flex-wrap: wrap;
  }
  .view-bottom {
    display: flex;
    justify-content: space-between;
    gap: 6px;
  }
  .small-chat {
    display: block;
  }
  .left-review {
    flex: auto;
    height: 245px;
  }
  .canvas-review {
    top: 66px;
  }
}
</style>
