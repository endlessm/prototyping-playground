<script setup lang="ts">
import { computed, ref } from 'vue'
import { people } from '../_data/people'
import AppWindow from './AppWindow.vue'
import Avatar from './Avatar.vue'
import Changelog from './Changelog.vue'
import UpdatesButton from './UpdatesButton.vue'

// The Prototypes page in the desktop app: one section per author (you first), people chips beside
// the search (All, or several people at once), Prototypes and Component versions as separate tabs,
// the updates button and the changelog. Items marked new stay out until Get updates
// (`pulled: false`). Everything here works.
const props = withDefaults(
  defineProps<{
    only?: string[]
    tab?: 'prototypes' | 'components'
    pulled?: boolean
    updates?: 'idle' | 'found' | 'current'
    /** Keeps the updates list open, as if the pointer rested on the button. */
    hover?: boolean
    changelog?: boolean
  }>(),
  { only: () => [], tab: 'prototypes', pulled: true, updates: 'idle', hover: false, changelog: false },
)

type Author = 'You' | 'Ana' | 'Jo'
type Item = readonly [title: string, meta: string, mark?: 'new']

const authors: { name: Author; items: readonly Item[] }[] = [
  {
    name: 'You',
    items: [
      ['Studio App Sharing', 'Today'],
      ['Studios Home Exploration', 'Dec 8'],
      ['Role Onboarding v2', 'Dec 2'],
      ['Educator Onboarding', 'Oct 29'],
    ],
  },
  {
    name: 'Ana',
    items: [
      ['Badges Exploration', 'Today', 'new'],
      ['Cohort Calendar', 'Yesterday', 'new'],
    ],
  },
  {
    name: 'Jo',
    items: [
      ['Program Discovery', 'Dec 9'],
      ['Learner First Run', 'Dec 4'],
      ['Profile Page', 'Nov 30'],
      ['Sending Work Back', 'Nov 27'],
    ],
  },
]

const componentAuthors: { name: Author; items: readonly Item[] }[] = [
  {
    name: 'You',
    items: [
      ['Program tile', '3 versions'],
      ['Feed post card', '2 versions'],
      ['Game info card', '2 versions'],
      ['Dashboard / Onboarding card', '1 version'],
      ['Shared / Access code', '1 version'],
    ],
  },
  { name: 'Ana', items: [['Studio sidebar', '2 versions', 'new']] },
  { name: 'Jo', items: [] },
]

// Thumbnail tints are content, so they come from the palette.
const tints = ['bg-cornflower-100', 'bg-orange-100', 'bg-rose-100', 'bg-lime-100', 'bg-amber-100', 'bg-sky-100', 'bg-violet-100', 'bg-slate-200']

const chosen = ref<string[]>([...props.only])
const current = ref<string>(props.tab)
const pulled = ref(props.pulled)
const changelogOpen = ref(props.changelog)

function visible(items: readonly Item[]) {
  return items.filter((item) => pulled.value || item[2] !== 'new')
}

function toggle(name: string) {
  chosen.value = chosen.value.includes(name) ? chosen.value.filter((n) => n !== name) : [...chosen.value, name]
}

// People with nothing in the open tab keep their chip but get no empty section.
const shown = computed(() =>
  (current.value === 'prototypes' ? authors : componentAuthors)
    .map((a) => ({ ...a, items: visible(a.items) }))
    .filter((a) => a.items.length && (!chosen.value.length || chosen.value.includes(a.name))),
)
const count = (list: typeof authors) => list.reduce((n, a) => n + visible(a.items).length, 0)
const tabs = computed(() => [
  { label: 'Prototypes', value: 'prototypes', badge: { label: String(count(authors)), color: 'neutral' as const, variant: 'soft' as const } },
  {
    label: 'Component versions',
    value: 'components',
    badge: { label: String(count(componentAuthors)), color: 'neutral' as const, variant: 'soft' as const },
  },
])
const tint = (title: string) => tints[[...title].reduce((n, c) => n + c.charCodeAt(0), 0) % tints.length]
</script>

