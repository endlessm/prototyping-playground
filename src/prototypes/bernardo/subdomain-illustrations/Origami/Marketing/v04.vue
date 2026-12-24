<!-- @studio-id t9sesn0t1gatcpbj -->
<script setup lang="ts">
import artwork from '../_assets/marketing-origami-crayon-tactile.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A folded-paper megaphone with sound marks: handle and rim in navy, the cone in off-white, the inside in vermilion red, the sound marks in amber orange, on tactile paper with crumples, wrinkles and worn folded edges"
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
