<script setup lang="ts">
import { u, type HeroArt } from './hero'

withDefaults(
  defineProps<{
    art: HeroArt
    x: number
    y: number
    size: number
    depth?: 'front' | 'middle' | 'back'
    rotate?: number
    delay?: number
  }>(),
  { depth: 'front', rotate: 0, delay: 0 },
)
</script>

<template>
  <div
    class="piece"
    :style="{
      left: u(x - size / 2),
      top: u(y - size / 2),
      width: u(size),
      height: u(size),
      rotate: `${rotate}deg`,
    }"
  >
    <img
      :class="depth"
      :src="art.src"
      alt=""
      draggable="false"
      :style="{ animationDelay: `${delay}s` }"
    />
  </div>
</template>

<style scoped>
.piece {
  position: absolute;
  pointer-events: none;
}

img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: drift 7s ease-in-out infinite alternate;
}

.front {
  filter: drop-shadow(0 calc(var(--u) * 16) calc(var(--u) * 14) #0d142926);
}

.middle {
  opacity: 0.92;
  filter: drop-shadow(0 calc(var(--u) * 10) calc(var(--u) * 10) #0d14291a);
}

.back {
  opacity: 0.5;
  filter: blur(calc(var(--u) * 2.25));
}

@keyframes drift {
  from {
    transform: translateY(calc(var(--u) * -5));
  }
  to {
    transform: translateY(calc(var(--u) * 5));
  }
}

@media (prefers-reduced-motion: reduce) {
  img {
    animation: none;
  }
}
</style>
