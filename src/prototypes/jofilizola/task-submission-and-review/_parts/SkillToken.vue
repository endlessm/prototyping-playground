<script setup lang="ts">
import type { Subdomain } from './data'
import background from './skills/skill-background.svg'
import aesthetics from './skills/aesthetics_and_visual_design.svg'
import animation from './skills/animation_and_effects.svg'

// An approximation of the app's SkillToken (components/Profile/SkillToken.vue on dev at e09a4a7df), which this
// system's copy lacks (Skills and recognition, "Choosing labels"): the
// hexagon in the domain's 600 shade with the subdomain's own icon on it. The icons and hexagon are the app's files,
// unchanged; the hexagon is a mask here because the app inlines it with an SVG loader this preview doesn't have.
// Small sizes scale the icon to 80%, as the app does.
const ICONS: Record<Subdomain, string> = { aesthetics_and_visual_design: aesthetics, animation_and_effects: animation }
withDefaults(defineProps<{ subdomain: Subdomain; size?: 'xs' | 'sm' | 'md' }>(), { size: 'sm' })
const SIZE = { xs: 'size-6', sm: 'size-12', md: 'size-15' }
</script>

<template>
  <span class="relative inline-flex flex-none items-center justify-center" :class="SIZE[size]">
    <span
      class="absolute inset-0 bg-(--ui-color-primary-600)"
      :style="{ maskImage: `url(&quot;${background}&quot;)`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }"
    />
    <img :src="ICONS[subdomain]" alt="" class="relative size-[80%]" />
  </span>
</template>
