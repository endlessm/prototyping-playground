<script setup lang="ts">
import { computed } from 'vue'
import { threads } from '../_data/comments'
import Pin from '../_hifi/Pin.vue'
import CodeEntry from './CodeEntry.vue'
import PagePart from './PagePart.vue'
import type { CodeBase, CodeTweak, Part, ScreenState } from './model'

// Program discovery's Home as the whole page, the way it shows inside the view card. `state` is the
// one chosen in the State map; `base` and `tweaks` swap the Access code for an alternate. With
// `pick`, the parts in `pickable` (all by default) can be picked; `selected` outlines one, `ask`
// opens the `ask` slot beside it, and with `pins` the open comments sit on what they're about.
// Bubbles open beside their part when the card has room and under it when it doesn't.
const props = withDefaults(
  defineProps<{
    version?: 'v01' | 'v02' | 'v03'
    state?: ScreenState
    base?: CodeBase
    tweaks?: CodeTweak[]
    pins?: boolean
    open?: number
    busy?: number[]
    pick?: boolean
    pickable?: Part[]
    hover?: Part
    selected?: Part
    ask?: Part
  }>(),
  { version: 'v03', state: 'home', base: 'current', tweaks: () => [], busy: () => [] },
)
defineEmits<{ pin: [n: number]; select: [part: Part] }>()

const anchors: Record<number, Part> = { 1: 'title', 2: 'code' }
const pinsOn = (part: Part) => (props.pins ? threads.filter((t) => anchors[t.n] === part && !('resolved' in t)) : [])
const canPick = (part: Part) => props.pick && (!props.pickable || props.pickable.includes(part))
const order = computed(() => (props.version === 'v03' ? ['code', 'cohorts'] : ['cohorts', 'code']))
const cohorts = [
  { name: 'Game Makers · Spring', meta: 'Ms. Rivera · 18 learners', status: 'Upcoming' },
  { name: 'Storytellers Club', meta: 'Mr. Okafor · 12 learners', status: 'In progress' },
  { name: 'Robot Builders', meta: 'Ms. Chen · 15 learners', status: 'Upcoming' },
  { name: 'Pixel Artists', meta: 'Mr. Silva · 20 learners', status: 'In progress' },
]
</script>

