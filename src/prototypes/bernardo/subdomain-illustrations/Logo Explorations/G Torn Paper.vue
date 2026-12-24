<!-- @studio-id 3zyfa6adj319nysn -->
<!-- Endless logo in Torn Paper. Adapted from the Pinterest prompt "ChatGPT London bursting through a torn map". Prompt: the Endless Studios logo as a miniature 3D sculpture in orange (#FF6D00) bursting forward through a torn hole in a sheet of white paper, the curled torn paper edges framing it, revealing a glimpse of a colorful physical world map behind. Natural yet vibrant colors, depth from the paper layers. Camera: strictly front-facing, straight-on orthographic view, the logo flat and parallel to the camera (no tilt, no perspective, no 3/4 angle), perfectly centered, filling about 70% of the frame width. Background: pure seamless white (#FFFFFF) studio backdrop, nothing else in the frame, only a soft contact shadow directly beneath the object. Soft even studio lighting. No text, no extra objects. Reproduce the exact silhouette of the logo in the source image: an asymmetric infinity ribbon with a smaller left loop and a larger right loop, with the two small gaps where the stroke crosses itself. -->
<script setup lang="ts">
import artwork from './_assets/logo-torn-paper.webp'
</script>

<template>
  <main class="stage">
    <img class="art" :src="artwork" width="1672" height="941" alt="The Endless infinity logo as torn paper, front view on white" />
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