<template>
  <AppWindow>
    <template #page>
      <div class="flex min-h-0 flex-col gap-5 overflow-auto bg-muted px-8 py-7">
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-1">
            <h1 class="font-heading text-2xl font-semibold text-highlighted">Prototypes</h1>
            <p class="text-sm text-muted">Explore ideas, build interactive prototypes, and document your thinking.</p>
          </div>
          <div class="flex shrink-0 items-center gap-2">
            <UButton icon="i-lucide-history" label="Changelog" color="neutral" variant="outline" @click="changelogOpen = true" />
            <UpdatesButton :state="updates" :pulled="pulled" :hover="hover" @pulled="pulled = true" />
            <UButton icon="i-lucide-plus" label="New prototype" />
          </div>
        </div>
        <UTabs v-model="current" :items="tabs" :content="false" variant="link" class="w-full" />
        <div class="flex items-center gap-3">
          <UInput icon="i-lucide-search" placeholder="Search" class="w-56" aria-label="Search" />
          <div class="flex items-center gap-1.5" role="group" aria-label="People">
            <UButton
              label="All"
              color="neutral"
              :variant="!chosen.length ? 'solid' : 'outline'"
              size="sm"
              :aria-pressed="!chosen.length"
              @click="chosen = []"
            />
            <UButton
              v-for="author in authors"
              :key="author.name"
              color="neutral"
              :variant="chosen.includes(author.name) ? 'solid' : 'outline'"
              size="sm"
              :aria-pressed="chosen.includes(author.name)"
              @click="toggle(author.name)"
            >
              <Avatar :who="author.name" small /> {{ author.name }}
            </UButton>
          </div>
          <span class="flex-1" />
          <UButton icon="i-lucide-list-filter" color="neutral" variant="ghost" aria-label="Filters" />
          <UButton icon="i-lucide-layout-grid" color="neutral" variant="soft" aria-label="Grid" />
          <UButton icon="i-lucide-list" color="neutral" variant="ghost" aria-label="List" />
        </div>
        <UCard v-if="!shown.length" variant="soft" :ui="{ body: 'py-6 text-center text-sm text-muted' }">
          No {{ current === 'prototypes' ? 'prototypes' : 'component versions' }} by {{ chosen.join(' or ') }} yet.
        </UCard>
        <section v-for="author in shown" :key="author.name" class="flex flex-col gap-3">
          <h2 class="flex items-center gap-2 text-sm font-semibold text-highlighted">
            <Avatar :who="author.name" />
            {{ author.name === 'You' ? 'You' : people[author.name].name }}
            <UBadge :label="String(author.items.length)" color="neutral" variant="soft" size="sm" />
          </h2>
          <div class="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
            <UCard v-for="item in author.items" :key="item[0]" :ui="{ body: 'p-0 sm:p-0' }" class="overflow-hidden">
              <div class="relative grid aspect-[16/10] place-items-center p-5" :class="tint(item[0])">
                <UBadge v-if="item[2]" label="New" color="success" variant="soft" size="sm" class="absolute start-2 top-2" />
                <div class="flex h-full w-full flex-col gap-1.5 rounded-md bg-default p-3 shadow-sm">
                  <span class="h-1.5 w-2/5 rounded-full bg-accented" />
                  <span class="h-1 w-4/5 rounded-full bg-elevated" />
                  <span class="flex-1 rounded bg-elevated" />
                </div>
              </div>
              <div class="flex flex-col gap-1 p-3">
                <span class="truncate text-sm font-semibold text-highlighted">{{ item[0] }}</span>
                <span class="flex items-center gap-1.5 text-xs text-muted">
                  <template v-if="current === 'components'">
                    {{ item[1] }} ·
                    <span class="font-medium text-secondary">Open in Lab</span>
                    <UIcon name="i-lucide-arrow-up-right" class="size-3 text-secondary" />
                  </template>
                  <template v-else>
                    <Avatar :who="author.name" small /> {{ people[author.name].name }} · {{ item[1] }}
                  </template>
                </span>
              </div>
            </UCard>
          </div>
        </section>
      </div>
      <Changelog v-model:open="changelogOpen" :pulled="pulled" />
    </template>
  </AppWindow>
</template>
