<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import type { BuilderRow, VersionEntry } from './arrangement'
import type { FontSet } from './useArrangement'

// The builder's list: one row per section, with its versions, a handle to move it and a control to hide it.
// Moving is written by hand (prototypes have no drag library): drag the handle, or focus it and press Space,
// the arrow keys, then Space again. Every move is announced to screen readers.

// `still`: the person asked for less motion, so the page has no opening to replay. `kept`: whether what the person
// changes is saved in the prototype (false: it stays on their screen; null: not known yet).
const props = defineProps<{ rows: BuilderRow[]; fonts: FontSet; still?: boolean; kept?: boolean | null }>()

const emit = defineEmits<{
  move: [from: number, to: number]
  version: [name: string, number: number]
  hide: [name: string, hidden: boolean]
  go: [name: string]
  reset: []
  replay: []
  fonts: [set: FontSet]
  close: []
}>()

const fontSets: { id: FontSet; label: string }[] = [
  { id: 'figtree-inter', label: 'Figtree + Inter' },
  { id: 'allo', label: 'Allo' },
]

const instructionsId = useId()
const announcement = ref('')
const resetOpen = ref(false)
const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

const movable = computed(() => props.rows.filter((row) => !row.locked).length)

function say(text: string) {
  // A repeated message is read again only if the region's text changes.
  announcement.value = announcement.value === text ? `${text}\u00a0` : text
}

const versionName = (number: number) => `v${String(number).padStart(2, '0')}`

function versionLabel(row: BuilderRow, entry: VersionEntry) {
  const mark = entry.status === 'picked' ? ', picked' : entry.status === 'rejected' ? ', rejected' : ''
  return `${row.name} ${versionName(entry.number)}${mark}`
}

const handles = new Map<string, HTMLElement>()
const list = ref<HTMLElement>()

function focusHandle(name: string) {
  nextTick(() => handles.get(name)?.focus())
}

// Keyboard: Space or Enter picks a section up, the arrows move it (the page follows), Space or Enter drops it,
// Escape puts it back.
const grab = ref<{ name: string; origin: number } | null>(null)

function indexOf(name: string) {
  return props.rows.findIndex((row) => row.name === name)
}

function onHandleKey(event: KeyboardEvent, name: string) {
  const index = indexOf(name)
  const total = movable.value
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault()
    if (!grab.value) {
      grab.value = { name, origin: index }
      say(`Picked up ${name}, position ${index + 1} of ${total}. Use the up and down arrows to move it, Space to drop it, Escape to cancel.`)
    } else {
      grab.value = null
      say(`${name} dropped at position ${index + 1} of ${total}.`)
    }
    return
  }
  if (!grab.value) return
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    event.preventDefault()
    const to = Math.max(0, Math.min(total - 1, index + (event.key === 'ArrowUp' ? -1 : 1)))
    if (to === index) {
      say(`${name} is already ${to === 0 ? 'first' : 'last before the footer'}.`)
      return
    }
    emit('move', index, to)
    focusHandle(name)
    say(`${name} moved to position ${to + 1} of ${total}.`)
  } else if (event.key === 'Escape') {
    event.preventDefault()
    const { origin } = grab.value
    grab.value = null
    if (origin !== index) emit('move', index, origin)
    focusHandle(name)
    say(`Move cancelled. ${name} is back at position ${origin + 1} of ${total}.`)
  }
}

function onHandleBlur(name: string) {
  // Focus leaves while the section is moving inside the list: that is the move itself, not a drop.
  setTimeout(() => {
    if (grab.value?.name === name && document.activeElement !== handles.get(name)) {
      grab.value = null
      say(`${name} dropped at position ${indexOf(name) + 1} of ${movable.value}.`)
    }
  }, 0)
}

// Pointer: the row follows the pointer and the others make room; the page changes once, on release.
const drag = ref<{
  name: string
  from: number
  to: number
  startY: number
  dy: number
  tops: number[]
  heights: number[]
  step: number
} | null>(null)

