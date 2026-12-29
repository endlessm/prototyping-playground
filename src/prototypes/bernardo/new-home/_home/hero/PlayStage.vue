<script setup lang="ts">
import { computed } from 'vue'
import { featuredGames, games } from './content'

// `featured` shows the featured games first, Neighborhoods among them: five covers in place of four.
const { featured = false } = defineProps<{ featured?: boolean }>()
const shown = computed(() => (featured ? featuredGames : games))
</script>

<template>
  <ul class="shelf" :class="{ 'shelf-five': featured }">
    <li v-for="game in shown" :key="game.name" class="min-w-0">
      <component
        :is="game.href ? 'a' : 'div'"
        class="group block rounded-2xl no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverted"
        :href="game.href"
        :target="game.href && '_blank'"
        :rel="game.href && 'noopener'"
      >
        <span class="cover">
          <img
            :src="game.art"
            alt=""
            :style="{ objectPosition: game.position, transformOrigin: game.position, scale: game.zoom }"
          />
        </span>
        <span class="mt-3 block truncate text-base font-semibold text-highlighted">{{ game.name }}</span>
        <span class="block text-sm text-pretty text-muted">{{ game.by }}</span>
      </component>
    </li>
  </ul>
</template>

<style scoped>
.shelf {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 16px;
}

.cover {
  display: block;
  aspect-ratio: 16 / 11;
  overflow: hidden;
  border-radius: 16px;
  background: var(--ui-bg-elevated);
  transition: translate 0.25s cubic-bezier(0.23, 1, 0.32, 1);
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Two by two, the first of five takes a whole row. */
.shelf-five > li:first-child {
  grid-column: 1 / -1;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .group:hover .cover {
    translate: 0 -6px;
  }
}

@container hero (min-width: 900px) {
  .shelf {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
  }

  .shelf-five {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 20px;
  }

  .shelf-five > li:first-child {
    grid-column: auto;
  }
}
</style>
