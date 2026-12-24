<!-- @studio-id 9mw2narswk8yt1pf -->
<script setup lang="ts">
import artwork from '../_assets/optimization-performance-origami-crayon-tactile.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A folded-paper rocket lifting off a faceted paper cloud: rocket body in off-white, the nose and flame in vermilion red and amber orange, the fins and window in turquoise, the cloud in off-white and slate blue-grey, on tactile paper with crumples, wrinkles and worn folded edges"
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