<template>
  <div class="@container flex min-h-full flex-col bg-default">
    <header class="flex items-center justify-between gap-6 border-b border-default px-6 py-3.5 @3xl:px-10">
      <span class="flex items-center gap-8">
        <span class="font-heading text-base font-semibold text-highlighted">Endless Studios</span>
        <nav class="hidden gap-6 text-sm text-muted @2xl:flex">
          <span class="font-medium text-highlighted">Cohorts</span>
          <span>Programs</span>
          <span>My work</span>
        </nav>
      </span>
      <UAvatar text="MK" size="sm" :ui="{ root: 'bg-secondary-100', fallback: 'text-secondary-700 font-semibold' }" />
    </header>
    <main class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-10 py-10">
      <div v-if="state === 'joined'" class="flex flex-col items-start gap-3 rounded-2xl bg-success/10 p-8">
        <UIcon name="i-lucide-party-popper" class="size-9 text-success" />
        <h1 class="font-heading text-3xl font-semibold text-highlighted">You're in!</h1>
        <p class="text-base text-muted">Game Makers · Spring starts Monday with Ms. Rivera.</p>
        <UButton label="Go to my cohort" trailing-icon="i-lucide-arrow-right" size="lg" class="mt-2" />
      </div>
      <template v-else>
        <div class="flex flex-col items-start gap-2">
          <PagePart
            label="Heading"
            :pick="canPick('title')"
            :hover="hover === 'title'"
            :selected="selected === 'title' || ask === 'title'"
            @select="$emit('select', 'title')"
          >
            <h1 class="font-heading text-3xl font-semibold text-highlighted @3xl:text-4xl">
              {{ version === 'v01' ? 'Join a cohort' : 'Find your cohort' }}
            </h1>
            <template #extra>
              <template v-for="t in pinsOn('title')" :key="t.n">
                <Pin :n="t.n" :who="t.who" :open="open === t.n" :busy="busy.includes(t.n)" @click="$emit('pin', t.n)" />
                <div v-if="open === t.n" data-float-thread class="absolute start-0 top-full z-20 mt-3 @3xl:start-[calc(100%+24px)] @3xl:-top-4 @3xl:mt-0 w-80">
                  <slot name="thread" :thread="t" />
                </div>
              </template>
              <div v-if="ask === 'title'" class="absolute start-0 top-full z-20 mt-3 @3xl:start-[calc(100%+24px)] @3xl:-top-4 @3xl:mt-0"><slot name="ask" part="title" /></div>
            </template>
          </PagePart>
          <p class="text-base text-muted">Enter the code your educator shared, or pick an open cohort.</p>
        </div>
        <template v-for="block in order" :key="block">
          <PagePart
            v-if="block === 'code'"
            label="Access code"
            class="w-full max-w-md"
            :pick="canPick('code')"
            :hover="hover === 'code'"
            :selected="selected === 'code' || ask === 'code'"
            @select="$emit('select', 'code')"
          >
            <CodeEntry :base="base" :tweaks="tweaks" :error="state === 'error'" />
            <template #extra>
              <template v-for="t in pinsOn('code')" :key="t.n">
                <Pin :n="t.n" :who="t.who" :open="open === t.n" :busy="busy.includes(t.n)" @click="$emit('pin', t.n)" />
                <div v-if="open === t.n" data-float-thread class="absolute start-0 top-full z-20 mt-3 @4xl:start-[calc(100%+24px)] @4xl:-top-4 @4xl:mt-0 w-80">
                  <slot name="thread" :thread="t" />
                </div>
              </template>
              <div v-if="ask === 'code'" class="absolute start-0 top-full z-20 mt-3 @4xl:start-[calc(100%+24px)] @4xl:-top-4 @4xl:mt-0"><slot name="ask" part="code" /></div>
            </template>
          </PagePart>
          <PagePart
            v-else
            label="Open cohorts"
            :pick="canPick('cohorts')"
            :hover="hover === 'cohorts'"
            :selected="selected === 'cohorts' || ask === 'cohorts'"
            @select="$emit('select', 'cohorts')"
          >
            <div class="flex flex-col gap-3">
              <span class="text-base font-semibold text-highlighted">Open cohorts</span>
              <div class="grid gap-3 @3xl:grid-cols-2">
                <template v-if="state === 'loading'">
                  <USkeleton v-for="i in 4" :key="i" class="h-[74px] rounded-xl" />
                </template>
                <template v-else>
                  <div v-for="cohort in cohorts" :key="cohort.name" class="flex items-center gap-3 rounded-xl border border-default p-4">
                    <UAvatar icon="i-lucide-users" size="md" :ui="{ root: 'bg-secondary-50', icon: 'text-secondary-600' }" />
                    <span class="flex min-w-0 flex-1 flex-col">
                      <span class="truncate text-sm font-medium text-highlighted">{{ cohort.name }}</span>
                      <span class="text-xs text-muted">{{ cohort.meta }}</span>
                    </span>
                    <UBadge :label="cohort.status" :color="cohort.status === 'Upcoming' ? 'info' : 'success'" variant="soft" size="sm" />
                    <UButton label="Join" color="neutral" variant="outline" size="sm" />
                  </div>
                </template>
              </div>
            </div>
            <template #extra>
              <div v-if="ask === 'cohorts'" class="absolute start-0 top-full z-20 mt-4"><slot name="ask" part="cohorts" /></div>
            </template>
          </PagePart>
        </template>
      </template>
    </main>
  </div>
</template>
