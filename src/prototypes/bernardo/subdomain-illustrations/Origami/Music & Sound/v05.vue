<!-- @studio-id 8rcyh42yq2hft8sp -->
<script setup lang="ts">
import artwork from '../_assets/music-sound-origami-crayon-clean.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="Folded-paper headphones around a sound wave: headband in navy, the ear cups in amber orange, the sound wave in crimson magenta, on crisp, smooth paper with sharp creases"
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
