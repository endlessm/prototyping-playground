<!-- @studio-id r06w7zqb5125j0ke -->
<script setup lang="ts">
import artwork from '../_assets/narrative-storytelling-origami-crayon-tactile.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A folded-paper cottage and hills rising from an open storybook: book cover in navy with off-white pages, the hills in forest green and mint, the cottage roof in vermilion red, the path in amber orange, on tactile paper with crumples, wrinkles and worn folded edges"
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
