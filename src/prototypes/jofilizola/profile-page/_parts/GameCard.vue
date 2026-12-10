<script setup lang="ts">
import { gameRoleIcon, type GameEntry } from './data'

// A game the person is part of, with the role(s) they hold on it, from the community roles: Contributor, Maintainer,
// Playtester, Mentor / Reviewer, Lead Maintainer. A bordered UCard, as cards in a grid are; roles are neutral badges.
defineProps<{ game: GameEntry }>()
</script>

<template>
  <UCard as="article" variant="bordered" :ui="{ root: 'flex flex-col overflow-hidden', body: 'flex flex-1 flex-col gap-3 p-0 sm:p-0' }">
    <img :src="game.image" alt="" class="h-36 w-full object-cover" />
    <div class="flex flex-1 flex-col gap-3 p-4 sm:p-5">
      <div class="flex flex-wrap gap-1.5">
        <UBadge v-for="r in game.roles" :key="r" color="neutral" variant="soft" :icon="gameRoleIcon[r]" :label="r" />
      </div>
      <h3 class="text-lg font-semibold text-highlighted">{{ game.name }}</h3>
      <p class="text-sm text-toned">{{ game.blurb }}</p>
      <USeparator class="mt-auto" />
      <dl class="flex flex-wrap gap-x-5 gap-y-1">
        <div v-for="s in game.stats" :key="s.label" class="flex items-baseline gap-1.5">
          <dt class="text-xs text-muted">{{ s.label }}</dt>
          <dd class="text-sm font-semibold text-highlighted">{{ s.value }}</dd>
        </div>
        <div class="flex items-baseline gap-1.5"><dt class="text-xs text-muted">Since</dt><dd class="text-sm font-semibold text-highlighted">{{ game.since }}</dd></div>
      </dl>
    </div>
  </UCard>
</template>
