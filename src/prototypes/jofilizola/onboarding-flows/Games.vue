<!-- @studio-id 25t8t8x6pr0ndmtg -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Screen from './_parts/Screen.vue'
import { GAMES } from './_parts/data'
import { useOnboarding } from './_parts/useOnboarding'

// Games landing, guest view, with filters. Play never hits a wall: every game opens and plays without an account.
// Only Threadbare is fully drawn; the others share its page with their own title and art (samples).
const { s } = useOnboarding()
const GENRES = ['All', 'Adventure', 'Puzzle', 'Platformer', 'Arcade', 'Story']
const genre = ref('All')
const list = computed(() => GAMES.filter((g) => genre.value === 'All' || g.genre === genre.value))
function pick(id: string) {
  s.gameId = id
  s.gameTab = 'comments'
}
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-8">
        <header class="flex flex-col gap-3">
          <span class="text-xs font-semibold text-muted uppercase">Play</span>
          <h1 class="text-2xl text-highlighted md:text-4xl">{{ $t('explore_games') }}</h1>
          <p class="max-w-2xl text-lg text-muted">Games made by learners, cohorts and the Endless community. Play any of them right here, no account needed.</p>
        </header>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
          <UButton v-for="g in GENRES" :key="g" size="sm" color="neutral" :variant="genre === g ? 'solid' : 'outline'" :label="g" :aria-pressed="genre === g" @click="genre = g" />
        </div>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <PrototypeLink v-for="g in list" :key="g.id" to="Game" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="pick(g.id)">
            <UCard variant="bordered" class="h-full overflow-hidden transition-colors duration-150 ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ header: 'p-0 sm:p-0', body: 'p-4 sm:p-4' }">
              <template #header>
                <div class="relative h-40 overflow-hidden bg-elevated">
                  <img :src="g.art" alt="" class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" :class="g.pixel ? '[image-rendering:pixelated]' : ''" />
                  <span class="absolute end-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-default ring ring-default" aria-hidden="true"><UIcon name="i-lucide-play" class="size-5 text-primary" /></span>
                </div>
              </template>
              <div class="flex flex-col gap-1">
                <span class="font-heading text-lg font-semibold text-highlighted">{{ g.title }}</span>
                <span class="text-sm text-muted">by {{ g.by }} · {{ g.genre }}</span>
                <span class="flex flex-wrap gap-1.5 pt-2">
                  <UBadge v-for="t in g.tags" :key="t" color="neutral" variant="soft" size="sm" :label="t" />
                </span>
              </div>
            </UCard>
          </PrototypeLink>
        </div>
      </div>
    </AppSimplePage>
  </Screen>
</template>
