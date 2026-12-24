<script setup lang="ts">
import { games, urls } from './content'
import PlayGame from './r3-PlayGame.vue'
import type { GridMetrics } from './r3-grid'

// Play's stage (v08): a row of game cards on the grid, our two games and two StoryQuests made by learners, and a
// small game played over the whole hero. A later version puts its own game in the slot.
defineProps<{
  metrics: GridMetrics
  running: boolean
  still: boolean
  ripple: (x: number, y: number, cells?: number) => void
}>()

const shown = ['threadbare', 'endstar', 'lino', 'renya'].map((id) => games.find((game) => game.id === id)!)
const hrefs: Record<string, string> = { threadbare: urls.threadbare, endstar: urls.endstar }
</script>

<template>
  <div class="ps-stage">
    <slot>
      <PlayGame v-if="!still" :metrics="metrics" :running="running" :ripple="ripple" />
    </slot>
    <ul class="ps-shelf">
      <li v-for="game in shown" :key="game.id" class="ps-game" data-solid>
        <component
          :is="hrefs[game.id] ? 'a' : 'div'"
          class="ps-link"
          :href="hrefs[game.id]"
          :target="hrefs[game.id] ? '_blank' : undefined"
          :rel="hrefs[game.id] ? 'noopener' : undefined"
        >
          <span class="ps-cover">
            <img
              :src="game.art"
              :alt="`${game.name} cover`"
              :style="{
                objectPosition: game.artPosition ?? 'center',
                transform: `scale(${game.artZoom ?? 1})`,
                transformOrigin: game.artPosition ?? 'center',
              }"
            />
            <UBadge class="ps-kind" :color="game.ours ? 'primary' : 'neutral'" variant="solid" size="sm">
              {{ game.ours ? 'Our Game' : 'Made by Learners' }}
            </UBadge>
          </span>
          <span class="ps-words">
            <span class="ps-name">{{ game.name }}</span>
            <span class="ps-by">{{ game.ours ? game.runs : game.credit }}</span>
          </span>
        </component>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* The site's container: 1216 pixels of content, or the hero less the site's gutters. */
.ps-stage {
  --ps-row: min(1216px, 100cqw - 40px);
}

@container g8 (min-width: 640px) {
  .ps-stage {
    --ps-row: min(1216px, 100cqw - 56px);
  }
}

@container g8 (min-width: 1024px) {
  .ps-stage {
    --ps-row: min(1216px, 100cqw - 64px);
  }
}

/* Four cards across, sharing the container's width, so the row lines up with the top bar and the sections under
   the hero. `--g7-row-over` is one pixel on a grid whose lines fall on the container's edges: the row then covers
   its last line too. */
.ps-shelf {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: 32px;
  width: calc(var(--ps-row) + var(--g7-row-over, 0px));
  margin: 0 auto 0 calc((100% - var(--ps-row)) / 2);
  padding: 0;
  list-style: none;
}

.ps-game {
  animation: ps-arrive 0.5s cubic-bezier(0.23, 1, 0.32, 1) both;
}

.ps-game:nth-child(2) {
  animation-delay: 60ms;
}

.ps-game:nth-child(3) {
  animation-delay: 120ms;
}

.ps-game:nth-child(4) {
  animation-delay: 180ms;
}

@keyframes ps-arrive {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

.ps-link {
  display: block;
  overflow: hidden;
  border: 1px solid var(--ui-border-accented);
  border-radius: calc(var(--ui-radius) * 2);
  background: var(--ui-bg);
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.05);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.2s cubic-bezier(0.23, 1, 0.32, 1),
    box-shadow 0.2s ease;
}

.ps-link:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}

.ps-cover {
  position: relative;
  display: block;
  height: calc(var(--g7-cell) * var(--ps-cover, 3) - 1px);
  overflow: hidden;
  background: var(--ui-bg-elevated);
}

.ps-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ps-kind {
  position: absolute;
  top: 10px;
  left: 10px;
}

.ps-words {
  display: flex;
  height: calc(var(--g7-cell) * var(--ps-words, 1));
  flex-direction: column;
  justify-content: center;
  padding-inline: 14px;
}

.ps-name {
  overflow: hidden;
  color: var(--ui-text-highlighted);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ps-by {
  overflow: hidden;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) {
  .ps-link:hover {
    box-shadow: 0 14px 28px -14px color-mix(in oklab, var(--ui-primary) 45%, transparent);
    transform: translateY(-4px);
  }
}

/* Too narrow for four across: the row scrolls sideways, one card at a time. */
@container g8 (max-width: 1279px) {
  .ps-shelf {
    grid-auto-columns: minmax(220px, 280px);
    gap: 16px;
    justify-content: start;
    width: auto;
    margin-inline: -20px;
    padding: 4px 20px 12px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
  }

  .ps-game {
    scroll-snap-align: center;
  }

  .ps-cover {
    height: 168px;
  }

  .ps-words {
    height: 56px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ps-game {
    animation-name: none;
  }

  .ps-link {
    transition: none;
  }
}
</style>
