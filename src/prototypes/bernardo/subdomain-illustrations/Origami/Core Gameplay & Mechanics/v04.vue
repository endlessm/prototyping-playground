<!-- @studio-id pep37xx7fsnknnb3 -->
<script setup lang="ts">
import artwork from '../_assets/core-gameplay-mechanics-origami-textured.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A coral folded-paper pawn and a cream paper die with violet pips on a sage board tile, in deep matte teal, ochre, terracotta and olive paper with visible fibres and worn folded edges"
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