function onPointerDown(event: PointerEvent, name: string) {
  if (event.button !== 0) return
  const from = indexOf(name)
  // The rows in the order shown, read from the page: a template ref list doesn't follow reordering.
  const rows = [...(list.value?.querySelectorAll<HTMLElement>('[data-row]') ?? [])]
  const boxes = rows.map((item) => item.getBoundingClientRect())
  const step = boxes.length > 1 ? boxes[1]!.top - boxes[0]!.top : boxes[0]!.height
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  drag.value = {
    name,
    from,
    to: from,
    startY: event.clientY,
    dy: 0,
    tops: boxes.map((box) => box.top),
    heights: boxes.map((box) => box.height),
    step,
  }
}

function onPointerMove(event: PointerEvent) {
  const state = drag.value
  if (!state) return
  state.dy = event.clientY - state.startY
  const centre = state.tops[state.from]! + state.heights[state.from]! / 2 + state.dy
  let to = 0
  state.tops.forEach((top, index) => {
    if (index !== state.from && top + state.heights[index]! / 2 < centre) to++
  })
  state.to = Math.min(to, movable.value - 1)
}

function onPointerUp(name: string) {
  const state = drag.value
  if (!state) return
  drag.value = null
  if (state.to !== state.from) {
    emit('move', state.from, state.to)
    say(`${name} moved to position ${state.to + 1} of ${movable.value}.`)
  }
}

function cancelDrag() {
  if (!drag.value) return
  const { name } = drag.value
  drag.value = null
  say(`Move cancelled. ${name} stays where it was.`)
}

function rowStyle(index: number) {
  const state = drag.value
  if (!state) return undefined
  if (index === state.from) return { transform: `translateY(${state.dy}px)`, zIndex: 2, transition: 'none' }
  const { from, to, step } = state
  if (from < to && index > from && index <= to) return { transform: `translateY(${-step}px)` }
  if (from > to && index < from && index >= to) return { transform: `translateY(${step}px)` }
  return { transform: 'translateY(0)' }
}

const resetCancel = ref<{ $el: HTMLElement }>()

function openReset() {
  resetOpen.value = !resetOpen.value
  if (resetOpen.value) nextTick(() => resetCancel.value?.$el.focus())
}

function confirmReset() {
  resetOpen.value = false
  emit('reset')
  say(
    props.kept === false
      ? 'The page is back to the saved page.'
      : 'The page is back to its starting order, all on their first version and all shown.',
  )
}

function setHandle(name: string, el: unknown) {
  const node = (el as { $el?: HTMLElement } | null)?.$el ?? (el as HTMLElement | null)
  if (node) handles.set(name, node)
  else handles.delete(name)
}
</script>

