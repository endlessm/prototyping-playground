<!-- @studio-id 2atc039yh0yq5gjm -->
<!-- Endless logo in Origami. Generated from the Clay version so the silhouette and framing match. Prompt: Transform only the material of the logo in the source image; keep its exact silhouette, size, position and framing. The logo is an asymmetric infinity ribbon with a smaller left loop and a larger right loop and two small gaps where the stroke crosses itself. Camera: strictly front-facing, straight-on orthographic view, the logo flat and parallel to the camera, perfectly centered, same scale as the source. Background: pure seamless flat white (#FFFFFF), nothing else in the frame. No shadow of any kind under or around the object, no contact shadow, no reflection on the floor. Soft even studio lighting. No text, no letters, no extra objects. New material: real folded origami paper made from duo-color origami sheets: one side warm orange (#FF6D00), the other side deep teal blue, so each fold flips the paper and shows the other colour. The ribbon is built from a sequence of folded paper segments and pleats along its length, alternating orange and teal faces, with crisp creases, matte paper fibre texture and thin white paper edges visible at the folds. Handmade, clearly paper, not a 3D render with flat polygon facets. -->
<script setup lang="ts">
import artwork from './_assets/logo-origami.webp'
</script>

<template>
  <main class="stage">
    <img class="art" :src="artwork" width="1672" height="941" alt="The Endless infinity logo as folded orange and teal origami paper, front view on white" />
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