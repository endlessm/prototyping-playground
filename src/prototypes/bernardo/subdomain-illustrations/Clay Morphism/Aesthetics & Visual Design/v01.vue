<!-- @studio-id 826g3p9jwcn6vem6 -->
<!-- Aesthetics & Visual Design uses the original clay reference. -->
<script setup lang="ts">
import swatchFan from '../_assets/aesthetics-visual-design-golden.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="swatchFan"
      width="1024"
      height="1024"
      alt="Five clay color swatches in violet, blue, coral, yellow and sage, joined by a cream pivot"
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
