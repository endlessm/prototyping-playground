<!-- @studio-id 6sy8vrrfx6kn546s -->
<!-- @studio-state t4mtzd7nzs6xy4we Learner games of the year -->
<!-- @studio-state dcnpv2bjkwt6s9kz Games for Change arcade winners -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import GameCard from './_parts/GameCard.vue'
import Screen from './_parts/Screen.vue'
import { COLLECTIONS, collectionById } from './_parts/gallery'
import { useOnboarding } from './_parts/useOnboarding'

// A games collection on its own page: what a section on Play opens into (Joana, 15 Dec 2026). Learner games of the
// year or Games for Change arcade winners: what the collection is, how games get in, then every game, with a filter
// by genre. Switch collections from the chips under the title.
const { s } = useOnboarding()
const href = usePrototypeArtifactHref()
const c = computed(() => collectionById(s.collection))
const genre = ref('All')
const genres = computed(() => ['All', ...new Set(c.value.games.map((g) => g.genre))])
const list = computed(() => c.value.games.filter((g) => genre.value === 'All' || g.genre === genre.value))
const pick = () => ((s.gameId = 'threadbare'), (s.gameTab = 'comments'))
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
export const states = [
  { title: 'Learner games of the year', system: frame({ collection: 'goty' }) },
  { title: 'Games for Change arcade winners', system: frame({ collection: 'g4c' }) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-8 pb-8">
        <header class="flex flex-col gap-4">
          <UButton :to="href('Games')" color="neutral" variant="link" icon="i-lucide-arrow-left" label="Play" class="self-start px-0 no-underline" />
          <div class="flex items-start gap-4">
            <span class="flex size-12 flex-none items-center justify-center rounded-lg bg-elevated"><UIcon :name="c.icon" class="size-6 text-primary" /></span>
            <div class="flex max-w-3xl flex-col gap-2">
              <h1 class="text-3xl text-highlighted md:text-4xl">{{ c.title }}</h1>
              <p class="text-base text-muted">{{ c.line }}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2" role="group" aria-label="Collections">
            <UButton v-for="x in COLLECTIONS" :key="x.id" size="sm" color="neutral" :variant="x.id === c.id ? 'solid' : 'outline'" :icon="x.icon" :label="x.title" :aria-pressed="x.id === c.id" @click="(s.collection = x.id), (genre = 'All')" />
          </div>
        </header>

        <UAlert color="neutral" variant="subtle" icon="i-lucide-info" title="How games get in" :description="c.about" />

        <div class="flex flex-col gap-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-lg text-highlighted">{{ list.length }} {{ list.length === 1 ? 'game' : 'games' }}</h2>
            <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
              <UButton v-for="g in genres" :key="g" size="sm" color="neutral" :variant="genre === g ? 'solid' : 'outline'" :label="g" :aria-pressed="genre === g" @click="genre = g" />
            </div>
          </div>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <PrototypeLink v-for="g in list" :key="g.id" to="Game" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="pick">
              <GameCard :title="g.title" :by="g.by" :art="g.art" :badge="g.award" :badge-icon="c.icon" :meta="`${g.genre} · made in ${g.made}`" />
            </PrototypeLink>
          </div>
        </div>
      </div>
    </AppSimplePage>
  </Screen>
</template>
