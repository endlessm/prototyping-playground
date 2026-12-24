<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ width?: number; height?: number }>(), {
  width: 1216,
  height: 680,
})

const columns = computed(() =>
  Array.from(
    { length: Math.floor((props.width - 96) / 56) + 1 },
    (_, i) => 48 + i * 56,
  ),
)
const rows = computed(() =>
  Array.from(
    { length: Math.floor((props.height - 120) / 56) + 1 },
    (_, i) => 56 + i * 56,
  ),
)
const marks = computed(() =>
  Array.from(
    { length: Math.floor((props.width - 208) / 112) + 1 },
    (_, i) => 104 + i * 112,
  ).flatMap((x) =>
    rows.value.filter((_, i) => i % 2 === 0).map((y) => ({ x, y })),
  ),
)
</script>

<template>
  <svg
    class="lines"
    :viewBox="`0 0 ${width} ${height}`"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="#94A3B8" stroke-opacity=".14">
      <path v-for="x in columns" :key="`c${x}`" :d="`M${x} 24V${height - 60}`" />
      <path v-for="y in rows" :key="`r${y}`" :d="`M24 ${y}H${width - 24}`" />
    </g>
    <g stroke="#94A3B8" stroke-opacity=".34">
      <path
        v-for="mark in marks"
        :key="`${mark.x}-${mark.y}`"
        :d="`M${mark.x - 3} ${mark.y}H${mark.x + 3}M${mark.x} ${mark.y - 3}V${mark.y + 3}`"
      />
    </g>
  </svg>
</template>

<style scoped>
.lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