<template>
  <aside class="sb-list" aria-label="Site builder" @keydown.esc="cancelDrag">
    <div class="sb-list-head">
      <h2 class="sb-list-title">Site builder</h2>
      <UButton
        color="neutral"
        variant="ghost"
        size="sm"
        icon="i-lucide-rotate-ccw"
        :aria-expanded="resetOpen"
        @click="openReset"
      >
        Reset
      </UButton>
      <UButton
        color="neutral"
        variant="ghost"
        size="sm"
        icon="i-lucide-panel-left-close"
        aria-label="Hide list"
        @click="emit('close')"
      />
    </div>

    <div v-if="resetOpen" class="sb-reset" role="group" aria-label="Reset the page">
      <p v-if="kept === false" class="sb-reset-text">Back to the saved page? Your changes here are dropped.</p>
      <p v-else class="sb-reset-text">Back to the starting page? Order, versions and hidden sections all reset.</p>
      <div class="sb-reset-actions">
        <UButton ref="resetCancel" color="neutral" variant="ghost" size="sm" @click="resetOpen = false">
          Cancel
        </UButton>
        <UButton color="neutral" size="sm" @click="confirmReset">Reset page</UButton>
      </div>
    </div>

    <p v-if="kept === false" class="sb-unkept">Your changes stay on your screen.</p>

    <p :id="instructionsId" class="sb-sr">
      Drag to move, or press Space, then the up and down arrows, then Space to drop.
    </p>

    <ol ref="list" class="sb-rows">
      <li class="sb-row sb-row-fixed">
        <span class="sb-lock" title="Always first"><UIcon name="i-lucide-lock" /></span>
        <span class="sb-name sb-name-fixed">Top bar</span>
        <span class="sb-note">Always first</span>
      </li>
      <li v-if="!still" class="sb-row sb-row-fixed">
        <span class="sb-lock"><UIcon name="i-lucide-sparkles" /></span>
        <span class="sb-name sb-name-fixed">Opening</span>
        <UButton color="neutral" variant="ghost" size="xs" icon="i-lucide-play" aria-label="Replay opening" @click="emit('replay')">
          Replay
        </UButton>
      </li>
      <li class="sb-row sb-row-fixed">
        <span class="sb-lock"><UIcon name="i-lucide-type" /></span>
        <span class="sb-name sb-name-fixed">Fonts</span>
        <div class="sb-versions" role="group" aria-label="Fonts">
          <button
            v-for="set in fontSets"
            :key="set.id"
            type="button"
            class="sb-version"
            :aria-pressed="set.id === fonts"
            @click="emit('fonts', set.id)"
          >
            {{ set.label }}
          </button>
        </div>
      </li>
      <li
        v-for="(row, index) in rows"
        :key="row.name"
        data-row
        class="sb-row"
        :class="{
          'sb-row-hidden': row.hidden,
          'sb-row-grabbed': grab?.name === row.name || drag?.name === row.name,
          'sb-row-still': reduced,
        }"
        :style="rowStyle(index)"
      >
        <span v-if="row.locked" class="sb-lock" title="Always last"><UIcon name="i-lucide-lock" /></span>
        <button
          v-else
          :ref="(el) => setHandle(row.name, el)"
          type="button"
          class="sb-handle"
          :aria-label="`Move ${row.name}`"
          :aria-describedby="instructionsId"
          :aria-pressed="grab?.name === row.name"
          @keydown="onHandleKey($event, row.name)"
          @blur="onHandleBlur(row.name)"
          @pointerdown="onPointerDown($event, row.name)"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp(row.name)"
          @lostpointercapture="cancelDrag"
        >
          <UIcon name="i-lucide-grip-vertical" />
        </button>

        <button
          type="button"
          class="sb-name"
          :disabled="row.hidden"
          :title="row.hidden ? 'Hidden' : `Go to ${row.name}`"
          @click="emit('go', row.name)"
        >
          {{ row.name }}
        </button>

        <UButton
          class="sb-eye"
          color="neutral"
          variant="ghost"
          size="xs"
          :icon="row.hidden ? 'i-lucide-eye-off' : 'i-lucide-eye'"
          :aria-label="row.hidden ? `Show ${row.name}` : `Hide ${row.name}`"
          @click="
            emit('hide', row.name, !row.hidden);
            say(`${row.name} ${row.hidden ? 'shown' : 'hidden'}.`)
          "
        />

        <div v-if="!row.locked || row.versions.length > 1" class="sb-versions" role="group" :aria-label="`${row.name} versions`">
          <button
            v-for="entry in row.versions"
            :key="entry.number"
            type="button"
            class="sb-version"
            :class="`sb-version-${entry.status}`"
            :aria-pressed="entry.number === row.shown"
            :aria-label="versionLabel(row, entry)"
            :disabled="row.hidden"
            @click="emit('version', row.name, entry.number)"
          >
            {{ versionName(entry.number) }}
            <UIcon v-if="entry.status === 'picked'" name="i-lucide-circle-check" class="sb-mark" />
            <UIcon v-else-if="entry.status === 'rejected'" name="i-lucide-circle-slash" class="sb-mark" />
          </button>
        </div>
      </li>
    </ol>

    <div class="sb-sr" aria-live="assertive" aria-atomic="true">{{ announcement }}</div>
  </aside>
