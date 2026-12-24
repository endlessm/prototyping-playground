<!-- @studio-id bh5c0787xz6vck98 -->
<script setup lang="ts">
import artwork from '../_assets/animation-effects-origami-crayon-tactile.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A folded-paper magic wand with a star tip trailing paper sparkles: wand in purple with an off-white collar, the star tip in amber orange, the sparkles in mint, vermilion red and royal blue, on tactile paper with crumples, wrinkles and worn folded edges"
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
