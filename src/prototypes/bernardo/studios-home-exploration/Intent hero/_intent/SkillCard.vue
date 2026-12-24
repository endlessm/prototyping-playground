<script setup lang="ts">
import type { Offer } from './offers'

// Learn's card from B Wave v11, at the sizes that version settled on, for galleries that lay the cards out their own
// way. It fills the box it is given: 300 × 390 units upright, 296 × 146 on its side.
defineProps<{
  skill: Offer
  // The illustration beside the words instead of above them, for a low lane.
  wide?: boolean
}>()
</script>

<template>
  <button
    type="button"
    class="skill-card"
    :class="{ wide }"
    :style="{ '--accent': skill.accent }"
    :data-offer="skill.id"
    :aria-label="skill.name"
  >
    <span class="art">
      <img :src="skill.art" alt="" draggable="false" />
    </span>
    <span class="words">
      <span class="domain"><i class="pip" />{{ skill.kind.split(' · ')[0] }}</span>
      <span class="name">{{ skill.name }}</span>
    </span>
  </button>
</template>

<style scoped>
.skill-card {
  --font-sans: 'Figtree Variable', 'Figtree', ui-sans-serif, system-ui, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  height: 100%;
  padding: calc(var(--u) * 12) calc(var(--u) * 12) calc(var(--u) * 20);
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 11);
  background: #fff;
  box-shadow: 0 calc(var(--u) * 6) calc(var(--u) * 18) #0f172a0d;
  font-family: var(--font-sans);
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.35s cubic-bezier(0.34, 1.5, 0.64, 1),
    border-color 0.2s ease-out,
    box-shadow 0.2s ease-out;
}

/* A gallery that moves the card its own way on hover sets --skill-lift and --skill-scale to turn this lift off. */
.skill-card:hover,
.skill-card:focus-visible {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  box-shadow: 0 calc(var(--u) * 14) calc(var(--u) * 32) #0f172a1f;
  transform: translateY(calc(var(--skill-lift, var(--u) * 4) * -1))
    scale(var(--skill-scale, 1.02));
}

.skill-card:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}

.art {
  display: grid;
  flex: none;
  place-items: center;
  width: 100%;
  aspect-ratio: 1;
  border-radius: calc(var(--u) * 7);
  background: #fff;
}

.art img {
  width: 76%;
  height: 76%;
  object-fit: contain;
  transition: transform 0.4s cubic-bezier(0.34, 1.6, 0.64, 1);
}

.skill-card:hover img,
.skill-card:focus-visible img {
  transform: scale(1.1) rotate(-6deg);
}

.words {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0 calc(var(--u) * 6);
}

.domain {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 6);
  margin-top: calc(var(--u) * 16);
  color: #5c6b85;
  font-size: calc(var(--u) * 11);
  font-weight: 500;
  line-height: calc(var(--u) * 14);
  letter-spacing: calc(var(--u) * 0.6);
  text-transform: uppercase;
}

.pip {
  flex: none;
  width: calc(var(--u) * 6);
  height: calc(var(--u) * 6);
  border-radius: 50%;
  background: var(--accent);
}

.name {
  margin-top: calc(var(--u) * 6);
  color: var(--ui-text-highlighted);
  font-size: calc(var(--u) * 18);
  font-weight: 700;
  line-height: 1.28;
  text-wrap: balance;
}

.skill-card.wide {
  flex-direction: row;
  align-items: center;
  gap: calc(var(--u) * 8);
  padding: calc(var(--u) * 10);
}

.skill-card.wide .art {
  width: auto;
  height: 100%;
}

.skill-card.wide .art img {
  width: 88%;
  height: 88%;
}

.skill-card.wide .domain {
  margin-top: 0;
  font-size: calc(var(--u) * 10.5);
}

.skill-card.wide .name {
  font-size: calc(var(--u) * 16);
  line-height: 1.22;
}

@media (prefers-reduced-motion: reduce) {
  .skill-card,
  .art img {
    transition: none;
  }
}
</style>
