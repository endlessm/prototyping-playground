<script setup lang="ts">
import { gamesFor, journeys } from '../world'

// Core: Threadbare's progress: the learner's StoryQuest moving along the program's five milestones, as a
// thread with a knot per milestone, and the tasks of the milestone they're in.
const journey = journeys['core-threadbare']
const game = gamesFor('learning').mine!
const done = journey.tasks.filter((task) => task.done).length
</script>

<template>
  <UCard variant="bordered">
    <div class="flex items-center gap-4">
      <img :src="game.art" alt="" class="size-16 shrink-0 rounded-xl object-cover" />
      <div class="min-w-0 flex-1">
        <p class="text-sm text-muted">Your StoryQuest</p>
        <h2 class="truncate font-heading text-xl font-semibold text-highlighted">{{ game.title }}</h2>
      </div>
      <UButton color="neutral" variant="outline" class="shrink-0">Open my game</UButton>
    </div>

    <ol class="relative mt-6 grid grid-cols-5">
      <span class="absolute inset-x-[10%] top-2.5 h-0.5 bg-accented" aria-hidden="true" />
      <span
        class="absolute start-[10%] top-2.5 h-0.5 bg-success"
        :style="{ width: `${(journey.current / (journey.milestones.length - 1)) * 80}%` }"
        aria-hidden="true"
      />
      <li v-for="(milestone, index) in journey.milestones" :key="milestone.name" class="relative flex flex-col items-center text-center">
        <span
          class="grid size-5 place-items-center rounded-full ring-4 ring-default"
          :class="index < journey.current ? 'bg-success text-inverted' : index === journey.current ? 'bg-primary' : 'border-2 border-accented bg-default'"
        >
          <UIcon v-if="index < journey.current" name="i-lucide-check" class="size-3" />
        </span>
        <span class="mt-2 text-xs" :class="index === journey.current ? 'font-semibold text-highlighted' : 'text-muted'">
          {{ milestone.name }}
        </span>
        <span class="text-[11px] text-dimmed">Sessions {{ milestone.sessions }}</span>
      </li>
    </ol>

    <div class="mt-6 rounded-xl bg-elevated/60 p-4">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold text-highlighted">{{ journey.milestones[journey.current]!.name }} tasks</p>
        <span class="text-xs text-muted">{{ done }} of {{ journey.tasks.length }} done</span>
      </div>
      <ul class="mt-3 flex flex-col gap-2">
        <li v-for="task in journey.tasks" :key="task.title" class="flex items-center gap-2.5 text-sm">
          <UIcon
            :name="task.done ? 'i-lucide-git-merge' : 'i-lucide-git-pull-request-arrow'"
            class="size-4 shrink-0"
            :class="task.done ? 'text-success' : 'text-dimmed'"
          />
          <span :class="task.done ? 'text-muted line-through' : 'text-default'">{{ task.title }}</span>
        </li>
      </ul>
    </div>
  </UCard>
</template>
