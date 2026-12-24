<!-- @studio-id j0h70bzd49efmd2q -->
<script setup lang="ts">
import artwork from '../_assets/music-sound-origami-deep.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="Violet folded-paper headphones around a coral sound wave, in deep matte teal, ochre, terracotta and olive paper"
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
