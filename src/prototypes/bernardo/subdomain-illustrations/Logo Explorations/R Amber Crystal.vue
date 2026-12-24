<!-- @studio-id yvx239tf4adax6xc -->
<!-- Endless logo in Amber Crystal. Adapted from the Pinterest prompt "Sora ruby crystal chili pepper". Prompt: the Endless Studios logo transformed into a faceted orange amber crystal shard object, ultra-sharp geometric facets, translucent glowing orange (#FF6D00) with tiny gold grains suspended inside, light refracting through the facets. Camera: strictly front-facing, straight-on orthographic view, the logo flat and parallel to the camera (no tilt, no perspective, no 3/4 angle), perfectly centered, filling about 70% of the frame width. Background: pure seamless white (#FFFFFF) studio backdrop, nothing else in the frame, only a soft contact shadow directly beneath the object. Soft even studio lighting. No text, no extra objects. Reproduce the exact silhouette of the logo in the source image: an asymmetric infinity ribbon with a smaller left loop and a larger right loop, with the two small gaps where the stroke crosses itself. -->
<script setup lang="ts">
import artwork from './_assets/logo-amber-crystal.webp'
</script>

<template>
  <main class="stage">
    <img class="art" :src="artwork" width="1672" height="941" alt="The Endless infinity logo as amber crystal, front view on white" />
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
  width: min(100%, 960px);
  height: auto;
}
</style>
