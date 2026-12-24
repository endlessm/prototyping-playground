<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// A grid of equal cells divided by thin lines. It counts its own columns (set by the section's width in CSS) and
// fills the last row with empty cells carrying v05's small plus, so the lines always close.
const props = defineProps<{ count: number }>()

const grid = ref<HTMLElement>()
const spare = ref(0)
let observer: ResizeObserver | undefined

function measure() {
  if (!grid.value) return
  const columns = getComputedStyle(grid.value).gridTemplateColumns.split(' ').length
  spare.value = (columns - (props.count % columns)) % columns
}

onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (grid.value) observer.observe(grid.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <ul ref="grid" class="pc-grid">
    <slot />
    <li v-for="index in spare" :key="`spare-${index}`" class="pc-spare" aria-hidden="true" />
  </ul>
</template>

<style scoped>
.pc-grid {
  display: grid;
  grid-template-columns: repeat(var(--pc-columns, 2), minmax(0, 1fr));
  /* Rows share any height the group gives them, so no gap opens under the last row. */
  grid-auto-rows: 1fr;
  gap: 1px;
  margin: 0;
  padding: 0;
  background: var(--kit-line-strong, #94a3b866);
  list-style: none;
}

.pc-spare {
  position: relative;
  background: #fff;
}

.pc-spare::before,
.pc-spare::after {
  position: absolute;
  top: 50%;
  left: 50%;
  background: #94a3b8;
  content: '';
  opacity: 0.5;
  transform: translate(-50%, -50%);
}

.pc-spare::before {
  width: 9px;
  height: 1px;
}

.pc-spare::after {
  width: 1px;
  height: 9px;
}
</style>
