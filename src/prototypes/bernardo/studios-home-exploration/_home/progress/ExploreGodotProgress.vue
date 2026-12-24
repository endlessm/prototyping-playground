<script setup lang="ts">
import { journeys } from '../world'

// Explore: Godot's progress: the learner builds one platformer level over ten sessions, so the sessions
// draw that level, one column of ground per session, built up to today; below, what the level still
// needs before the showcase.
const journey = journeys['explore-godot']
const ground = [2, 2, 3, 1, 4, 3, 5, 2, 3, 4]
</script>

<template>
  <UCard variant="bordered">
    <div class="flex items-center gap-4">
      <div class="min-w-0 flex-1">
        <p class="text-sm text-muted">Your platformer level</p>
        <h2 class="truncate font-heading text-xl font-semibold text-highlighted">{{ journey.level }}</h2>
      </div>
      <span class="text-sm text-muted">{{ journey.dates }}</span>
      <UButton color="neutral" variant="outline" class="shrink-0">Open in Godot</UButton>
    </div>

    <div class="mt-5 rounded-xl bg-sky-50 px-4 pt-4">
      <ol class="grid h-28 grid-cols-10 items-end gap-1" aria-label="Sessions">
        <li v-for="(height, index) in ground" :key="index" class="relative flex h-full flex-col justify-end">
          <UIcon
            v-if="index + 1 === journey.session"
            name="i-lucide-person-standing"
            class="mx-auto mb-1 size-5 text-primary"
            aria-hidden="true"
          />
          <span
            class="rounded-t-md"
            :class="index + 1 < journey.session ? 'bg-emerald-500' : index + 1 === journey.session ? 'bg-primary' : 'border-2 border-b-0 border-dashed border-sky-200'"
            :style="{ height: `${height * 14}px` }"
          />
          <span class="sr-only">Session {{ index + 1 }}{{ index + 1 < journey.session ? ', done' : index + 1 === journey.session ? ', today' : '' }}</span>
        </li>
      </ol>
      <div class="grid grid-cols-10 gap-1 py-1.5 text-center text-[11px] text-sky-700" aria-hidden="true">
        <span v-for="n in journey.sessions" :key="n" :class="n === journey.session && 'font-semibold'">{{ n }}</span>
      </div>
    </div>

    <p class="mt-4 text-sm text-default">
      <span class="font-semibold text-highlighted">Session {{ journey.session }}:</span> {{ journey.question }}
    </p>

    <ul class="mt-3 flex flex-col gap-2">
      <li v-for="step in journey.steps" :key="step.title" class="flex items-center gap-2.5 text-sm">
        <UIcon :name="step.done ? 'i-lucide-circle-check' : 'i-lucide-circle'" class="size-4 shrink-0" :class="step.done ? 'text-success' : 'text-dimmed'" />
        <span class="flex-1" :class="step.done ? 'text-muted line-through' : 'text-default'">{{ step.title }}</span>
        <span class="text-xs text-dimmed">Session {{ step.session }}</span>
      </li>
    </ul>
  </UCard>
</template>
