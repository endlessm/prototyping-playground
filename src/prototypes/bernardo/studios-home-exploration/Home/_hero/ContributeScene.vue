<script setup lang="ts">
import KitAction from '../_kit/KitAction.vue'
import elder from './art/elder.png'
import fence from './art/fence-pen.png'
import grass from './art/grass.png'
import musician from './art/musician.png'
import player from './art/player.png'
import rock from './art/rock.png'
import storyvore from './art/storyvore.png'
import thrower from './art/thrower.png'
import { requests, type RequestKind } from './content'

// Contribute: one game scene with three pieces missing, outlined and empty. The missing sound is a bounty, the
// missing house is this month's challenge, the missing character is someone's request for help. A numbered card
// under the scene names each kind and has its own way forward. Paid work is marked 18+, with what younger learners
// earn beside it. Everything in the scene is placed in the art's own pixels, so it keeps its scale: a phone shows a
// closer, smaller piece of the village instead of the whole village shrunk.
const kinds: Record<RequestKind, { accent: string; ink: string; soft: string; n: number }> = {
  bounty: { accent: '#f59e0b', ink: '#b45309', soft: '#fffbeb', n: 1 },
  challenge: { accent: '#14b8a6', ink: '#0f766e', soft: '#f0fdfa', n: 2 },
  help: { accent: '#8b5cf6', ink: '#6d28d9', soft: '#f5f3ff', n: 3 },
}
const look = (kind: RequestKind) => ({
  '--hc-accent': kinds[kind].accent,
  '--hc-ink': kinds[kind].ink,
  '--hc-soft': kinds[kind].soft,
})
const ground = `url("${grass}")`
</script>

<template>
  <div class="hc-place">
    <div class="hc-stage">
      <div
        class="hc-scene"
        role="img"
        aria-label="A village in Threadbare with three pieces missing, drawn as empty outlines: a musician's sound, a house on an empty plot, and a character nobody has drawn yet."
        :style="{ backgroundImage: ground }"
      >
        <p class="hc-hud"><UIcon name="i-lucide-puzzle" class="hc-hud-icon" />3 pieces missing</p>

        <img class="hc-at hc-rock-a" :src="rock" alt="" draggable="false" />
        <img class="hc-at hc-musician" :src="musician" alt="" draggable="false" />
        <span class="hc-at hc-slot hc-sound" :style="look('bounty')">
          <span class="hc-n">1</span>
          <UIcon name="i-lucide-music" class="hc-ghost" />
          <span class="hc-what">Sound</span>
        </span>
        <img class="hc-at hc-elder" :src="elder" alt="" draggable="false" />

        <div class="hc-at hc-plot">
          <img class="hc-fence" :src="fence" alt="" draggable="false" />
          <span class="hc-slot hc-house" :style="look('challenge')">
            <span class="hc-n">2</span>
            <UIcon name="i-lucide-house" class="hc-ghost" />
            <span class="hc-what">House</span>
          </span>
        </div>

        <img class="hc-at hc-player" :src="player" alt="" draggable="false" />
        <span class="hc-at hc-slot hc-character" :style="look('help')">
          <span class="hc-n">3</span>
          <img class="hc-shadow" :src="thrower" alt="" draggable="false" />
          <span class="hc-what">Character</span>
        </span>
        <img class="hc-at hc-storyvore" :src="storyvore" alt="" draggable="false" />
        <img class="hc-at hc-rock-b" :src="rock" alt="" draggable="false" />
      </div>

      <ol class="hc-cards">
        <li v-for="request in requests" :key="request.kind" class="hc-card" :style="look(request.kind)">
          <p class="hc-kind">
            <span class="hc-n hc-n-card" aria-hidden="true">{{ kinds[request.kind].n }}</span>
            <UIcon :name="request.icon" class="hc-kind-icon" aria-hidden="true" />{{ request.label }}
          </p>
          <p class="hc-title">{{ request.title }}</p>
          <p class="hc-detail">{{ request.detail }}</p>
          <p v-if="request.paid" class="hc-paid">
            <span class="hc-amount">{{ request.paid.amount }}</span>
            <span class="hc-age">{{ request.paid.ages }}</span>
          </p>
          <p class="hc-earn">
            <UIcon name="i-lucide-sparkles" class="hc-earn-icon" aria-hidden="true" />{{ request.earn }}
          </p>
          <KitAction
            class="hc-go"
            kind="link"
            size="md"
            :label="request.action.label"
            :href="request.action.href"
            :trailing-icon="request.action.href ? undefined : 'i-lucide-arrow-right'"
          />
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.hc-place {
  container: hero-contribute / inline-size;
  width: 100%;
  text-align: left;
}

