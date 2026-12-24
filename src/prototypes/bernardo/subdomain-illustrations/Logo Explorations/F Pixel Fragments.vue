<!-- @studio-id wg9qdmkjp3mz16ms -->
<!-- Endless logo in Pixel Fragments. Adapted from the Pinterest prompt "Copilot apple turning into cubes". Prompt: Minimalist product photograph of the Endless Studios logo as a glossy solid orange (#FF6D00) object captured mid-transformation into a 3D pixelized form: the left half remains intact and smooth while the right half organically fragments into large floating cubes that drift outward, each cube showing orange tones from light apricot to deep orange. Soft realistic shadows, hyperrealistic detail, stylish geometric abstraction, subtle motion blur on the cubes. Camera: strictly front-facing, straight-on orthographic view, the logo flat and parallel to the camera (no tilt, no perspective, no 3/4 angle), perfectly centered, filling about 70% of the frame width. Background: pure seamless white (#FFFFFF) studio backdrop, nothing else in the frame, only a soft contact shadow directly beneath the object. Soft even studio lighting. No text, no extra objects. Reproduce the exact silhouette of the logo in the source image: an asymmetric infinity ribbon with a smaller left loop and a larger right loop, with the two small gaps where the stroke crosses itself. -->
<script setup lang="ts">
import artwork from './_assets/logo-pixel-fragments.webp'
</script>

<template>
  <main class="stage">
    <img class="art" :src="artwork" width="1672" height="941" alt="The Endless infinity logo as pixel fragments, front view on white" />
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
