<script setup lang="ts">
import type { Intent } from './offers'

withDefaults(defineProps<{ intent: Intent; align?: 'center' | 'start' }>(), {
  align: 'center',
})
defineEmits<{ primary: [] }>()
</script>

<template>
  <div class="copy" :class="align">
    <h1 class="headline">
      {{ intent.title[0] }}<br /><span class="accent">{{
        intent.title[1]
      }}</span>
    </h1>
    <p class="lede">{{ intent.line }}</p>
    <div class="actions">
      <UButton size="xl" :icon="intent.ctaIcon" @click="$emit('primary')">
        {{ intent.cta }}
      </UButton>
      <UButton size="xl" color="neutral" variant="link">
        {{ intent.alt }}
      </UButton>
    </div>
    <p class="meta">{{ intent.meta }}</p>
  </div>
</template>

<style scoped>
.copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.copy.start {
  align-items: flex-start;
  text-align: left;
}

.copy > * {
  animation: rise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.copy > :nth-child(2) {
  animation-delay: 60ms;
}

.copy > :nth-child(3) {
  animation-delay: 120ms;
}

.copy > :nth-child(4) {
  animation-delay: 180ms;
}

.headline {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 46);
  font-weight: 800;
  line-height: calc(var(--u) * 52);
  letter-spacing: calc(var(--u) * -0.6);
}

.accent {
  background: linear-gradient(90deg, #ff6900, #ec0a57);
  background-clip: text;
  color: transparent;
}

.lede {
  max-width: calc(var(--u) * 500);
  margin: calc(var(--u) * 14) 0 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 16);
  line-height: calc(var(--u) * 26);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--u) * 8);
  margin-top: calc(var(--u) * 20);
}

.meta {
  margin: calc(var(--u) * 12) 0 0;
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 13);
}

@keyframes rise {
  from {
    opacity: 0;
    filter: blur(6px);
    transform: translateY(calc(var(--u) * 10));
  }
}

@media (prefers-reduced-motion: reduce) {
  .copy > * {
    animation: none;
  }
}
</style>
