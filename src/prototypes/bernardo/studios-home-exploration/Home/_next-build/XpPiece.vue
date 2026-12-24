<script setup lang="ts">
import { domains } from '../_kit/tokens'
import { xp } from './content'

// XP & Community as the app shows them: a workshop's reward in one skill, that skill's level filling toward the
// next 1,000 XP, and the contribution badges a portfolio collects. With `play`, the reward lands and the bar fills.
withDefaults(defineProps<{ play?: boolean }>(), { play: false })

const art = domains.art
// The bar measures this level only: XP earned since Level 1 began, out of the 1,000 the level asks for.
const inLevel = (value: number) => value - xp.level * 1000
const fill = (value: number) => inLevel(value) / 1000
const format = (value: number) => value.toLocaleString('en-US')
</script>

<template>
  <div class="nb-xp" :class="{ 'nb-xp-play': play }" :style="{ '--xp-color': art.color, '--xp-ink': art.ink, '--xp-soft': art.soft }">
    <div class="nb-xp-task">
      <p class="nb-xp-title">{{ xp.task }}</p>
      <div class="nb-xp-reward">
        <span class="nb-xp-token" aria-hidden="true"><UIcon name="i-lucide-palette" class="size-5" /></span>
        <span class="nb-xp-skill">
          <span class="nb-xp-domain">{{ art.label }}</span>
          <span class="nb-xp-name">{{ xp.skill }}</span>
        </span>
        <span class="nb-xp-award">+{{ xp.award }} XP</span>
      </div>
      <div class="nb-xp-level">
        <p class="nb-xp-row">
          <span>Level {{ xp.level }}</span>
          <span class="nb-xp-count">{{ format(inLevel(xp.after)) }} / 1,000 XP to level {{ xp.level + 1 }}</span>
        </p>
        <span
          class="nb-xp-bar"
          role="img"
          :aria-label="`${format(inLevel(xp.after))} of 1,000 XP toward level ${xp.level + 1}`"
        >
          <span class="nb-xp-fill" :style="{ '--start': fill(xp.before), transform: `scaleX(${fill(xp.after)})` }" />
        </span>
      </div>
    </div>

    <div class="nb-xp-community">
      <p class="nb-xp-label">Recognition earned</p>
      <ul class="nb-xp-badges">
        <li v-for="(badge, index) in xp.badges" :key="badge.label" class="nb-xp-badge" :style="{ '--i': index }">
          <UIcon :name="badge.icon" class="size-4" aria-hidden="true" />{{ badge.label }}
          <span class="nb-xp-times">×{{ badge.count }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.nb-xp {
  display: grid;
  gap: 12px;
  width: 100%;
  max-width: 380px;
}

.nb-xp-task,
.nb-xp-community {
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-md, 12px);
  background: #fff;
  box-shadow: 0 10px 24px -14px #0f172a40;
}

.nb-xp-task {
  display: grid;
  gap: 12px;
  padding: 14px;
}

.nb-xp-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.nb-xp-reward {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 8px 12px 8px 8px;
  border-radius: var(--kit-radius-md, 12px);
  background: var(--xp-soft);
}

.nb-xp-token {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: var(--kit-radius-sm, 6px);
  background: var(--xp-ink);
  color: #fff;
}

.nb-xp-skill {
  display: grid;
  min-width: 0;
}

.nb-xp-domain {
  color: var(--xp-ink);
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}

.nb-xp-name {
  overflow: hidden;
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nb-xp-award {
  color: var(--xp-ink);
  font-size: 16px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.nb-xp-level {
  display: grid;
  gap: 6px;
}

.nb-xp-row {
  display: flex;
  justify-content: space-between;
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.nb-xp-count {
  color: var(--ui-text-muted);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.nb-xp-bar {
  display: block;
  height: 10px;
  overflow: hidden;
  border-radius: 999px;
  background: #f1f5f9;
}

.nb-xp-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--xp-color), var(--xp-ink));
  transform-origin: left center;
}

.nb-xp-community {
  display: grid;
  gap: 8px;
  padding: 12px 14px;
}

.nb-xp-label {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.nb-xp-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nb-xp-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid #e9d5ff;
  border-radius: 999px;
  background: var(--xp-soft);
  color: var(--xp-ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.nb-xp-times {
  color: var(--ui-text-highlighted);
}

.nb-xp-play .nb-xp-award {
  animation: nb-xp-land 0.55s 0.4s cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
  animation-play-state: var(--kit-play, running);
}

.nb-xp-play .nb-xp-fill {
  animation: nb-xp-grow 0.9s 0.9s cubic-bezier(0.4, 0, 0.2, 1) both;
  animation-play-state: var(--kit-play, running);
}

.nb-xp-play .nb-xp-badge {
  animation: nb-xp-pop 0.45s calc(1.7s + var(--i) * 0.2s) cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
  animation-play-state: var(--kit-play, running);
}

@keyframes nb-xp-land {
  from {
    opacity: 0;
    transform: translateY(-14px) scale(1.3);
  }
}

/* Fills from the learner's XP before the reward; the end state is the inline transform. */
@keyframes nb-xp-grow {
  from {
    transform: scaleX(var(--start));
  }
}

@keyframes nb-xp-pop {
  from {
    opacity: 0;
    transform: scale(0.7);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb-xp-play .nb-xp-award,
  .nb-xp-play .nb-xp-fill,
  .nb-xp-play .nb-xp-badge {
    animation: none;
  }
}
</style>
