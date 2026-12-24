<script setup lang="ts">
import { computed } from 'vue'
import type { Sprite } from './village'

// One piece of Threadbare art placed in a pixel world. The world sets --cc-px (one art pixel, a whole number of
// screen pixels), so the art grows without blur. A sprite sheet shows one frame at a time by moving the strip.
const props = defineProps<{ sprite: Sprite }>()

const box = computed(() => {
  const s = props.sprite
  const fps = s.fps ?? 6
  return {
    left: `calc(50% + ${s.x - s.art.cx} * var(--cc-px))`,
    top: `calc(${s.y - s.art.foot} * var(--cc-px))`,
    width: `calc(${s.art.w} * var(--cc-px))`,
    height: `calc(${s.art.h} * var(--cc-px))`,
    zIndex: String(s.z ?? Math.round(s.y)),
    '--cc-frames': String(s.art.frames),
    '--cc-time': `${s.art.frames / fps}s`,
    '--cc-delay': `${-(s.phase ?? 0)}s`,
    transform: s.flip ? 'scaleX(-1)' : undefined,
  }
})
</script>

<template>
  <span class="cc-sprite" :class="sprite.class" :style="box" aria-hidden="true">
    <img
      :src="sprite.art.src"
      alt=""
      class="cc-strip"
      :class="{ 'cc-moving': sprite.art.frames > 1 }"
      :style="{ width: `calc(${sprite.art.w * sprite.art.frames} * var(--cc-px))` }"
      draggable="false"
    />
  </span>
</template>

<style scoped>
.cc-sprite {
  position: absolute;
  display: block;
  overflow: hidden;
  pointer-events: none;
}

.cc-strip {
  display: block;
  max-width: none;
  height: 100%;
  image-rendering: pixelated;
}

.cc-moving {
  animation: cc-frames var(--cc-time) steps(var(--cc-frames)) var(--cc-delay) infinite;
  animation-play-state: var(--kit-play, running);
}

@keyframes cc-frames {
  to {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cc-moving {
    animation: none;
  }
}
</style>
