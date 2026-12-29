<!-- @studio-id 696516v19hs662g2 -->
<!--
  The home's hero alone, to iterate on. Soft Curves v06's hero with a quieter background: the small shapes stay at the
  two sides, shrink away before the menu and the words, and breathe in one slow wave with few colours.
-->
<script setup lang="ts">
import { provideCardVariant } from '../../_home/cards'
import HomeHero from '../../_home/hero/HomeHero.vue'
import { heroLooks } from '../../_home/picked'

provideCardVariant('shaded')
const look = heroLooks['696516v19hs662g2']
</script>

<script lang="ts">
export const system = { user: 'learner', shell: false }
</script>

<template>
  <main class="home min-h-screen bg-slate-50" :style="{ '--mosaic-grey': look.grey }">
    <HomeHero :backdrop="look.backdrop" :learn="look.learn" :featured="look.featured" :bright="look.bright" />
  </main>
</template>

<style scoped>
/* The same values as Soft Curves v06, so the hero goes back into the page unchanged. */
.home {
  --title-tracking: -0.015em;
  --ui-secondary: var(--color-slate-900);
}
</style>
