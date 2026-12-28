<!-- @studio-id f8rkws4kcm1yn4dn -->
<!--
  Hero: v02 with the skill cards in Learn. The 13 skills, each with its picked clay piece, slide past on two tilted
  lanes from edge to edge, in place of the lesson.
-->
<script setup lang="ts">
import { useDials } from '../../../../../systems/endless-studios/runtime/dials'
import { provideCardVariant } from '../../_home/cards'
import HomeHero from '../../_home/hero/HomeHero.vue'
import { heroLooks } from '../../_home/picked'

provideCardVariant('shaded')
const look = heroLooks.f8rkws4kcm1yn4dn

// In percent. No panel inside a canvas, where the view is a still picture.
const dials = window.frameElement?.closest('[data-canvas-embed-id]')
  ? undefined
  : useDials('Hero v03 background', { opacity: [look.opacity, 0, 100, 1] })
</script>

<script lang="ts">
export const system = { user: 'learner', shell: false }
</script>

<template>
  <main class="home min-h-screen bg-slate-50" :style="{ '--mosaic-grey': look.grey, '--mosaic-opacity': (dials?.opacity ?? look.opacity) / 100 }">
    <HomeHero :backdrop="look.backdrop" :learn="look.learn" :featured="look.featured" :bright="look.bright" />
  </main>
</template>

<style scoped>
/* Soft Curves v06's values. */
.home {
  --title-tracking: -0.015em;
  --ui-secondary: var(--color-slate-900);
}
</style>
