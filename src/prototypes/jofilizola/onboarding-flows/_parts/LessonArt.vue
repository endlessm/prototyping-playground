<script setup lang="ts">
// A lesson's picture: a sprite sits big on a warm tile (the frames carry empty space, so it's drawn at 150%), a
// screenshot fills it. Used by the lesson card, the course list
// and the lesson player, so every lesson looks the same wherever it shows.
defineProps<{ art: string; pixel?: boolean; big?: boolean }>()
</script>

<template>
  <div class="relative size-full overflow-hidden" :class="pixel ? 'bg-amber-50' : 'bg-elevated'">
    <img :src="art" alt="" :class="[pixel ? 'absolute top-1/2 left-1/2 h-[150%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain [image-rendering:pixelated]' : 'size-full object-cover', big ? '' : 'transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none']" />
    <slot />
  </div>
</template>
