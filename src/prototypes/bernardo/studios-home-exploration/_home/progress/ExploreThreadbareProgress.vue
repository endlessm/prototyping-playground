<script setup lang="ts">
import { journeys } from '../world'

// Explore: Threadbare's progress: the certificate needs five workshops, one from each of the five
// colour-coded domains, so each domain is a slot that fills with the workshop the learner took in it.
const journey = journeys['explore-threadbare']
const filled = journey.domains.filter((domain) => 'done' in domain).length
</script>

<template>
  <UCard variant="bordered">
    <div class="flex items-center justify-between gap-4">
      <div class="min-w-0">
        <p class="text-sm text-muted">Toward your certificate</p>
        <h2 class="font-heading text-xl font-semibold text-highlighted">{{ filled }} of 5 domains</h2>
      </div>
      <UBadge color="neutral" variant="soft" icon="i-lucide-gamepad-2" size="lg">
        {{ journey.contributions }} contributions in Threadbare
      </UBadge>
    </div>

    <ul class="mt-5 grid grid-cols-5 gap-3">
      <li
        v-for="domain in journey.domains"
        :key="domain.name"
        class="flex min-h-36 flex-col gap-2 rounded-xl p-3"
        :class="'done' in domain ? domain.soft : 'next' in domain ? 'border-2 border-dashed border-accented' : 'bg-elevated/60'"
      >
        <span class="grid size-8 place-items-center rounded-lg text-white" :class="'done' in domain || 'next' in domain ? domain.color : 'bg-accented'">
          <UIcon :name="'done' in domain ? 'i-lucide-check' : domain.icon" class="size-4" />
        </span>
        <span class="text-xs font-semibold text-highlighted">{{ domain.name }}</span>
        <span v-if="'done' in domain" class="mt-auto text-xs text-muted">{{ domain.done }}</span>
        <span v-else-if="'next' in domain" class="mt-auto text-xs text-default">Next: {{ domain.next }}</span>
        <span v-else class="mt-auto text-xs text-dimmed">Pick a workshop</span>
      </li>
    </ul>

    <div class="mt-5 flex items-center justify-between gap-4">
      <p class="text-sm text-muted">Then: Explore: Godot</p>
      <UButton color="neutral" variant="outline" trailing-icon="i-lucide-arrow-right">See workshops</UButton>
    </div>
  </UCard>
</template>
