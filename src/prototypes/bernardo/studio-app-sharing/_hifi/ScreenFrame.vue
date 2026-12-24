<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Draws its slot at a laptop's viewport (1280×800) and scales it down to fit the space it's given,
// whole, so a screen that takes the entire viewport can sit beside another one or over it. The
// `overlay` slot covers the frame unscaled, for controls that keep their real size.
const width = 1280
const height = 800
const box = ref<HTMLElement>()
const scale = ref(0.5)
let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(([entry]) => {
    const rect = entry!.contentRect
    scale.value = Math.min(rect.width / width, rect.height / height)
  })
  observer.observe(box.value!)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="box" class="grid min-h-0 min-w-0 place-items-center">
    <div
      class="relative overflow-hidden rounded-lg bg-default shadow-sm ring ring-default"
      :style="{ width: `${width * scale}px`, height: `${height * scale}px` }"
    >
      <div class="absolute start-0 top-0 origin-top-left" :style="{ width: `${width}px`, height: `${height}px`, transform: `scale(${scale})` }">
        <slot />
      </div>
      <slot name="overlay" />
    </div>
  </div>
</template>
