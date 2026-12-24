<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Draws its slot at a fixed size and scales it to the width it's given, for thumbnails.
const props = defineProps<{ width: number; height: number }>()
const box = ref<HTMLElement>()
const scale = ref(0.3)
let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(([entry]) => (scale.value = entry!.contentRect.width / props.width))
  observer.observe(box.value!)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="box" class="relative w-full overflow-hidden" :style="{ height: `${height * scale}px` }">
    <div
      class="pointer-events-none absolute start-0 top-0 origin-top-left"
      inert
      :style="{ width: `${width}px`, height: `${height}px`, transform: `scale(${scale})` }"
    >
      <slot />
    </div>
  </div>
</template>
