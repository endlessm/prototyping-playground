<!-- @studio-id y7d4dnrte10tgk2e -->
<!-- Endless logo in Bricks. Generated from the Clay version so the silhouette and framing match. Prompt: Transform only the material of the logo in the source image; keep its exact silhouette, size, position and framing. The logo is an asymmetric infinity ribbon with a smaller left loop and a larger right loop and two small gaps where the stroke crosses itself. Camera: strictly front-facing, straight-on orthographic view, the logo flat and parallel to the camera, perfectly centered, same scale as the source. Background: pure seamless flat white (#FFFFFF), nothing else in the frame. No shadow of any kind under or around the object, no contact shadow, no reflection on the floor. Soft even studio lighting. No text, no letters, no extra objects. New material: built from toy building bricks with round studs on top, glossy plastic, warm orange, yellow and red bricks, stepped edges following the curves. -->
<script setup lang="ts">
import artwork from './_assets/logo-bricks.webp'
</script>

<template>
  <main class="stage">
    <img class="art" :src="artwork" width="1672" height="941" alt="The Endless infinity logo as toy building bricks, front view on white" />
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
