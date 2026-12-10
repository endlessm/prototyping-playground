<script setup lang="ts">
import { computed } from 'vue'

// The avatar from the Profile Evolution frame (Figma 8136:64024): a progress ring in the stage's colour and a shield
// with the profile level under it. The stage colours are content (the level), from the palette's CSS variables.
const props = withDefaults(defineProps<{ src: string; level: number; progress: number; ring: string; fill: string; size?: number; hideLevel?: boolean }>(), {
  size: 176,
  hideLevel: false,
})

const R = 46
const C = 2 * Math.PI * R
const dash = computed(() => `${C * Math.min(1, Math.max(0, props.progress))} ${C}`)
</script>

<template>
  <div class="relative flex-none" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg viewBox="0 0 100 100" class="absolute inset-0 size-full -rotate-90" aria-hidden="true">
      <circle cx="50" cy="50" :r="R" fill="none" stroke-width="2.5" :style="{ stroke: 'var(--ui-border)' }" />
      <circle cx="50" cy="50" :r="R" fill="none" stroke-width="2.5" stroke-linecap="round" :stroke-dasharray="dash" :style="{ stroke: ring }" />
    </svg>
    <img :src="src" alt="" class="absolute rounded-full object-cover" :style="{ inset: `${size * 0.075}px`, width: `${size * 0.85}px`, height: `${size * 0.85}px` }" />
    <div
      v-if="!hideLevel"
      class="absolute left-1/2 flex -translate-x-1/2 items-center justify-center text-sm font-bold text-inverted ring-4 ring-(--ui-bg)"
      :class="fill"
      :style="{ bottom: `-${size * 0.06}px`, width: '36px', height: '34px', clipPath: 'polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)', borderRadius: '6px 6px 0 0' }"
      role="img"
      :aria-label="`Level ${level}`"
    >
      {{ level }}
    </div>
  </div>
</template>
