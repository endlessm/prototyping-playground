<script setup lang="ts">
import { useProfile } from '../useProfile'

// A Mentor's tab: their guild, what they've done, and the mentor XP that counts toward a Mentor microcredential.
// Activity lines name programs and cohorts, never learners.
const p = useProfile()
const m = p.persona.mentoring!
const stats = [
  { label: 'Reviews given', value: m.reviews },
  { label: 'Help sessions', value: m.sessions },
  { label: 'Learners supported', value: m.learners },
  { label: 'Mentor XP', value: m.mentorXp.toLocaleString('en') },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <UAlert color="secondary" variant="subtle" icon="i-lucide-graduation-cap" :title="`Mentor in the ${m.guild}.`" description="Verifies tasks, grants XP and moderates learner spaces." />
    <div class="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
      <UCard v-for="s in stats" :key="s.label" variant="bordered">
        <span class="text-xs font-medium uppercase text-muted">{{ s.label }}</span>
        <p class="text-2xl font-bold text-highlighted">{{ s.value }}</p>
      </UCard>
    </div>
    <section class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">Recent mentoring</h2>
      <UCard :ui="{ body: 'p-0 sm:p-0' }">
        <ul class="divide-y divide-default">
          <li v-for="r in m.recent" :key="r" class="flex items-center gap-3 p-4 text-sm text-default"><UIcon name="i-lucide-message-square-heart" class="size-4 flex-none text-primary" />{{ r }}</li>
        </ul>
      </UCard>
    </section>
  </div>
</template>
