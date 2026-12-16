<!-- @studio-id 25t8t8x6pr0ndmtg -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import GameCard from './_parts/GameCard.vue'
import MediaCard from './_parts/MediaCard.vue'
import Screen from './_parts/Screen.vue'
import { FEATURED } from './_parts/content'
import { GAMES } from './_parts/data'
import { COLLECTIONS, type Collection } from './_parts/gallery'
import { useOnboarding } from './_parts/useOnboarding'

// Games landing, guest view: featured first (Threadbare, and two games from outside: Neighborhoods by E-Line Media,
// coming soon on Steam, and Endstar), then everything, with filters. Play never hits a wall: every game opens and plays without an account.
// Then the collections (Learner games of the year, Games for Change arcade winners): each shows three games, and its
// title opens the whole collection on its own page (Joana, 15 Dec 2026). Only Threadbare is fully drawn; the others share its page with their own title and art (samples).
const { s } = useOnboarding()
const GENRES = ['All', 'Adventure', 'Puzzle', 'Platformer', 'Arcade', 'Story']
const genre = ref('All')
const list = computed(() => GAMES.filter((g) => genre.value === 'All' || g.genre === genre.value))
const open = (c: Collection) => (s.collection = c.id)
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
          <h1 class="text-3xl md:text-4xl text-highlighted">{{ $t('explore_games') }}</h1>
          <p class="max-w-2xl text-base text-muted">Games made by learners, cohorts and the Endless community. Play any of them right here, no account needed.</p>
        </header>
        <!-- Featured: Threadbare plays here; the other two open their own pages. -->
        <section class="flex flex-col gap-4" aria-labelledby="featured">
          <h2 id="featured" class="text-lg text-highlighted">Featured</h2>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <component
              :is="f.url ? 'a' : PrototypeLink"
              v-for="f in FEATURED"
              :key="f.id"
              v-bind="f.url ? { href: f.url, target: '_blank', rel: 'noopener' } : { to: 'Game' }"
              class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              @click="!f.url && pick('threadbare')"
            >
              <MediaCard :art="f.art" :logo="'logo' in f ? f.logo : undefined" :pixel="f.pixel" :title="f.title" :body="f.line" :by="f.by" :tags="f.tags" :cta="f.action" :external="!!f.url" />
            </component>
          </div>
        </section>

        <!-- Collections: the title row is the way into the full page. -->
        <section v-for="c in COLLECTIONS" :key="c.id" class="flex flex-col gap-4" :aria-labelledby="`col-${c.id}`">
          <PrototypeLink to="Collection" class="group/col flex items-end justify-between gap-4 rounded-lg no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" @click="open(c)">
            <span class="flex items-start gap-3">
              <span class="flex size-9 flex-none items-center justify-center rounded-md bg-elevated"><UIcon :name="c.icon" class="size-5 text-primary" /></span>
              <span class="flex flex-col gap-1">
                <h2 :id="`col-${c.id}`" class="flex items-center gap-1 text-lg text-highlighted">{{ c.title }}<UIcon name="i-lucide-chevron-right" class="size-5 text-muted transition-transform duration-150 group-hover/col:translate-x-1" /></h2>
                <span class="text-sm text-muted">{{ c.line }}</span>
              </span>
            </span>
            <UButton as="span" color="neutral" variant="ghost" :label="`See all ${c.games.length}`" trailing-icon="i-lucide-arrow-right" class="flex-none" />
          </PrototypeLink>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <PrototypeLink v-for="g in c.games.slice(0, 3)" :key="g.id" to="Game" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="pick('threadbare')">
              <GameCard :title="g.title" :by="g.by" :art="g.art" :badge="g.award" :badge-icon="c.icon" :meta="`${g.genre} · made in ${g.made}`" />
            </PrototypeLink>
          </div>
        </section>

        <h2 class="text-lg text-highlighted">All games</h2>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
          <UButton v-for="g in GENRES" :key="g" size="sm" color="neutral" :variant="genre === g ? 'solid' : 'outline'" :label="g" :aria-pressed="genre === g" @click="genre = g" />
        </div>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <PrototypeLink v-for="g in list" :key="g.id" to="Game" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="pick(g.id)">
            <GameCard :title="g.title" :by="g.by" :art="g.art" :pixel="g.pixel" :meta="g.genre" :tags="g.tags" />
          </PrototypeLink>
        </div>
      </div>
    </AppSimplePage>
  </Screen>
</template>