/* One game screen, 640 by 244 of the art's pixels. --hc-px is one art pixel at the scene's width. */
.hc-scene {
  position: relative;
  overflow: hidden;
  container-type: inline-size;
  border: 1px solid #0f172914;
  border-radius: var(--kit-radius-lg, 20px);
  background-color: #8bbf5d;
  background-size: 48px 48px;
  image-rendering: pixelated;
  box-shadow:
    0 24px 48px -16px #0f172a33,
    0 4px 12px #0f172a0d;
  aspect-ratio: 640 / 244;
}

/* Where each piece stands: x from the left, y from the ground, w wide (h tall for outlines), all in art pixels. */
.hc-at {
  --hc-px: calc(100cqw / 640);
  position: absolute;
  left: calc(var(--x) * var(--hc-px));
  bottom: calc(var(--y) * var(--hc-px));
  width: calc(var(--w) * var(--hc-px));
  height: auto;
  image-rendering: pixelated;
}

img.hc-at,
.hc-plot {
  pointer-events: none;
}

.hc-rock-a {
  --x: 20;
  --y: 166;
  --w: 57;
}

.hc-musician {
  --x: 36;
  --y: 36;
  --w: 94;
  animation: hc-bob 1.6s steps(2) infinite;
  animation-play-state: var(--kit-play, running);
}

.hc-sound {
  --x: 142;
  --y: 158;
  --w: 62;
  --h: 46;
  border-bottom-left-radius: 2px;
}

.hc-elder {
  --x: 152;
  --y: 34;
  --w: 72.5;
}

.hc-plot {
  --x: 246;
  --y: 30;
  --w: 148;
}

.hc-player {
  --x: 404;
  --y: 140;
  --w: 49;
}

.hc-character {
  --x: 470;
  --y: 52;
  --w: 56;
  --h: 92;
}

.hc-storyvore {
  --x: 552;
  --y: 104;
  --w: 78;
}

.hc-rock-b {
  --x: 562;
  --y: 30;
  --w: 57;
}

.hc-hud {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 5px 10px;
  border-radius: 999px;
  background: #ffffffeb;
  color: #15803d;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 4px 12px #0f172a1f;
}

.hc-hud-icon {
  width: 14px;
  height: 14px;
}

.hc-fence {
  display: block;
  width: 100%;
  image-rendering: pixelated;
}

/* An empty piece: a dashed outline in its kind's colour, over a pale fill, with its number and its name. */
.hc-slot {
  z-index: 1;
  display: grid;
  height: calc(var(--h) * var(--hc-px));
  border: 3px dashed var(--hc-ink);
  border-radius: var(--kit-radius-md, 12px);
  background: #ffffffc7;
  place-items: center;
}

.hc-slot::after {
  position: absolute;
  inset: -9px;
  border: 2px solid var(--hc-accent);
  border-radius: calc(var(--kit-radius-md, 12px) + 6px);
  content: '';
  opacity: 0;
  animation: hc-call 2.8s ease-out infinite;
  animation-play-state: var(--kit-play, running);
}

/* The house sits inside its pen, clear of the rails and posts, with its number and name inside too. */
.hc-house {
  position: absolute;
  top: 24%;
  right: 22%;
  bottom: 22%;
  left: 22%;
  height: auto;
}

