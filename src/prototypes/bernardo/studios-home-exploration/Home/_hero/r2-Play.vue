<script setup lang="ts">
import { games, urls } from './content'

// Play: Threadbare large, then Endstar and three StoryQuests, as a shelf of real covers. Our two games link to where
// they run; the StoryQuests are examples of what plays inside Threadbare, so they don't pretend to be links.
const pick = ['threadbare', 'endstar', 'lino', 'renya', 'abrigo']
const shown = pick.map((id) => games.find((g) => g.id === id)!)
const hrefs: Record<string, string> = { threadbare: urls.threadbare, endstar: urls.endstar }
</script>

<template>
  <ul class="r2g">
    <li v-for="(game, i) in shown" :key="game.id" class="r2g-item" :class="{ 'r2g-lead': i === 0 }">
      <component
        :is="hrefs[game.id] ? 'a' : 'div'"
        :href="hrefs[game.id]"
        :target="hrefs[game.id] ? '_blank' : undefined"
        :rel="hrefs[game.id] ? 'noopener' : undefined"
        class="r2g-card"
      >
        <span class="r2g-art">
          <img
            :src="game.art"
            :alt="`${game.name} cover`"
            :style="{
              objectPosition: (i === 0 ? game.artPositionTall : undefined) ?? game.artPosition ?? 'center',
              transform: i === 0 ? undefined : `scale(${game.artZoom ?? 1})`,
              transformOrigin: game.artPosition ?? 'center',
            }"
          />
        </span>
        <span class="r2g-name">
          {{ game.name }}
          <UIcon v-if="hrefs[game.id]" name="i-lucide-arrow-up-right" class="r2g-out" aria-hidden="true" />
        </span>
        <span class="r2g-meta">{{ game.ours ? game.runs : game.credit }}</span>
      </component>
    </li>
  </ul>
</template>

<style scoped>
.r2g {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.r2g-lead {
  grid-column: 1 / -1;
}

.r2g-card {
  display: grid;
  gap: 4px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
}

.r2g-card:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 4px;
}

.r2g-art {
  display: block;
  aspect-ratio: 16 / 9;
  margin-bottom: 8px;
  overflow: hidden;
  border-radius: 8px;
  background: #f5f5f3;
}

.r2g-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: scale 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  a.r2g-card:hover .r2g-art img {
    scale: 1.04;
  }
}

.r2g-name {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #17181c;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
}

.r2g-out {
  width: 16px;
  height: 16px;
  color: #626777;
}

.r2g-meta {
  color: #626777;
  font-size: 14px;
  line-height: 1.4;
}

@container kit-section (min-width: 640px) {
  .r2g {
    grid-template-columns: 1.5fr 1fr 1fr;
    gap: 24px;
  }

  .r2g-lead {
    grid-row: span 2;
    grid-column: auto;
  }

  .r2g-lead .r2g-card {
    grid-template-rows: 1fr auto auto;
    height: 100%;
  }

  .r2g-lead .r2g-art {
    aspect-ratio: auto;
    min-height: 0;
  }

  .r2g-lead .r2g-name {
    font-size: 20px;
  }
}

/* In v04's window, which keeps one height for every choice: the shelf fills it, each cover taking what its row
   leaves after the names. */
@container kit-section (min-width: 1024px) {
  .r2g {
    grid-template-rows: minmax(0, 1fr) minmax(0, 1fr);
    height: 100%;
  }

  .r2g-item {
    min-height: 0;
  }

  .r2g-card {
    grid-template-rows: minmax(0, 1fr) auto auto;
    height: 100%;
  }

  .r2g-art {
    aspect-ratio: auto;
    min-height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .r2g-art img {
    transition: none;
  }
}
</style>
