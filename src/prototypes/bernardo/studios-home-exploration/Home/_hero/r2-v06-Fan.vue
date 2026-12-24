<script setup lang="ts">
import { computed, ref } from 'vue'
import { games, urls } from './content'

// v06's Play: five real covers held like a hand of cards. Pointing at the hand opens it; pointing at a cover lifts
// it and names it underneath. Our two games link to where they run; the StoryQuests are examples.
const hand = ['lino', 'endstar', 'threadbare', 'renya', 'abrigo'].map((id) => games.find((g) => g.id === id)!)
const hrefs: Record<string, string> = { threadbare: urls.threadbare, endstar: urls.endstar }
const middle = Math.floor(hand.length / 2)
const shown = ref(hand[middle]!.id)
const game = computed(() => hand.find((g) => g.id === shown.value)!)
</script>

<template>
  <div class="r6f">
    <ul class="r6f-hand" @pointerleave="shown = hand[middle]!.id">
      <li
        v-for="(g, i) in hand"
        :key="g.id"
        class="r6f-card"
        :class="{ 'r6f-up': shown === g.id }"
        :style="{ '--r6f-i': i - middle }"
        @pointerenter="shown = g.id"
      >
        <component
          :is="hrefs[g.id] ? 'a' : 'div'"
          :href="hrefs[g.id]"
          :target="hrefs[g.id] ? '_blank' : undefined"
          :rel="hrefs[g.id] ? 'noopener' : undefined"
          :aria-label="hrefs[g.id] ? `Play ${g.name}` : undefined"
          class="r6f-face"
          @focus="shown = g.id"
        >
          <img
            :src="g.art"
            :alt="`${g.name} cover`"
            :style="{ objectPosition: g.artPositionTall ?? g.artPosition ?? 'center' }"
          />
        </component>
      </li>
    </ul>
    <p class="r6f-caption" aria-live="polite">
      <span class="r6f-name">{{ game.name }}</span>
      <span class="r6f-meta">{{ game.ours ? game.runs : `${game.credit} · ${game.runs}` }}</span>
    </p>
  </div>
</template>

<style scoped>
.r6f {
  --r6f-w: 120px;
  --r6f-h: 168px;
  --r6f-turn: 6deg;
  --r6f-spread: 0.36;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 20px;
  height: 100%;
  padding: 24px 0;
}

/* The hand is drawn to fit inside the stage at every width: its outer covers turn less on a phone. */
.r6f-hand {
  position: relative;
  width: calc(var(--r6f-w) * 2.6);
  height: calc(var(--r6f-h) * 1.18);
  margin: 0;
  padding: 0;
  list-style: none;
}

.r6f-card {
  position: absolute;
  bottom: 0;
  left: calc(50% - var(--r6f-w) / 2);
  width: var(--r6f-w);
  height: var(--r6f-h);
  transform: translateX(calc(var(--r6f-i) * var(--r6f-w) * var(--r6f-spread)))
    rotate(calc(var(--r6f-i) * var(--r6f-turn)));
  transform-origin: 50% 120%;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

/* The middle card lies on top; the others under it from the edges in. */
.r6f-card:nth-child(1),
.r6f-card:nth-child(5) {
  z-index: 1;
}

.r6f-card:nth-child(2),
.r6f-card:nth-child(4) {
  z-index: 2;
}

.r6f-card:nth-child(3) {
  z-index: 3;
}

@media (hover: hover) {
  .r6f-hand:hover .r6f-card {
    transform: translateX(calc(var(--r6f-i) * var(--r6f-w) * 0.62))
      rotate(calc(var(--r6f-i) * var(--r6f-turn) * 1.3));
  }

  .r6f-hand:hover .r6f-up {
    z-index: 4;
    transform: translateX(calc(var(--r6f-i) * var(--r6f-w) * 0.62))
      rotate(calc(var(--r6f-i) * var(--r6f-turn) * 1.3)) translateY(-28px);
  }
}

.r6f-card:focus-within {
  z-index: 4;
}

.r6f-face {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 4px solid #fff;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 18px 30px -18px #9c114566;
}

.r6f-face:focus-visible {
  outline: 3px solid #17181c;
  outline-offset: 3px;
}

.r6f-face img {
  width: 100%;
  height: 100%;
  border-radius: 6px;
  object-fit: cover;
}

.r6f-caption {
  display: grid;
  justify-items: center;
  gap: 2px;
  min-height: 48px;
  margin: 0;
  text-align: center;
}

.r6f-name {
  color: #17181c;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.r6f-meta {
  color: #9c1145;
  font-size: 14px;
}

@container kit-section (min-width: 1024px) {
  .r6f {
    --r6f-w: 188px;
    --r6f-h: 260px;
    --r6f-turn: 9deg;
    --r6f-spread: 0.42;
    gap: 32px;
    padding: 48px 0 40px;
  }

  .r6f-caption {
    width: calc(var(--r6f-w) * 2.6);
  }
}

@media (prefers-reduced-motion: reduce) {
  .r6f-card {
    transition: none;
  }
}
</style>
