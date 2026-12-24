<script setup lang="ts">
import KitAction from '../_kit/KitAction.vue'
import elder from './art/elder.png'
import grass from './art/grass.png'
import musician from './art/musician.png'
import player from './art/player.png'
import { requests, type RequestKind } from './content'

// Contribute as a board in the village: the three requests pinned to it as notes, a bounty, this month's challenge
// and someone's call for help. Paid work is marked 18+, with what younger learners earn beside it, and each note has
// its own way forward. Two villagers stand by to read it. It lays itself out by its own width.
const kinds: Record<RequestKind, { accent: string; ink: string; soft: string; tilt: string }> = {
  bounty: { accent: '#f59e0b', ink: '#b45309', soft: '#fffbeb', tilt: '-1.6deg' },
  challenge: { accent: '#14b8a6', ink: '#0f766e', soft: '#f0fdfa', tilt: '1.2deg' },
  help: { accent: '#8b5cf6', ink: '#6d28d9', soft: '#f5f3ff', tilt: '-0.8deg' },
}
const look = (kind: RequestKind) => ({
  '--hb-accent': kinds[kind].accent,
  '--hb-ink': kinds[kind].ink,
  '--hb-soft': kinds[kind].soft,
  '--hb-tilt': kinds[kind].tilt,
})
const ground = `url("${grass}")`
</script>

<template>
  <div class="hb-place">
    <div class="hb-stand">
      <div class="hb-board">
        <p class="hb-sign"><UIcon name="i-lucide-puzzle" class="hb-sign-icon" aria-hidden="true" />Open calls</p>
        <ul class="hb-notes" aria-label="Requests pinned to the board">
          <li v-for="request in requests" :key="request.kind" class="hb-note" :style="look(request.kind)">
            <span class="hb-pin" aria-hidden="true" />
            <p class="hb-kind"><UIcon :name="request.icon" class="hb-kind-icon" aria-hidden="true" />{{ request.label }}</p>
            <p class="hb-title">{{ request.title }}</p>
            <p class="hb-detail">{{ request.detail }}</p>
            <p v-if="request.paid" class="hb-paid">
              <span class="hb-amount">{{ request.paid.amount }}</span>
              <span class="hb-age">{{ request.paid.ages }}</span>
            </p>
            <p class="hb-earn">
              <UIcon name="i-lucide-sparkles" class="hb-earn-icon" aria-hidden="true" />{{ request.earn }}
            </p>
            <KitAction
              class="hb-go"
              kind="link"
              size="md"
              :label="request.action.label"
              :href="request.action.href"
              :trailing-icon="request.action.href ? undefined : 'i-lucide-arrow-right'"
            />
          </li>
        </ul>
      </div>
      <div class="hb-ground" :style="{ backgroundImage: ground }" aria-hidden="true">
        <i class="hb-post hb-post-a" />
        <i class="hb-post hb-post-b" />
        <img class="hb-sprite hb-elder" :src="elder" alt="" draggable="false" />
        <img class="hb-sprite hb-musician" :src="musician" alt="" draggable="false" />
        <img class="hb-sprite hb-player" :src="player" alt="" draggable="false" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.hb-place {
  container: hero-board / inline-size;
  width: 100%;
  text-align: left;
}

.hb-stand {
  position: relative;
}

