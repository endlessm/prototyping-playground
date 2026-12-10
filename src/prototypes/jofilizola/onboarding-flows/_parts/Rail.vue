<script setup lang="ts">
import { usePrototypeArtifactHref } from '#studio/prototype'
import UpcomingEvents from '~/components/Dashboard/UpcomingEvents.vue'
import { BOUNTIES } from './data'
import { useOnboarding } from './useOnboarding'

// The home page's right column, as the Figma Login frames draw it: upcoming events (the app's own card, answered by
// the Loom Lounge sample, with the cohort's own dates under it once the person is in one), then new bounties, which
// leave for the bounties site.
const href = usePrototypeArtifactHref()
const { s, slot } = useOnboarding()
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-3">
      <UpcomingEvents />
      <UCard v-if="slot === 'program' && s.flow !== 'contributor'" variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
        <ul class="divide-y divide-default">
          <li class="flex flex-col gap-0.5 px-4 py-3">
            <span class="text-sm font-medium text-highlighted">Session 5</span>
            <span class="text-xs text-muted">Core: Threadbare · Friday at 3pm</span>
          </li>
          <li class="flex flex-col gap-0.5 px-4 py-3">
            <span class="text-sm font-medium text-highlighted">Peer review assignment</span>
            <span class="text-xs text-muted">Core: Threadbare · Due in 3 days</span>
          </li>
        </ul>
      </UCard>
    </div>

    <section class="flex flex-col gap-3" aria-labelledby="bounties">
      <h2 id="bounties" class="text-sm font-semibold text-highlighted">New bounties</h2>
      <ULink v-for="b in BOUNTIES" :key="b.title" href="https://contributions.endlessstudios.com/" target="_blank" raw class="block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        <UCard variant="bordered" class="transition-colors duration-150 ease-out hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'p-4 sm:p-4' }">
          <div class="flex flex-col gap-1.5">
            <span class="text-xs font-semibold text-muted uppercase">Reward</span>
            <span class="text-sm font-semibold text-secondary">{{ b.reward }}</span>
            <span class="text-sm font-medium text-highlighted">{{ b.title }}</span>
            <span class="text-xs text-muted">{{ b.body }}</span>
            <span class="flex gap-1">
              <UBadge v-for="t in b.tags" :key="t" color="neutral" variant="soft" size="sm" :label="t" />
            </span>
            <span class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-clock" class="size-3.5" />{{ b.left }}</span>
          </div>
        </UCard>
      </ULink>
      <UButton :to="href('Contribute')" color="neutral" variant="outline" label="All contribution tasks" trailing-icon="i-lucide-arrow-right" class="self-start no-underline" />
    </section>
  </div>
</template>