</template>

<style scoped>
.sb-list {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  border-inline-end: 1px solid var(--ui-border);
  background: var(--ui-bg);
  font-family: var(--font-sans);
}

.sb-list-head {
  position: sticky;
  top: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 12px 12px 12px 20px;
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg);
}

.sb-list-title {
  flex: 1;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
}

.sb-rows {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 12px;
  list-style: none;
}

.sb-row {
  position: relative;
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  align-items: center;
  gap: 2px 4px;
  min-height: 44px;
  padding: 6px 6px 6px 4px;
  border-radius: 8px;
  background: var(--ui-bg);
  transition: transform 160ms ease;
}

.sb-row-still {
  transition: none;
}

.sb-row:hover {
  background: var(--ui-bg-elevated);
}

.sb-row-grabbed {
  background: var(--ui-bg);
  box-shadow:
    0 0 0 1px var(--ui-border-accented),
    0 8px 24px rgb(15 23 42 / 0.12);
}

.sb-row-fixed {
  grid-template-columns: 28px minmax(0, 1fr) auto;
}

.sb-handle,
.sb-lock {
  display: grid;
  width: 28px;
  height: 32px;
  place-items: center;
  border-radius: 6px;
  color: var(--ui-text-muted);
}

.sb-handle {
  cursor: grab;
  touch-action: none;
}

.sb-row-grabbed .sb-handle {
  cursor: grabbing;
  color: var(--ui-text-highlighted);
}

.sb-handle:hover {
  background: var(--ui-bg-accented);
  color: var(--ui-text-highlighted);
}

.sb-lock {
  color: var(--ui-text-dimmed);
}

.sb-name {
  overflow: hidden;
  padding: 4px 6px;
  border-radius: 6px;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 500;
  text-align: start;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sb-name:not(:disabled):hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.sb-name-fixed {
  color: var(--ui-text-muted);
}

.sb-note {
  padding-inline-end: 8px;
  color: var(--ui-text-muted);
  font-size: 12px;
}

.sb-row-hidden .sb-name {
  color: var(--ui-text-muted);
  text-decoration: line-through;
}

.sb-versions {
  display: flex;
  flex-wrap: wrap;
  grid-column: 2 / -1;
  gap: 4px;
  padding-inline-start: 6px;
}

.sb-version {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 26px;
  padding-inline: 8px;
  border: 1px solid var(--ui-border);
  border-radius: 6px;
  color: var(--ui-text-toned);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.sb-version:not(:disabled, [aria-pressed='true']):hover {
  border-color: var(--ui-border-accented);
  color: var(--ui-text-highlighted);
}

.sb-version[aria-pressed='true'] {
  border-color: var(--ui-text-highlighted);
  background: var(--ui-text-highlighted);
  color: var(--ui-bg);
}

.sb-version:disabled {
  opacity: 0.55;
}

.sb-mark {
  width: 13px;
  height: 13px;
}

.sb-version-rejected:not([aria-pressed='true']) {
  color: var(--ui-text-muted);
}

.sb-handle:focus-visible,
.sb-name:focus-visible,
.sb-version:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 1px;
}

.sb-reset {
  display: grid;
  gap: 10px;
  margin: 12px 12px 0;
  padding: 12px;
  border: 1px solid var(--ui-border);
  border-radius: 8px;
  background: var(--ui-bg-elevated);
}

.sb-reset-text {
  color: var(--ui-text);
  font-size: 14px;
}

.sb-unkept {
  margin: 10px 20px 0;
  color: var(--ui-text-muted);
  font-size: 13px;
}

.sb-reset-actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}

.sb-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
