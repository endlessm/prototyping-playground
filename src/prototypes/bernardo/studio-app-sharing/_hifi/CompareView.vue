<script setup lang="ts">
import { ref } from 'vue'
import Avatar from './Avatar.vue'
import HomeScreen from './HomeScreen.vue'
import ScreenFrame from './ScreenFrame.vue'

// Two versions of a view, compared three ways, each drawn as the whole page and scaled to fit, so
// screens that take the entire viewport compare as easily as small ones. Side by side (the default)
// puts them in two columns split by a line; Slide stacks them and a handle wipes from one to the
// other (drag it, or use the arrow keys on it); Diff stacks them in difference blend, inverted, so
// what matches turns white and only what moved or changed shows.
type Side = { name: 'v02' | 'v03'; who: 'Bernardo' | 'Ana'; status: 'Picked' | 'In the running'; when: string; isNew?: boolean }
defineProps<{ left: Side; right: Side; label?: string }>()
defineEmits<{ close: [] }>()

const mode = ref('side')
const modes = [
  { label: 'Side by side', value: 'side', icon: 'i-lucide-columns-2' },
  { label: 'Slide', value: 'slide', icon: 'i-lucide-chevrons-left-right' },
  { label: 'Diff', value: 'diff', icon: 'i-lucide-diff' },
]

const at = ref(50)
function drag(e: PointerEvent) {
  const box = (e.currentTarget as HTMLElement).getBoundingClientRect()
  at.value = Math.max(0, Math.min(100, ((e.clientX - box.left) / box.width) * 100))
}
function down(e: PointerEvent) {
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  drag(e)
}
function move(e: PointerEvent) {
  if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) drag(e)
}
function key(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') at.value = Math.max(0, at.value - 5)
  else if (e.key === 'ArrowRight') at.value = Math.min(100, at.value + 5)
  else return
  e.preventDefault()
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col gap-4">
    <div class="flex items-center justify-between gap-4">
      <span class="flex items-center gap-3">
        <span v-if="label" class="flex items-center gap-2 text-sm font-medium text-highlighted">
          <UIcon name="i-lucide-app-window" class="size-4 text-muted" />
          {{ label }}
        </span>
        <UTabs v-model="mode" :items="modes" :content="false" size="sm" aria-label="Compare mode" />
      </span>
      <UButton icon="i-lucide-x" label="Stop comparing" color="neutral" variant="ghost" size="sm" @click="$emit('close')" />
    </div>

    <div class="flex items-center justify-between text-xs text-muted">
      <span class="flex items-center gap-1.5"><Avatar :who="left.who" small /> {{ left.name }} · {{ left.status }}</span>
      <span class="flex items-center gap-1.5">{{ right.name }} · {{ right.status }} <Avatar :who="right.who" small /></span>
    </div>

    <div v-if="mode === 'side'" class="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-4">
      <template v-for="(v, i) in [left, right]" :key="v.name">
        <USeparator v-if="i === 1" orientation="vertical" />
        <ScreenFrame inert>
          <HomeScreen :version="v.name" page />
        </ScreenFrame>
      </template>
    </div>

    <template v-else>
      <ScreenFrame class="flex-1">
        <div class="relative isolate h-full select-none" :class="mode === 'diff' && 'invert'" inert>
          <HomeScreen :version="left.name" page />
          <div
            class="absolute inset-0"
            :class="mode === 'diff' && 'mix-blend-difference'"
            :style="mode === 'slide' ? { clipPath: `inset(0 0 0 ${at}%)` } : undefined"
          >
            <HomeScreen :version="right.name" page />
          </div>
        </div>
        <template v-if="mode === 'slide'" #overlay>
          <div class="absolute inset-0 cursor-ew-resize touch-none" @pointerdown="down" @pointermove="move">
            <div class="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-primary" :style="{ left: `${at}%` }" />
            <button
              type="button"
              role="slider"
              aria-label="Wipe between versions"
              :aria-valuenow="Math.round(at)"
              aria-valuemin="0"
              aria-valuemax="100"
              class="absolute top-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              :style="{ left: `${at}%` }"
              @keydown="key"
            >
              <UIcon name="i-lucide-chevrons-left-right" class="size-4" />
            </button>
          </div>
        </template>
      </ScreenFrame>
    </template>
  </div>
</template>