/* The board: a warm panel in a wooden frame, ruled with faint orthogonal lines like the rest of the page. */
.hb-board {
  position: relative;
  z-index: 1;
  padding: 16px 14px 20px;
  border: 8px solid #b7834f;
  border-radius: var(--kit-radius-lg, 20px);
  background-color: #fbf3e6;
  background-image:
    linear-gradient(#e9d6bb66 1px, transparent 1px),
    linear-gradient(90deg, #e9d6bb66 1px, transparent 1px);
  background-size: 28px 28px;
  box-shadow:
    0 26px 60px #0f172a1f,
    inset 0 2px 0 #ffffffaa;
}

.hb-sign {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  padding: 6px 12px;
  border-radius: var(--kit-radius-sm, 6px);
  background: #7c4a1e;
  color: #fff;
  font-family: var(--font-heading);
  font-size: 15px;
  font-weight: 800;
  box-shadow: 0 3px 0 #5b3514;
}

.hb-sign-icon {
  width: 16px;
  height: 16px;
}

.hb-notes {
  display: grid;
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* A note pinned at the top, a little crooked. */
.hb-note {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 20px 16px 12px;
  border-radius: 3px 3px var(--kit-radius-sm, 6px) var(--kit-radius-sm, 6px);
  background: #fff;
  box-shadow:
    inset 0 4px 0 var(--hb-accent),
    0 10px 22px #5b351426,
    0 1px 2px #5b35141f;
  transform: rotate(var(--hb-tilt));
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.hb-note:hover,
.hb-note:focus-within {
  transform: rotate(0deg) translateY(-3px);
}

.hb-pin {
  position: absolute;
  top: -7px;
  left: 50%;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fff9 0 2px, var(--hb-accent) 3px);
  box-shadow: 0 3px 4px #5b351440;
  translate: -50% 0;
}

.hb-kind {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 2px;
  color: var(--hb-ink);
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 800;
  line-height: 24px;
}

.hb-kind-icon {
  flex: none;
  width: 18px;
  height: 18px;
}

.hb-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 15px;
  font-weight: 600;
  line-height: 21px;
}

.hb-detail {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 19px;
}

.hb-paid {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 6px 0 0;
}

.hb-amount {
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 26px;
}

.hb-age {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ui-text-highlighted);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.hb-earn {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: auto 0 0;
  padding-top: 10px;
  color: var(--ui-text-toned);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.hb-earn-icon {
  flex: none;
  width: 14px;
  height: 14px;
  margin-top: 2px;
  color: var(--hb-ink);
}

.hb-go {
  align-self: flex-start;
  min-height: 44px;
  color: var(--hb-ink);
  font-weight: 600;
}

/* The ground the board stands on: two posts on grass, and villagers reading it, clear of the board's lower edge. */
.hb-ground {
  position: relative;
  height: 104px;
  margin: -14px 12px 0;
  border-radius: 0 0 var(--kit-radius-lg, 20px) var(--kit-radius-lg, 20px);
  background-color: #8bbf5d;
  background-size: 40px 40px;
  image-rendering: pixelated;
}

.hb-post {
  position: absolute;
  top: 0;
  width: 14px;
  height: 44px;
  border-radius: 0 0 3px 3px;
  background: #8a5a2c;
  box-shadow: inset -4px 0 0 #6e4520;
}

.hb-post-a {
  left: 18%;
}

.hb-post-b {
  right: 18%;
}

.hb-sprite {
  position: absolute;
  bottom: 8px;
  height: auto;
  image-rendering: pixelated;
  animation: hb-bob 1.8s steps(2) infinite;
  animation-play-state: var(--kit-play, running);
}

.hb-elder {
  left: 4%;
  width: 52px;
}

.hb-musician {
  display: none;
  left: 34%;
  width: 70px;
  animation-delay: -0.5s;
}

.hb-player {
  right: 5%;
  width: 36px;
  animation-delay: -0.9s;
}

@container hero-board (min-width: 640px) {
  .hb-board {
    padding: 20px 24px 28px;
    border-width: 10px;
  }

  .hb-notes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
}

/* A wide board stands in a real patch of village, with a musician playing beside it. */
@container hero-board (min-width: 900px) {
  .hb-board {
    padding: 24px 40px 36px;
  }

  .hb-notes {
    gap: 36px;
  }

  .hb-note {
    padding: 24px 20px 14px;
  }

  .hb-ground {
    height: 168px;
  }

  .hb-post {
    height: 72px;
  }

  .hb-elder {
    left: 6%;
    width: 98px;
  }

  .hb-musician {
    display: block;
    left: 40%;
    width: 104px;
  }

  .hb-player {
    right: 7%;
    width: 66px;
  }
}

@keyframes hb-bob {
  to {
    transform: translateY(-3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hb-sprite {
    animation: none;
  }

  .hb-note {
    transition: none;
  }
}
</style>
