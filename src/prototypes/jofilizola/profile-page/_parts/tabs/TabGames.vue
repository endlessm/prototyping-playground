<script setup lang="ts">
import GameCard from '../GameCard.vue'
import { gameRoleIcon, type GameRole } from '../data'
import { useProfile } from '../useProfile'

const p = useProfile()
const legend: { role: GameRole; what: string }[] = [
  { role: 'Player', what: 'Plays and rates the game.' },
  { role: 'Playtester', what: 'Tests builds and reports what breaks.' },
  { role: 'Contributor', what: 'Opens issues and pull requests, adds assets.' },
  { role: 'Mentor / Reviewer', what: 'Reviews and verifies contributions.' },
  { role: 'Maintainer', what: 'Merges contributions, approves tasks, assigns reviewers.' },
  { role: 'Lead Maintainer', what: 'Sets contributor rules, publishes releases and credits.' },
]
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="grid grid-cols-1 gap-4 @2xl:grid-cols-2">
      <GameCard v-for="g in p.persona.games" :key="g.name" :game="g" />
    </div>
    <UCard variant="soft">
      <details class="text-sm">
        <summary class="cursor-pointer text-sm font-medium text-highlighted">What the roles mean</summary>
        <ul class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <li v-for="l in legend" :key="l.role" class="flex items-start gap-2">
            <UBadge color="neutral" variant="soft" :icon="gameRoleIcon[l.role]" :label="l.role" class="flex-none" />
            <span class="text-sm text-toned">{{ l.what }}</span>
          </li>
        </ul>
      </details>
    </UCard>
  </div>
</template>
