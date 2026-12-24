<!-- @studio-id x3mb4s3pw47393h7 -->
<!-- Endless logo in Liquid Chrome. Generated from the Clay version so the silhouette and framing match. Prompt: Transform only the material of the logo in the source image; keep its exact silhouette, size, position and framing. The logo is an asymmetric infinity ribbon with a smaller left loop and a larger right loop and two small gaps where the stroke crosses itself. Camera: strictly front-facing, straight-on orthographic view, the logo flat and parallel to the camera, perfectly centered, same scale as the source. Background: pure seamless flat white (#FFFFFF), nothing else in the frame. No shadow of any kind under or around the object, no contact shadow, no reflection on the floor. Soft even studio lighting. No text, no letters, no extra objects. New material: liquid metal chrome: mirror-polished, flowing smooth surface reflecting a soft studio with warm orange highlights, molten feel. -->
<script setup lang="ts">
import artwork from './_assets/logo-liquid-chrome.webp'
</script>

<template>
  <main class="stage">
    <img class="art" :src="artwork" width="1672" height="941" alt="The Endless infinity logo as liquid chrome, front view on white" />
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
