<script setup lang="ts">
import { pad } from './hero'

defineProps<{ count: number; label: string }>()
const step = defineModel<number>({ required: true })
</script>

<template>
  <div class="stepper">
    <p class="count">{{ label }} {{ pad(step + 1) }} / {{ pad(count) }}</p>
    <div class="steps">
      <button
        v-for="n in count"
        :key="n"
        type="button"
        class="step"
        :aria-label="`${label} ${n}`"
        :aria-current="n - 1 === step ? 'step' : undefined"
        @click="step = n - 1"
      />
    </div>
  </div>
</template>

<style scoped>
.stepper {
  position: absolute;
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 10);
}

.count {
  margin: 0;
  color: #8594ab;
  font-size: calc(var(--u) * 11);
  font-weight: 500;
  line-height: calc(var(--u) * 14);
  letter-spacing: calc(var(--u) * 0.5);
  text-transform: uppercase;
  white-space: nowrap;
}

.steps {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 5);
}

.step {
  position: relative;
  width: calc(var(--u) * 6);
  height: calc(var(--u) * 4);
  padding: 0;
  border: 0;
  border-radius: 99px;
  background: #ccd6e5;
  cursor: pointer;
  transition:
    width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.2s ease-out;
}

/* The bar is 4px tall, so the hit area reaches past it. */
.step::before {
  position: absolute;
  inset: calc(var(--u) * -12) calc(var(--u) * -2.5);
  content: '';
}

.step[aria-current] {
  width: calc(var(--u) * 24);
  background: var(--ui-primary);
}

.step:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}
</style>
