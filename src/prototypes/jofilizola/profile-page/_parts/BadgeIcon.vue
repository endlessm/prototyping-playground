<script setup lang="ts">
import { computed } from 'vue'
import { badgeArt, badgeFamilies, type HeldBadge } from './data'

// A badge's artwork from the Figma Badges component (Components page, 5082:19249), shown whole: the art is round with
// transparent corners, so it never sits in a square crop. Locked badges are greyed.
const props = withDefaults(defineProps<{ badge: HeldBadge; size?: number }>(), { size: 72 })
const src = computed(() => badgeArt[props.badge.art ?? badgeFamilies[props.badge.family].art])
</script>

<template>
  <img :src="src" alt="" class="flex-none object-contain" :class="{ 'opacity-40 grayscale': badge.locked }" :style="{ width: `${size}px`, height: `${size}px` }" />
</template>
