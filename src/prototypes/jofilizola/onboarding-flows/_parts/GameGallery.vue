<script setup lang="ts">
import { computed } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import GameCard from './GameCard.vue'
import { MADE_GAMES } from './gallery'
import { useOnboarding } from './useOnboarding'

// The games gallery: games makers built with the Workshop's tools (Scene Stitcher mini games, Godot mods, team
// StoryQuests in Backstitch, jam entries). The same GameCard as Play, with what it was made in, plays and reactions.
const props = withDefaults(defineProps<{ limit?: number; title?: string; line?: string }>(), {
  limit: 6,
  title: 'Games made with Threadbare',
  line: 'Mods, mini games and StoryQuests by the community. Play them, then make your own.',
})
const { s } = useOnboarding()
const shown = computed(() => MADE_GAMES.slice(0, props.limit))
const plays = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace('.0', '')}k` : String(n))
</script>

<template>
  <section class="flex flex-col gap-4" aria-labelledby="game-gallery">
    <div class="flex flex-col gap-1">
      <h2 id="game-gallery" class="text-lg text-highlighted">{{ title }}</h2>
      <p class="text-sm text-muted">{{ line }}</p>
    </div>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <PrototypeLink v-for="m in shown" :key="m.id" to="Game" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="(s.gameId = 'threadbare'), (s.gameTab = 'comments')">
        <GameCard :title="m.title" :by="m.by" :art="m.art" :badge="m.tag" :meta="`Made in ${m.made} · ${plays(m.plays)} plays · ${m.reactions} reactions`" />
      </PrototypeLink>
    </div>
  </section>
</template>
