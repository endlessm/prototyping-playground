<script setup lang="ts">
import { computed } from 'vue'
import { domains } from '../_kit/tokens'
import { xp } from './r3-content'

// One skill gaining XP: its picture, its level bar and the gain in green. With each `lap` the gain lands again and
// the bar fills from where it was.
defineProps<{ lap?: number }>()

const art = domains.art
const gain = xp.gain
const share = (value: number) => value / gain.span
// The bar is drawn at its end and grows to it from the XP before the gain.
const start = computed(() => share(gain.before) / share(gain.after))
</script>

<template>
  <div class="xpg" :style="{ '--c': art.color, '--soft': art.soft }">
    <span class="xpg-art"><img :src="gain.art" alt="" width="32" height="32" /></span>
    <div class="xpg-body">
      <p class="xpg-top">
        <span class="xpg-skill">{{ gain.skill }}</span>
        <span :key="lap" class="xpg-gain">+{{ gain.award }}XP</span>
      </p>
      <span
        class="xpg-bar"
        role="img"
        :aria-label="`${gain.after} of ${gain.span.toLocaleString('en-US')} XP toward level ${gain.level + 1}`"
      >
        <span :key="lap" class="xpg-fill" :style="{ width: `${share(gain.after) * 100}%`, '--start': start }" />
      </span>
      <p class="xpg-row">
        <span>Level {{ gain.level }}</span>
        <span>{{ gain.after }} XP</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.xpg {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
}

.xpg-art {
  display: grid;
  width: 44px;
  height: 44px;
  flex: none;
  place-items: center;
  border: 2px solid var(--c);
  border-radius: var(--kit-radius-md, 12px);
  background: var(--soft);
}

.xpg-art img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.xpg-body {
  display: grid;
  min-width: 0;
  flex: 1;
  gap: 5px;
}

.xpg-top {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0;
}

.xpg-skill {
  overflow: hidden;
  flex: 1;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 700;
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* An XP gain reads in green, whatever the skill's own colour. */
.xpg-gain {
  flex: none;
  padding: 0 8px;
  border-radius: 999px;
  background: #4bab5826;
  color: #4bab58;
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
  white-space: nowrap;
  animation:
    xpg-land 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2) 1s both,
    xpg-leave 0.8s ease 9.5s forwards;
  animation-play-state: var(--kit-play, running);
}

.xpg-bar {
  display: block;
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: #f1f5f9;
}

.xpg-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--c);
  transform-origin: left center;
  animation:
    xpg-grow 0.9s cubic-bezier(0.4, 0, 0.2, 1) 1.2s both,
    xpg-back 0.8s ease 9.5s forwards;
  animation-play-state: var(--kit-play, running);
}

.xpg-row {
  display: flex;
  justify-content: space-between;
  margin: 0;
  color: #64748b;
  font-size: 12px;
  line-height: 16px;
}

@keyframes xpg-land {
  from {
    opacity: 0;
    transform: translateY(-6px) scale(1.2);
  }
}

@keyframes xpg-leave {
  to {
    opacity: 0;
  }
}

@keyframes xpg-grow {
  from {
    transform: scaleX(var(--start));
  }
}

@keyframes xpg-back {
  to {
    transform: scaleX(var(--start));
  }
}

@media (prefers-reduced-motion: reduce) {
  .xpg-gain,
  .xpg-fill {
    animation: none;
  }
}
</style>
