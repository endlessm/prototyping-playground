<script setup lang="ts">
import { u } from './hero'
import { games } from './games'
import type { Offer } from './offers'

const props = defineProps<{
  selectedId?: string
  away: Set<string>
  // The covers spread across a low, wide room under the hero's copy, instead of the tall one beside it.
  low?: boolean
}>()
defineEmits<{ pick: [id: string] }>()

// "StoryQuest · By learners" is too long under a small cover: the card keeps who made it.
const maker = (game: Offer) => game.kind.split(' · ').at(-1)

// Where each cover lies on the table, in the order of the games: its centre, width, tilt and how near it is.
const tallTable = [
  { x: 716, y: 246, width: 262, turn: -3, depth: 1 },
  { x: 998, y: 404, width: 250, turn: 3, depth: 1 },
  { x: 938, y: 152, width: 160, turn: 5, depth: 0.6 },
  { x: 752, y: 488, width: 166, turn: -5, depth: 0.7 },
  { x: 902, y: 556, width: 150, turn: 2, depth: 0.5 },
  { x: 1072, y: 216, width: 150, turn: -4, depth: 0.4 },
  { x: 582, y: 470, width: 158, turn: 4, depth: 0.5 },
  { x: 1080, y: 566, width: 150, turn: -3, depth: 0.4 },
]

// The same table for the room under the copy of an 800-unit hero: the two big covers in the middle, three small
// ones on either side. The longest name sits at the far right, where no cover lies under it.
const lowTable = [
  { x: 488, y: 618, width: 252, turn: -3, depth: 1 },
  { x: 754, y: 630, width: 240, turn: 3, depth: 1 },
  { x: 266, y: 540, width: 160, turn: 5, depth: 0.6 },
  { x: 284, y: 692, width: 158, turn: -5, depth: 0.7 },
  { x: 118, y: 628, width: 150, turn: 2, depth: 0.5 },
  { x: 1108, y: 626, width: 150, turn: -3, depth: 0.4 },
  { x: 952, y: 700, width: 160, turn: 4, depth: 0.5 },
  { x: 966, y: 546, width: 158, turn: -4, depth: 0.4 },
]

function placed(index: number) {
  const place = (props.low ? lowTable : tallTable)[index]!
  return {
    left: u(place.x - place.width / 2),
    top: u(place.y),
    width: u(place.width),
    zIndex: Math.round(place.depth * 10),
    '--turn': `${place.turn}deg`,
    '--depth': place.depth,
    '--i': index,
  }
}
</script>

<template>
  <div class="play" :class="{ dimmed: selectedId }">
    <button
      v-for="(game, i) in games"
      :key="game.id"
      type="button"
      class="game"
      :class="{ away: away.has(game.id), big: i < 2 }"
      :style="placed(i)"
      :data-offer="game.id"
      :aria-label="game.name"
      :aria-pressed="selectedId === game.id"
      @click="$emit('pick', game.id)"
    >
      <span class="drift">
        <span class="sway" :style="{ animationDelay: `${i * -1.1}s` }">
          <span class="print">
            <img
              :src="game.art"
              alt=""
              draggable="false"
              :style="{ objectPosition: game.artPosition }"
            />
            <span class="caption">
              <span class="name">{{ game.name }}</span>
              <span class="maker">{{ maker(game) }}</span>
            </span>
          </span>
        </span>
      </span>
    </button>
  </div>
</template>

<style scoped>
.play {
  position: absolute;
  inset: 0;
}

.game {
  position: absolute;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
  translate: 0 -50%;
  transition:
    opacity 0.4s ease-out,
    scale 0.4s ease-out;
}

.game:hover,
.game:focus-visible {
  z-index: 20 !important;
}

.game:focus-visible {
  outline: none;
}

.game.away {
  visibility: hidden;
}

.dimmed .game {
  opacity: 0.3;
  scale: 0.96;
}

/* The pointer shifts near covers more than far ones. */
.drift {
  display: block;
  translate: calc(var(--look-x) * var(--depth) * var(--u) * -20)
    calc(var(--look-y) * var(--depth) * var(--u) * -14);
}

.sway {
  display: block;
  animation: sway 6s ease-in-out infinite alternate;
}

.print {
  display: block;
  overflow: hidden;
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 16);
  background: #fff;
  box-shadow: 0 calc(var(--u) * 12) calc(var(--u) * 28) #0f172a1f;
  rotate: var(--turn);
  transition:
    rotate 0.45s cubic-bezier(0.34, 1.5, 0.64, 1),
    scale 0.45s cubic-bezier(0.34, 1.5, 0.64, 1),
    box-shadow 0.3s ease-out;
  animation: deal 0.7s cubic-bezier(0.34, 1.3, 0.64, 1) both;
  animation-delay: calc(var(--i) * 80ms + 140ms);
}

.game:hover .print,
.game:focus-visible .print {
  box-shadow: 0 calc(var(--u) * 22) calc(var(--u) * 44) #0f172a2e;
  rotate: 0deg;
  scale: 1.06;
}

.game:focus-visible .print {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}

.print img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.caption {
  display: flex;
  flex-direction: column;
  padding: calc(var(--u) * 8) calc(var(--u) * 12) calc(var(--u) * 10);
}

.name {
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 13);
  font-weight: 700;
  line-height: calc(var(--u) * 16);
}

.big .name {
  font-size: calc(var(--u) * 18);
  line-height: calc(var(--u) * 22);
}

.maker {
  color: #5c6b85;
  font-size: calc(var(--u) * 10);
  font-weight: 500;
  line-height: calc(var(--u) * 14);
  letter-spacing: calc(var(--u) * 0.5);
  text-transform: uppercase;
  white-space: nowrap;
}

@keyframes sway {
  from {
    transform: translateY(calc(var(--u) * -5));
  }
  to {
    transform: translateY(calc(var(--u) * 5));
  }
}

/* Each cover is dealt onto the table, one after the other. */
@keyframes deal {
  from {
    opacity: 0;
    transform: translateY(calc(var(--u) * -60)) scale(1.3) rotate(-14deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sway,
  .print {
    animation: none;
  }
}
</style>
