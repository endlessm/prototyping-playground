<script setup lang="ts">
import { computed } from 'vue'
import type { Placed } from './horizon'

// One flat piece of the horizon, standing on its bottom edge. The horizon sets --ft3-px (one art pixel, a whole
// number of screen pixels), so the art grows without blur. A sheet shows one frame at a time by moving its strip.
const props = defineProps<{ piece: Placed }>()

const box = computed(() => {
  const { shape, x, fps = 6, phase = 0, flip } = props.piece
  return {
    left: `calc(50% + ${x - shape.cx} * var(--ft3-px))`,
    width: `calc(${shape.w} * var(--ft3-px))`,
    height: `calc(${shape.h} * var(--ft3-px))`,
    '--ft3-frames': String(shape.frames),
    '--ft3-time': `${shape.frames / fps}s`,
    '--ft3-delay': `${-phase}s`,
    transform: flip ? 'scaleX(-1)' : undefined,
  }
})
</script>

<template>
  <span class="ft3-piece" :style="box" aria-hidden="true">
    <img
      :src="piece.shape.src"
      alt=""
      class="ft3-strip"
      :class="{ 'ft3-moving': piece.shape.frames > 1 }"
      :style="{ width: `calc(${piece.shape.w * piece.shape.frames} * var(--ft3-px))` }"
      draggable="false"
    />
  </span>
</template>

<style scoped>
.ft3-piece {
  position: absolute;
  bottom: 0;
  display: block;
  overflow: hidden;
  pointer-events: none;
}

.ft3-strip {
  display: block;
  max-width: none;
  height: 100%;
  image-rendering: pixelated;
}

.ft3-moving {
  animation: ft3-frames var(--ft3-time) steps(var(--ft3-frames)) var(--ft3-delay) infinite;
  animation-play-state: var(--kit-play, running);
}

@keyframes ft3-frames {
  to {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ft3-moving {
    animation: none;
  }
}
</style>
