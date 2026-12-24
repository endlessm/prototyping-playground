<!-- @studio-id 4h9m3xvz3dcfg91e -->
<script setup lang="ts">
import artwork from '../_assets/marketing-v04.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A coral clay paper plane taking off from a cream clay envelope with a yellow star, trailing marigold, blue and sage clay bands"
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