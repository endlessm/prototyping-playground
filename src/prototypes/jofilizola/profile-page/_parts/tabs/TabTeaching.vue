<script setup lang="ts">
import { computed } from 'vue'
import { useProfile } from '../useProfile'

// Educators' Teaching tab: the Teams and Cohorts they hold roles in, and which programs their training lets them run.
// The Team and Cohort roles follow the proposed educator role model (context/educator-roles.md), so the tab is labelled
// Proposed; role names are written in full. Numbers are aggregate: a profile never names learners. Statuses are one
// typed lookup to a soft badge with a neutral fallback (App conventions, "Status lookups"): a running cohort is in
// progress (success), starting soon is upcoming (info), finished is completed (neutral).
const p = useProfile()
const person = p.persona
type BadgeColor = 'success' | 'info' | 'neutral' | 'secondary'
const STATUS: Record<string, BadgeColor> = { Running: 'success', 'Starting soon': 'info', Finished: 'neutral', Learning: 'secondary' }
const CAN: Record<string, { color: BadgeColor; icon: string }> = {
  Certified: { color: 'success', icon: 'i-lucide-badge-check' },
  'In training': { color: 'info', icon: 'i-lucide-book-marked' },
  'Not yet': { color: 'neutral', icon: 'i-lucide-circle-dashed' },
}
const reached = computed(() => (person.cohorts ?? []).filter((c) => c.role !== 'Learning').reduce((n, c) => n + (c.learners ?? 0), 0))
const stats = computed(() => [
  { label: 'Cohorts led', value: (person.cohorts ?? []).filter((c) => c.role !== 'Learning').length },
  { label: 'Learners reached', value: reached.value },
  { label: 'Programs certified', value: (person.canRun ?? []).filter((c) => c.status === 'Certified').length },
])
</script>

<template>
  <div class="flex flex-col gap-8">
    <UAlert color="neutral" variant="subtle" icon="i-lucide-info" title="Proposed" description="Teams, Cohorts and their roles follow the proposed educator role model, which isn’t built yet." />

    <div class="grid grid-cols-1 gap-3 @lg:grid-cols-3">
      <UCard v-for="s in stats" :key="s.label" variant="bordered">
        <span class="text-xs font-medium uppercase text-muted">{{ s.label }}</span>
        <p class="text-2xl font-bold text-highlighted">{{ s.value }}</p>
      </UCard>
    </div>

    <section class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">Programs {{ p.isSelf.value ? 'you' : person.displayName?.split(' ')[0] }} can run</h2>
      <UCard :ui="{ body: 'p-0 sm:p-0' }">
        <div v-for="(c, i) in person.canRun" :key="c.program">
          <USeparator v-if="i > 0" />
          <div class="flex items-center justify-between gap-3 p-4">
            <span class="text-sm font-medium text-highlighted">{{ c.program }}</span>
            <UBadge :color="CAN[c.status]?.color ?? 'neutral'" variant="soft" :icon="CAN[c.status]?.icon" :label="c.status" />
          </div>
        </div>
      </UCard>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">Cohorts</h2>
      <div class="grid grid-cols-1 gap-3 @2xl:grid-cols-2">
        <UCard v-for="c in person.cohorts" :key="c.name" variant="bordered" :ui="{ body: 'flex h-full flex-col gap-2' }">
          <div class="flex items-center justify-between gap-2">
            <UBadge :color="STATUS[c.status] ?? 'neutral'" variant="soft" :label="c.status" />
            <span class="text-xs text-muted">{{ c.dates }}</span>
          </div>
          <h3 class="text-base font-semibold text-highlighted">{{ c.name }}</h3>
          <p class="text-sm text-toned">{{ c.program }}</p>
          <USeparator class="mt-auto" />
          <div class="flex items-center justify-between text-sm">
            <span class="text-sm font-medium text-default">{{ c.role === 'Learning' ? 'Learner' : c.role }}</span>
            <span v-if="c.learners" class="flex items-center gap-1 text-sm text-toned"><UIcon name="i-lucide-users" class="size-4" />{{ c.learners }} learners</span>
          </div>
        </UCard>
      </div>
    </section>
  </div>
</template>
