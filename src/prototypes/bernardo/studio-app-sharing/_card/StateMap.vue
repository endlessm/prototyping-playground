<script setup lang="ts">
import type { ScreenState } from './model'

// Home and the states it can be in, as a small tree under the State map button. Clicking a state
// shows it on the screen.
const state = defineModel<ScreenState>({ required: true })
const children: { value: ScreenState; label: string }[] = [
  { value: 'loading', label: 'Loading' },
  { value: 'error', label: 'Wrong code' },
  { value: 'joined', label: 'Joined' },
]
const node = (on: boolean) =>
  on
    ? 'border-secondary bg-default text-highlighted ring-4 ring-secondary/20'
    : 'border-default bg-elevated text-toned hover:border-accented'
</script>

<template>
  <div class="flex w-80 flex-col p-4" role="group" aria-label="States of Home">
    <div class="grid grid-cols-3">
      <div class="col-start-2 px-1">
        <button
          type="button"
          class="grid h-14 w-full place-items-center rounded-lg border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-secondary motion-reduce:transition-none"
          :class="node(state === 'home')"
          :aria-pressed="state === 'home'"
          @click="state = 'home'"
        >
          Home
        </button>
      </div>
    </div>
    <svg class="block h-8 w-full text-dimmed" viewBox="0 0 300 32" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M150 0V16M50 16H250M50 16V32M150 16V32M250 16V32"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <div class="grid grid-cols-3">
      <div v-for="child in children" :key="child.value" class="px-1">
        <button
          type="button"
          class="grid h-14 w-full place-items-center rounded-lg border px-1 text-center text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-secondary motion-reduce:transition-none"
          :class="node(state === child.value)"
          :aria-pressed="state === child.value"
          @click="state = child.value"
        >
          {{ child.label }}
        </button>
      </div>
    </div>
  </div>
</template>
