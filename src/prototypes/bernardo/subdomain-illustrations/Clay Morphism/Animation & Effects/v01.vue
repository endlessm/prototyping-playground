<!-- @studio-id cc5aa738wyn49hdy -->
<!-- Three frames show squash and stretch through a single bounce. -->
<script setup lang="ts">
import filmstrip from '../_assets/animation-effects.webp'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="filmstrip"
      width="1254"
      height="1254"
      alt="A purple clay filmstrip shows an orange ball squashing, stretching and rising over three frames"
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