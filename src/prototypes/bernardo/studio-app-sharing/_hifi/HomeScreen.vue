<script setup lang="ts">
import { threads } from '../_data/comments'
import Pin from './Pin.vue'

// Program discovery's Home, the screen the flow's prototype holds, in the Endless app's own
// components. v03 puts the code field first; v02 lists the open cohorts first. With `pins`, open
// comments sit on the element they're about, and the `thread` slot opens one beside its pin (left
// of it when the pin sits at the screen's right edge). `page` draws it as the whole browser page
// instead of a card. `busy` lists the comments Claude is working on, whose pins show it.
withDefaults(defineProps<{ version?: 'v02' | 'v03'; pins?: boolean; open?: number; busy?: number[]; compact?: boolean; page?: boolean }>(), {
  version: 'v03',
})
defineEmits<{ pin: [n: number] }>()

const anchors: Record<number, 'title' | 'join' | 'code'> = { 1: 'title', 2: 'join', 3: 'code' }
const at = (where: string) => (threads as readonly { n: number; who: string; resolved?: boolean }[]).filter(
  (t) => anchors[t.n] === where && !('resolved' in t),
)
const cohorts = [
  { name: 'Game Makers · Spring', meta: 'Ms. Rivera · 18 learners', status: 'Upcoming' },
  { name: 'Storytellers Club', meta: 'Mr. Okafor · 12 learners', status: 'In progress' },
]
const moreCohorts = [
  ...cohorts,
  { name: 'Robot Builders', meta: 'Ms. Chen · 15 learners', status: 'Upcoming' },
  { name: 'Pixel Artists', meta: 'Mr. Silva · 20 learners', status: 'In progress' },
]
</script>

<template>
  <div v-if="page" class="flex h-full flex-col bg-default">
    <header class="flex items-center justify-between border-b border-default px-10 py-4">
      <span class="flex items-center gap-10">
        <span class="font-heading text-lg font-semibold text-highlighted">Endless Studios</span>
        <nav class="flex gap-6 text-sm text-muted">
          <span class="font-medium text-highlighted">Cohorts</span>
          <span>Programs</span>
          <span>My work</span>
        </nav>
      </span>
      <UAvatar text="MK" size="sm" :ui="{ root: 'bg-secondary-100', fallback: 'text-secondary-700 font-semibold' }" />
    </header>
    <main class="mx-auto flex w-full max-w-5xl flex-col gap-10 px-10 py-12">
      <div class="flex flex-col gap-2">
        <h1 class="font-heading text-4xl font-semibold text-highlighted">Find your cohort</h1>
        <p class="text-base text-muted">Enter the code your educator shared, or pick an open cohort.</p>
      </div>
      <template v-for="block in version === 'v03' ? ['code', 'list'] : ['list', 'code']" :key="block">
        <div v-if="block === 'code'" class="flex max-w-md items-end gap-2">
          <UFormField label="Access code" class="flex-1">
            <UInput placeholder="e.g. 7KQ-2M4" size="lg" class="w-full" />
          </UFormField>
          <UButton label="Join" size="lg" />
        </div>
        <div v-else class="flex flex-col gap-3">
          <span class="text-base font-semibold text-highlighted">Open cohorts</span>
          <div class="grid grid-cols-2 gap-3">
            <div v-for="cohort in moreCohorts" :key="cohort.name" class="flex items-center gap-3 rounded-xl border border-default p-4">
              <UAvatar icon="i-lucide-users" size="md" :ui="{ root: 'bg-secondary-50', icon: 'text-secondary-600' }" />
              <span class="flex min-w-0 flex-1 flex-col">
                <span class="truncate text-sm font-medium text-highlighted">{{ cohort.name }}</span>
                <span class="text-xs text-muted">{{ cohort.meta }}</span>
              </span>
              <UBadge :label="cohort.status" :color="cohort.status === 'Upcoming' ? 'info' : 'success'" variant="soft" size="sm" />
              <UButton label="Join" color="neutral" variant="outline" size="sm" />
            </div>
          </div>
        </div>
      </template>
    </main>
  </div>
  <UCard v-else class="mx-auto w-full" :class="compact ? 'max-w-md' : 'max-w-xl'" :ui="{ body: 'flex flex-col gap-5' }">
    <div class="flex items-center justify-between">
      <span class="font-heading text-sm font-semibold text-highlighted">Endless Studios</span>
      <UAvatar text="MK" size="xs" :ui="{ root: 'bg-secondary-100', fallback: 'text-secondary-700 font-semibold' }" />
    </div>
    <div class="flex flex-col gap-1">
      <span class="relative self-start">
        <h1 class="font-heading text-2xl font-semibold text-highlighted">Find your cohort</h1>
        <template v-for="t in pins ? at('title') : []" :key="t.n">
          <Pin :n="t.n" :who="t.who" :open="open === t.n" :busy="busy?.includes(t.n)" @click="$emit('pin', t.n)" />
          <div v-if="open === t.n" data-float-thread class="absolute start-[calc(100%+24px)] -top-4 z-20 w-80">
            <slot name="thread" :thread="t" />
          </div>
        </template>
      </span>
      <p v-if="!compact" class="text-sm text-muted">Enter the code your educator shared, or pick an open cohort.</p>
    </div>
    <template v-for="block in version === 'v03' ? ['code', 'list'] : ['list', 'code']" :key="block">
      <div v-if="block === 'code'" class="flex items-end gap-2">
        <span class="relative flex-1">
          <UFormField label="Access code">
            <UInput placeholder="e.g. 7KQ-2M4" class="w-full" />
          </UFormField>
          <Pin v-for="t in pins ? at('code') : []" :key="t.n" :n="t.n" :who="t.who" :open="open === t.n" :busy="busy?.includes(t.n)" @click="$emit('pin', t.n)" />
        </span>
        <span class="relative">
          <UButton label="Join" />
          <template v-for="t in pins ? at('join') : []" :key="t.n">
            <Pin :n="t.n" :who="t.who" :open="open === t.n" :busy="busy?.includes(t.n)" @click="$emit('pin', t.n)" />
            <div v-if="open === t.n" data-float-thread class="absolute end-[calc(100%+24px)] -top-4 z-20 w-80">
              <slot name="thread" :thread="t" />
            </div>
          </template>
        </span>
      </div>
      <div v-else class="flex flex-col gap-2">
        <span class="text-sm font-semibold text-highlighted">Open cohorts</span>
        <div
          v-for="cohort in compact ? cohorts.slice(0, 1) : cohorts"
          :key="cohort.name"
          class="flex items-center gap-3 rounded-xl border border-default p-3"
        >
          <UAvatar icon="i-lucide-users" size="md" :ui="{ root: 'bg-secondary-50', icon: 'text-secondary-600' }" />
          <span class="flex min-w-0 flex-1 flex-col">
            <span class="truncate text-sm font-medium text-highlighted">{{ cohort.name }}</span>
            <span class="text-xs text-muted">{{ cohort.meta }}</span>
          </span>
          <UBadge :label="cohort.status" :color="cohort.status === 'Upcoming' ? 'info' : 'success'" variant="soft" size="sm" />
          <UButton label="Join" color="neutral" variant="outline" size="sm" />
        </div>
      </div>
    </template>
  </UCard>
</template>
