<script setup lang="ts">
import { computed, ref } from 'vue'
import type { NavigationMenuItem, TableColumn } from '@nuxt/ui'
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import AppFrame from './AppFrame.vue'
import { COHORT, queue, type QueueRow, type Waiting } from './data'

// Everything waiting on a facilitator, split by what it needs from them. Today's Task Progress mixes pending,
// approved and feedback in one list; here a decision, a help request and shared work in progress are separate tabs,
// and Decided keeps the record of who approved or sent back what. Each tab is a named state of this view, reached by
// a link, as page tabs are routes in the app (App conventions, Navigation and tabs).
const props = withDefaults(defineProps<{ tab?: Waiting }>(), { tab: 'decision' })
const href = usePrototypeArtifactHref()

// Named states have no path, so links reach them by their permanent addresses, built from their view's.
const stateHref = (viewPath: string, stateId: string) => href(viewPath).replace(/[^/]+$/, stateId)
const TAB_STATES: Record<Waiting, string> = {
  decision: '9728acq30sr2ypsf',
  help: 'sz04qkqx5ztt9evn',
  wip: 'gjvzzkj1jsnsg22b',
  done: 'h969tn2aywbyq79n',
}
const SUBMISSION_STATES: Record<string, string> = {
  'Ready for review': 'wwfva1hhdn7fpsre',
  Resubmitted: '64fe2zr6enqj0vg7',
  'Help request': 'de3dqep2p3s4j387',
  'Work in progress': 'nzq7gdky7fncp2kw',
  'Approved and graded': 'xhz6bkj6h7b0vc91',
}
const openHref = (r: QueueRow) => {
  const id = r.opens && SUBMISSION_STATES[r.opens]
  return id ? stateHref('2 Facilitator/Submission', id) : href('2 Facilitator/Submission')
}

const cohort = ref('All cohorts')
const search = ref('')
const cohorts = ['All cohorts', COHORT, 'Maple Ridge · Afterschool club']

const inScope = computed(() =>
  queue.filter(
    (r) =>
      (cohort.value === 'All cohorts' || r.cohort === cohort.value) &&
      (!search.value || `${r.learner} ${r.task}`.toLowerCase().includes(search.value.toLowerCase())),
  ),
)
const count = (w: Waiting) => inScope.value.filter((r) => r.waiting === w).length
const rows = computed(() => inScope.value.filter((r) => r.waiting === props.tab).sort((a, b) => b.days - a.days))

const TABS = computed<NavigationMenuItem[]>(() =>
  (
    [
      { value: 'decision', label: 'Needs a decision', icon: 'i-lucide-hourglass', badge: count('decision') },
      { value: 'help', label: 'Help requests', icon: 'i-lucide-life-buoy', badge: count('help') },
      { value: 'wip', label: 'Work in progress', icon: 'i-lucide-eye', badge: count('wip') },
      { value: 'done', label: 'Decided', icon: 'i-lucide-history' },
    ] as const
  ).map((t) => ({
    label: t.label,
    icon: t.icon,
    badge: 'badge' in t ? { label: String(t.badge), color: 'neutral', variant: 'soft' } : undefined,
    to: stateHref('2 Facilitator/Review queue', TAB_STATES[t.value]),
    active: t.value === props.tab,
  })),
)
const HINT: Record<Waiting, string> = {
  decision: 'Submitted for completion. Approve or request changes, and grade if your program grades.',
  help: 'Learners who are stuck. Replying closes the request.',
  wip: 'Shared for feedback. Nothing to approve; feedback is optional but welcome.',
  done: 'Every decision in your cohorts, with who made it.',
}
const XP_LABEL = { none: '—', pending: 'Pending', granted: 'Granted' } as const

const done = computed(() => props.tab === 'done')
const columns = computed<TableColumn<QueueRow>[]>(() => [
  { id: 'learner', header: 'Learner' },
  { accessorKey: 'task', header: 'Task' },
  { accessorKey: 'label', header: done.value ? 'Decision' : 'Waiting' },
  { id: 'since', header: done.value ? 'When' : 'For' },
  { id: 'third', header: done.value ? 'By' : 'XP' },
  ...(done.value ? [{ id: 'grade', header: 'Grade' }] : []),
  { id: 'open', header: '', meta: { class: { td: 'text-end' } } },
])
</script>

<template>
  <AppFrame role="facilitator" page="reviews">
    <AppSimplePage>
      <div class="flex flex-col gap-6">
        <header class="flex flex-col gap-1 border-b border-default pb-6">
          <h1 class="text-2xl text-highlighted lg:text-4xl">Reviews</h1>
          <p class="text-sm text-muted">Task work from learners in your cohorts.</p>
        </header>

        <div class="flex flex-wrap items-center gap-3">
          <USelect v-model="cohort" :items="cohorts" class="w-64" icon="i-lucide-users" aria-label="Cohort" />
          <UInput v-model="search" icon="i-lucide-search" placeholder="Search learners or tasks" class="w-64" aria-label="Search learners or tasks" />
        </div>

        <div class="flex flex-col gap-2">
          <UNavigationMenu :items="TABS" variant="pill" color="neutral" :ui="{ root: 'overflow-x-auto', list: 'w-max', link: 'no-underline', linkLabel: 'overflow-visible text-clip whitespace-nowrap' }" />
          <p class="text-sm text-toned">{{ HINT[tab] }}</p>
        </div>

        <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
          <UTable :data="rows" :columns="columns" empty="Nothing here. You’re all caught up." :ui="{ base: 'w-full min-w-[720px]' }">
            <template #learner-cell="{ row }">
              <div class="flex items-center gap-2.5">
                <UserAvatar :alt="row.original.learner" size="sm" />
                <div class="flex flex-col">
                  <span class="text-sm font-semibold text-highlighted">{{ row.original.learner }}</span>
                  <span class="text-xs text-muted">{{ row.original.cohort }}</span>
                </div>
              </div>
            </template>
            <template #since-cell="{ row }">
              <span v-if="row.original.days >= 7 && !done" class="inline-flex items-center gap-1 text-sm font-semibold text-highlighted">
                <UIcon name="i-lucide-alarm-clock" class="size-3.5 text-warning" />{{ row.original.since }}
              </span>
              <span v-else class="text-sm text-toned">{{ row.original.since }}</span>
            </template>
            <template #third-cell="{ row }">
              <span class="text-sm text-toned">{{ done ? row.original.decidedBy : XP_LABEL[row.original.xp] }}</span>
            </template>
            <template #grade-cell="{ row }">
              <span class="text-sm text-toned">{{ row.original.grade ?? '—' }}</span>
            </template>
            <template #open-cell="{ row }">
              <UButton
                :to="openHref(row.original)"
                icon="i-lucide-arrow-right"
                color="neutral"
                variant="outline"
                size="sm"
                class="no-underline"
                :aria-label="`Open ${row.original.learner}: ${row.original.task}`"
              />
            </template>
          </UTable>
        </UCard>
      </div>
    </AppSimplePage>
  </AppFrame>
</template>
