<script setup lang="ts">
import { computed } from 'vue'
import { frog, frogRows, greenFrog, type FrogPalette } from './r2-frog'

// The frog, as a group inside a parent SVG whose units are the drawing's pixels. `draw` paints it in row by row,
// top to bottom, the way it was drawn in Pixel Stitch; the parent replays it by changing the key.
const props = withDefaults(
  defineProps<{ palette?: FrogPalette; x?: number; y?: number; draw?: boolean; drawing?: string[] }>(),
  {
    palette: () => greenFrog,
    x: 0,
    y: 0,
    draw: false,
    drawing: () => frog,
  },
)

const rows = computed(() => frogRows(props.palette, props.drawing))
</script>

<template>
  <g class="r2f" :class="{ 'r2f-draw': draw }" :transform="`translate(${x} ${y})`">
    <g v-for="row in rows" :key="row.y" class="r2f-row" :style="draw ? { animationDelay: `${row.y * 38}ms` } : undefined">
      <path v-for="part in row.parts" :key="part.fill" :d="part.d" :fill="part.fill" />
    </g>
  </g>
</template>

<style scoped>
/* Backwards only: once a row is painted it keeps no animated value, so the rows are drawn as one picture again
   (a held opacity would give each row its own layer and hairline seams between them). */
.r2f-draw .r2f-row {
  animation: r2f-paint 0.16s steps(2, end) backwards;
  animation-play-state: var(--r2f-play, running);
}

@keyframes r2f-paint {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .r2f-draw .r2f-row {
    animation: none;
  }
}
</style>
