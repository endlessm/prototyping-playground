<!-- @studio-id m258d6vq1zn4qk4p -->
<script setup lang="ts">
import artwork from '../_assets/optimization-performance-origami-v02.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A cream folded-paper rocket with a coral nose and violet fins lifting off a faceted paper cloud"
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
