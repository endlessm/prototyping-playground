<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import UpcomingEvents from '~/components/Dashboard/UpcomingEvents.vue'
import { LOOKING } from './content'
import { BOUNTIES } from './data'
import { useOnboarding } from './useOnboarding'
import { avatarFor } from './avatars'

// The column beside New & Noteworthy (Joana, 15 Dec 2026: it can hold what used to stack above the feed). In order:
// upcoming events (the app's own card), your cohort's dates once you're in one, then one card for who the hero's
// switcher says you are: Find your team for learners, Get paid (the bounty site) for makers. Less stuff (Joana). Every card is a UCard with the same header:
// a text-base title and a ghost link.
const { s, slot } = useOnboarding()
const href = usePrototypeArtifactHref()
const BOUNTY_SITE = 'https://contributions.endlessstudios.com/'
const ROW = 'flex items-center gap-3 px-4 py-3 no-underline transition-colors duration-150 ease-out hover:bg-elevated/50 motion-reduce:transition-none'
</script>

<template>
  <div class="flex flex-col gap-6">
    <UpcomingEvents />

    <UCard v-if="slot === 'program' && s.flow !== 'contributor'" :ui="{ body: 'p-0 sm:p-0' }">
      <template #header><h2 class="text-base text-highlighted">Your cohort</h2></template>
      <ul class="divide-y divide-default">
        <li class="flex flex-col gap-0.5 px-4 py-3">
          <span class="text-sm font-medium text-highlighted">Session 5</span>
          <span class="text-xs text-muted">Core: Threadbare · Friday at 3pm</span>
        </li>
        <li class="flex flex-col gap-0.5 px-4 py-3">
          <span class="text-sm font-medium text-highlighted">Peer review</span>
          <span class="text-xs text-muted">Core: Threadbare · Due in 3 days</span>
        </li>
      </ul>
    </UCard>

    <!-- Get paid: the bounty site, outside the Workshop. Only for makers (Joana: less stuff, by who you are). -->
    <UCard v-if="s.who === 'make'" variant="solid" :ui="{ body: 'flex flex-col gap-4' }">
      <div class="flex flex-col gap-1">
        <h2 class="text-base text-inverted">Get paid to make game pieces</h2>
        <p class="text-sm text-dimmed">Sprites, sound and code for real games, on the Endless bounty site. For adults, 18 and over.</p>
      </div>
      <ul class="flex flex-col gap-2">
        <li v-for="b in BOUNTIES" :key="b.title">
          <a :href="BOUNTY_SITE" target="_blank" rel="noopener" class="flex items-baseline gap-3 rounded-md text-sm no-underline hover:underline focus-visible:outline-2 focus-visible:outline-primary">
            <span class="w-20 flex-none font-semibold text-inverted tabular-nums">{{ b.reward }}</span>
            <span class="min-w-0 truncate text-dimmed">{{ b.title }}</span>
          </a>
        </li>
      </ul>
      <UButton :href="BOUNTY_SITE" target="_blank" color="neutral" variant="outline" label="Go to the bounty site" trailing-icon="i-lucide-external-link" class="self-start no-underline" />
      <ULink :to="href('Game')" class="text-sm text-dimmed no-underline hover:text-inverted" @click="(s.gameId = 'threadbare'), (s.gameTab = 'bounties')">Under 18? Earn a spotlight with <em>Threadbare</em>’s bounties.</ULink>
    </UCard>

    <!-- Find your team: for learners. -->
    <UCard v-if="s.who === 'learn'" :ui="{ body: 'p-0 sm:p-0' }">
      <template #header>
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-base text-highlighted">Find your team</h2>
          <PrototypeLink to="Collaborate" class="no-underline"><UButton as="span" size="sm" color="neutral" variant="ghost" label="All" trailing-icon="i-lucide-arrow-right" /></PrototypeLink>
        </div>
      </template>
      <ul class="divide-y divide-default">
        <li v-for="p in LOOKING.slice(0, 3)" :key="p.who">
          <PrototypeLink to="Collaborate" :class="ROW">
            <UAvatar :src="avatarFor(p.who)" :alt="p.who" size="sm" />
            <span class="flex min-w-0 flex-col">
              <span class="truncate text-sm font-medium text-highlighted">{{ p.wants }}</span>
              <span class="truncate text-xs text-muted">{{ p.role }} · {{ p.who }}</span>
            </span>
          </PrototypeLink>
        </li>
      </ul>
    </UCard>

  </div>
</template>
