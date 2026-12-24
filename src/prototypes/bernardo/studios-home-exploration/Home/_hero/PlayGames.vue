<script setup lang="ts">
import { computed } from 'vue'
import { games as allGames, type Game } from './content'

// Play: game cards floating over the hero. The studio's two games in the middle, StoryQuests made by learners around
// them, each with its credit and how it runs (in the browser, inside Threadbare, or installed). It lays itself out
// by its own width; the floating stops off screen and under reduced motion.
const props = withDefaults(defineProps<{ games?: Game[] }>(), { games: () => allGames.slice(0, 6) })

const ours = computed(() => props.games.filter((game) => game.ours))
const quests = computed(() => props.games.filter((game) => !game.ours))
// Where each StoryQuest sits around the studio's games: two on the left, two on the right.
const sides = ['hp-a', 'hp-b', 'hp-c', 'hp-d']
</script>

<template>
  <div class="hp-place">
    <ul class="hp-table" aria-label="Games">
      <li v-for="(game, i) in ours" :key="game.id" class="hp-card hp-ours" :class="i === 0 ? 'hp-first' : 'hp-second'">
        <div class="hp-float">
          <div class="hp-frame">
            <img
              class="hp-cover"
              :src="game.art"
              alt=""
              draggable="false"
              :style="{
                '--hp-at': game.artPosition ?? '50% 50%',
                '--hp-zoom': game.artZoom ?? 1,
                '--hp-at-tall': game.artPositionTall ?? game.artPosition ?? '50% 50%',
                '--hp-zoom-tall': game.artZoomTall ?? game.artZoom ?? 1,
              }"
            />
          </div>
          <div class="hp-info">
            <p class="hp-kind">Our game</p>
            <p class="hp-name">{{ game.name }}</p>
            <p class="hp-credit">By {{ game.credit }}</p>
            <p class="hp-runs" :class="{ 'hp-install': game.runsIcon === 'i-lucide-download' }">
              <UIcon :name="game.runsIcon" class="hp-runs-icon" aria-hidden="true" />{{ game.runs }}
            </p>
          </div>
        </div>
      </li>
      <li v-for="(game, i) in quests" :key="game.id" class="hp-card hp-quest" :class="sides[i]">
        <div class="hp-float">
          <div class="hp-frame">
            <img
              class="hp-cover"
              :src="game.art"
              alt=""
              draggable="false"
              :style="{
                objectPosition: game.artPosition,
                transformOrigin: game.artPosition,
                scale: game.artZoom,
              }"
            />
          </div>
          <div class="hp-info">
            <p class="hp-kind">StoryQuest by learners</p>
            <p class="hp-name">{{ game.name }}</p>
            <p class="hp-credit">{{ game.credit }}</p>
            <p class="hp-runs">
              <UIcon :name="game.runsIcon" class="hp-runs-icon" aria-hidden="true" />{{ game.runs }}
            </p>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.hp-place {
  container: hero-play / inline-size;
  width: 100%;
}

.hp-table {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
}

.hp-ours {
  grid-column: 1 / -1;
}

.hp-card {
  --hp-tilt: 0deg;
  --hp-rise: 0px;
  --hp-time: 6s;
  --hp-delay: 0s;
  min-width: 0;
}

.hp-float {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid #0f172914;
  border-radius: var(--kit-radius-md, 12px);
  background: #fff;
  box-shadow:
    0 22px 44px -12px #0f172a2e,
    0 3px 10px #0f172a0f;
  transform: translateY(var(--hp-rise)) rotate(var(--hp-tilt));
  animation: hp-drift var(--hp-time) ease-in-out var(--hp-delay) infinite alternate;
  animation-play-state: var(--kit-play, running);
}

.hp-frame {
  overflow: hidden;
}

.hp-cover {
  display: block;
  width: 100%;
  object-fit: cover;
  aspect-ratio: 4 / 3;
  background: #e2e8f0;
}

.hp-ours .hp-cover {
  aspect-ratio: 16 / 9;
  object-position: var(--hp-at);
  transform-origin: var(--hp-at);
  scale: var(--hp-zoom);
}

.hp-quest .hp-cover {
  aspect-ratio: 16 / 10;
}

.hp-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px 12px;
}

.hp-kind {
  margin: 0;
  color: #be123c;
  font-size: 12px;
  font-weight: 600;
}

.hp-name {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 700;
  line-height: 18px;
}

.hp-ours .hp-name {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 800;
  line-height: 26px;
}

.hp-credit {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 12px;
  line-height: 16px;
}

.hp-runs {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  align-self: flex-start;
  margin: 8px 0 0;
  padding: 3px 8px;
  border-radius: 999px;
  background: #f0fdf4;
  color: #15803d;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}

/* Something to install reads differently from something that plays right away. */
.hp-runs.hp-install {
  background: #fff7ed;
  color: #c2410c;
}

.hp-runs-icon {
  flex: none;
  width: 12px;
  height: 12px;
}

@container hero-play (min-width: 560px) {
  .hp-table {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .hp-ours {
    grid-column: span 2;
  }
}

/* Room enough to float: the studio's games in the middle, the StoryQuests around them. Each side is one column of two
   cards, 240px wide, that meet in the middle with one gap and float together, so both sides keep the same rhythm. */
@container hero-play (min-width: 880px) {
  .hp-table {
    grid-template-columns: minmax(0, 240px) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 240px);
    grid-template-areas:
      'a first second c'
      'b first second d';
    gap: 24px 26px;
    align-items: center;
    padding: 10px 0 26px;
  }

  .hp-ours {
    grid-column: auto;
    grid-row: span 2;
  }

  /* A tall cover gets its own crop. */
  .hp-ours .hp-cover {
    aspect-ratio: 4 / 5;
    object-position: var(--hp-at-tall);
    transform-origin: var(--hp-at-tall);
    scale: var(--hp-zoom-tall);
  }

  .hp-first {
    grid-area: first;
    --hp-tilt: -1.5deg;
    --hp-time: 7s;
  }

  .hp-second {
    grid-area: second;
    --hp-tilt: 1.5deg;
    --hp-rise: 18px;
    --hp-time: 6.4s;
    --hp-delay: -2s;
  }

  .hp-a,
  .hp-c {
    align-self: end;
  }

  .hp-b,
  .hp-d {
    align-self: start;
  }

  .hp-a,
  .hp-b {
    --hp-rise: 6px;
    --hp-time: 6s;
    --hp-delay: -1s;
  }

  .hp-c,
  .hp-d {
    --hp-rise: -6px;
    --hp-time: 6.6s;
    --hp-delay: -3.4s;
  }

  .hp-a {
    grid-area: a;
    --hp-tilt: -3deg;
  }

  .hp-b {
    grid-area: b;
    --hp-tilt: 2deg;
  }

  .hp-c {
    grid-area: c;
    --hp-tilt: 3deg;
  }

  .hp-d {
    grid-area: d;
    --hp-tilt: -2deg;
  }

  .hp-info {
    padding: 12px 14px 14px;
  }
}

@keyframes hp-drift {
  to {
    transform: translateY(calc(var(--hp-rise) - 10px)) rotate(calc(var(--hp-tilt) * -0.4));
  }
}

@media (prefers-reduced-motion: reduce) {
  .hp-float {
    animation: none;
  }
}
</style>
