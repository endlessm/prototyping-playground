<!-- @studio-id 2q2700tac2xw61ry -->
<script setup lang="ts">
import artwork from '../_assets/aesthetics-visual-design-origami-crayon-clean.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A pivoted fan of five folded-paper swatches: five swatches in forest green, royal blue, amber orange, vermilion red and crimson magenta, the pivot in off-white, on crisp, smooth paper with sharp creases"
    />
  </main>
</template>

<style scoped>
.stage {
  display: grid;
  place-items: center;
  min-height: 100vh;
  min-height: 100dvh;
  padding: clamp(16px, 4vmin, 48px);
  box-sizing: border-box;
  background: #fff;
}

.art {
  display: block;
  width: min(100%, 85vmin, 760px);
  height: auto;
}
</style>
