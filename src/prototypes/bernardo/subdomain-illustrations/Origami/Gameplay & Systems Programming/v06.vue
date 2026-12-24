<!-- @studio-id vvm01db7fg7z7vvj -->
<script setup lang="ts">
import artwork from '../_assets/gameplay-systems-programming-origami-crayon-clean.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="Three folded-paper code blocks snapped together with raised bars for lines of code: three blocks in amber orange, royal blue and vermilion red, the code bars in off-white, on crisp, smooth paper with sharp creases"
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
