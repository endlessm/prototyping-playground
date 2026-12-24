<script setup lang="ts">
import type { Offer } from './offers'

defineProps<{ offer: Offer; back: string; compact?: boolean }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <div
    class="detail"
    :class="{ compact }"
    :style="{ '--accent': offer.accent }"
  >
    <p class="kind">
      <span class="pip" />{{ offer.kind }}
      <UBadge v-if="offer.proposed" color="neutral" variant="subtle" size="sm">
        Proposed
      </UBadge>
    </p>
    <h2 class="name">{{ offer.name }}</h2>
    <p class="line">{{ offer.line }}</p>
    <p class="get">
      <span>{{ offer.getLabel }}</span>
      {{ offer.get }}
    </p>
    <ul class="facts">
      <li v-for="fact in offer.facts" :key="fact">{{ fact }}</li>
    </ul>
    <div class="actions">
      <UButton
        :size="compact ? 'lg' : 'xl'"
        trailing-icon="i-lucide-arrow-right"
      >
        {{ offer.cta }}
      </UButton>
      <UButton
        :size="compact ? 'lg' : 'xl'"
        color="neutral"
        variant="ghost"
        icon="i-lucide-arrow-left"
        @click="$emit('close')"
      >
        {{ back }}
      </UButton>
    </div>
    <p v-if="offer.then" class="then">{{ offer.then }}</p>
  </div>
</template>

<style scoped>
.detail {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.detail > * {
  animation: rise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--n, 0) * 55ms + 160ms);
}

.detail > :nth-child(2) {
  --n: 1;
}

.detail > :nth-child(3) {
  --n: 2;
}

.detail > :nth-child(4) {
  --n: 3;
}

.detail > :nth-child(5) {
  --n: 4;
}

.detail > :nth-child(6) {
  --n: 5;
}

.detail > :nth-child(7) {
  --n: 6;
}

.kind {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 8);
  margin: 0;
  color: #4d5c75;
  font-size: calc(var(--u) * 11);
  font-weight: 500;
  letter-spacing: calc(var(--u) * 0.6);
  text-transform: uppercase;
}

.pip {
  width: calc(var(--u) * 7);
  height: calc(var(--u) * 7);
  border-radius: 50%;
  background: var(--accent);
}

.name {
  margin: calc(var(--u) * 8) 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 40);
  font-weight: 800;
  line-height: calc(var(--u) * 44);
  letter-spacing: calc(var(--u) * -0.5);
}

.line {
  max-width: calc(var(--u) * 460);
  margin: calc(var(--u) * 12) 0 0;
  color: var(--ui-text-toned);
  font-size: calc(var(--u) * 18);
  line-height: calc(var(--u) * 27);
}

.get {
  margin: calc(var(--u) * 14) 0 0;
  color: var(--ui-text-highlighted);
  font-size: calc(var(--u) * 15);
  font-weight: 500;
  line-height: calc(var(--u) * 22);
}

.get span {
  margin-right: calc(var(--u) * 8);
  color: var(--ui-text-dimmed);
  font-weight: 400;
}

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: calc(var(--u) * 6);
  margin: calc(var(--u) * 14) 0 0;
  padding: 0;
  list-style: none;
}

.facts li {
  padding: calc(var(--u) * 4) calc(var(--u) * 11);
  border: 1px solid #0f172917;
  border-radius: 999px;
  background: #ffffffd9;
  color: #4d5c75;
  font-size: calc(var(--u) * 12);
  font-weight: 500;
  line-height: calc(var(--u) * 16);
  white-space: nowrap;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--u) * 6);
  margin-top: calc(var(--u) * 20);
}

.then {
  margin: calc(var(--u) * 12) 0 0;
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 13);
}

.compact .name {
  font-size: calc(var(--u) * 30);
  line-height: calc(var(--u) * 34);
}

.compact .line {
  font-size: calc(var(--u) * 15);
  line-height: calc(var(--u) * 23);
}

.compact .get {
  font-size: calc(var(--u) * 14);
}

.compact .actions {
  margin-top: calc(var(--u) * 16);
}

@keyframes rise {
  from {
    opacity: 0;
    filter: blur(6px);
    transform: translateY(calc(var(--u) * 12));
  }
}

@media (prefers-reduced-motion: reduce) {
  .detail > * {
    animation: none;
  }
}
</style>
