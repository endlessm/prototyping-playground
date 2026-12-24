<script setup lang="ts">
import { u } from './hero'

defineProps<{
  x: number
  y: number
  size: number
  label?: string
}>()
</script>

<template>
  <div
    class="reticle"
    :style="{ left: u(x), top: u(y), width: u(size), height: u(size) }"
  >
    <i class="corner top-left" />
    <i class="corner top-right" />
    <i class="corner bottom-left" />
    <i class="corner bottom-right" />
    <Transition name="label" mode="out-in">
      <p v-if="label" :key="label" class="label">{{ label }}</p>
    </Transition>
  </div>
</template>

<style scoped>
.reticle {
  position: absolute;
  color: var(--accent);
  pointer-events: none;
}

.corner {
  position: absolute;
  width: calc(var(--u) * 13);
  height: calc(var(--u) * 13);
  border: 0 solid color-mix(in srgb, currentColor 60%, transparent);
  transition: border-color 0.5s ease-out;
}

.top-left {
  top: 0;
  left: 0;
  border-top-width: 1.25px;
  border-left-width: 1.25px;
}

.top-right {
  top: 0;
  right: 0;
  border-top-width: 1.25px;
  border-right-width: 1.25px;
}

.bottom-left {
  bottom: 0;
  left: 0;
  border-bottom-width: 1.25px;
  border-left-width: 1.25px;
}

.bottom-right {
  right: 0;
  bottom: 0;
  border-right-width: 1.25px;
  border-bottom-width: 1.25px;
}

.label {
  position: absolute;
  top: calc(100% + var(--u) * 8);
  left: 50%;
  margin: 0;
  color: #5c6b85;
  font-size: calc(var(--u) * 10);
  font-weight: 500;
  line-height: calc(var(--u) * 12);
  letter-spacing: calc(var(--u) * 0.7);
  text-transform: uppercase;
  white-space: nowrap;
  translate: -50% 0;
}

.label-enter-active,
.label-leave-active {
  transition: opacity 0.18s ease-out;
}

.label-enter-from,
.label-leave-to {
  opacity: 0;
}
</style>
