<!-- @studio-id 7yayyad8g078etk9 -->
<!-- Endless logo in Overgrown. Adapted from the Pinterest prompt "Midjourney St. Petersburg overrun by nature". Prompt: A surreal 3D render of the Endless Studios logo as an abandoned orange (#FF6D00) stone structure overrun by nature: covered with soft green moss, creeping vines, small trees and wildflowers, with hanging roots and vines dripping beneath, as if time stopped and nature slowly reclaimed it. Hyper-realistic textures, soft ambient light, natural shadows; the orange logo shape stays clearly readable under the foliage. Camera: strictly front-facing, straight-on orthographic view, the logo flat and parallel to the camera (no tilt, no perspective, no 3/4 angle), perfectly centered, filling about 70% of the frame width. Background: pure seamless white (#FFFFFF) studio backdrop, nothing else in the frame, only a soft contact shadow directly beneath the object. Soft even studio lighting. No text, no extra objects. Reproduce the exact silhouette of the logo in the source image: an asymmetric infinity ribbon with a smaller left loop and a larger right loop, with the two small gaps where the stroke crosses itself. -->
<script setup lang="ts">
import artwork from './_assets/logo-overgrown.webp'
</script>

<template>
  <main class="stage">
    <img class="art" :src="artwork" width="1672" height="941" alt="The Endless infinity logo as overgrown, front view on white" />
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