.hc-house .hc-n {
  top: 4px;
  left: 4px;
}

.hc-house .hc-what {
  bottom: 4px;
}

.hc-house::after {
  animation-delay: 0.9s;
}

.hc-character::after {
  animation-delay: 1.8s;
}

.hc-ghost {
  width: 40%;
  height: 40%;
  color: var(--hc-ink);
  opacity: 0.45;
}

.hc-shadow {
  width: 62%;
  filter: brightness(0);
  image-rendering: pixelated;
  opacity: 0.16;
}

.hc-n {
  position: absolute;
  top: -12px;
  left: -12px;
  display: grid;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--hc-ink);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  box-shadow: 0 0 0 3px #fff;
  place-items: center;
}

.hc-what {
  position: absolute;
  bottom: -11px;
  left: 50%;
  padding: 2px 8px;
  border-radius: 999px;
  background: #fff;
  color: var(--hc-ink);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  translate: -50% 0;
  box-shadow: 0 2px 6px #0f172a24;
}

.hc-cards {
  display: grid;
  gap: 12px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}

.hc-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--hc-ink) 18%, transparent);
  border-top: 4px solid var(--hc-accent);
  border-radius: var(--kit-radius-md, 12px);
  background: #fff;
  box-shadow:
    0 18px 40px #0f172a17,
    0 2px 6px #0f172a0d;
}

.hc-kind {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 4px;
  color: var(--hc-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 800;
  line-height: 26px;
}

.hc-n-card {
  position: static;
  flex: none;
  box-shadow: none;
  font-family: var(--font-sans);
}

.hc-kind-icon {
  flex: none;
  width: 20px;
  height: 20px;
}

.hc-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 15px;
  font-weight: 600;
  line-height: 21px;
}

.hc-detail {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 19px;
}

.hc-paid {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 8px 0 0;
}

.hc-amount {
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 26px;
}

.hc-age {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ui-text-highlighted);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.hc-earn {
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

.hc-earn-icon {
  flex: none;
  width: 14px;
  height: 14px;
  margin-top: 2px;
  color: var(--hc-ink);
}

.hc-go {
  align-self: flex-start;
  margin-top: 6px;
  min-height: 36px;
  color: var(--hc-ink);
  font-weight: 600;
}

/* A phone: a closer piece of the village, 330 by 250 art pixels around the plot, so nothing shrinks. The figures
   that don't fit whole stay out. */
@container hero-contribute (max-width: 599px) {
  .hc-scene {
    aspect-ratio: 330 / 250;
  }

  .hc-at {
    --hc-px: calc(100cqw / 330);
  }

  .hc-rock-a,
  .hc-rock-b,
  .hc-elder,
  .hc-storyvore {
    display: none;
  }

  .hc-musician {
    --x: 10;
    --y: 40;
    --w: 70;
  }

  .hc-sound {
    --x: 24;
    --y: 150;
  }

  .hc-plot {
    --x: 100;
    --y: 28;
  }

  .hc-character {
    --x: 262;
    --y: 70;
  }

  .hc-player {
    --x: 268;
    --y: 182;
  }

  .hc-go {
    min-height: 44px;
  }
}

@container hero-contribute (min-width: 600px) {
  .hc-cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* Plenty of room: the cards rise over the scene's lower edge, each under its piece. */
@container hero-contribute (min-width: 900px) {
  .hc-hud {
    top: 16px;
    left: 16px;
  }

  .hc-cards {
    position: relative;
    gap: 20px;
    margin-top: -40px;
    padding-inline: 28px;
  }

  .hc-card {
    padding: 18px 20px;
  }
}

@keyframes hc-bob {
  to {
    transform: translateY(-3%);
  }
}

@keyframes hc-call {
  0% {
    opacity: 0.8;
    transform: scale(0.92);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hc-musician,
  .hc-slot::after {
    animation: none;
  }
}
</style>
