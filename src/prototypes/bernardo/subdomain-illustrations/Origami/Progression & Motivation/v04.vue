<!-- @studio-id hxjmfbajvj3vdtms -->
<script setup lang="ts">
import artwork from '../_assets/progression-motivation-origami-textured.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A yellow folded-paper trophy cup on a violet and blue stepped base under three paper confetti diamonds, in deep matte teal, ochre, terracotta and olive paper with visible fibres and worn folded edges"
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
