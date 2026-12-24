<!-- @studio-id vc386zdb33563q9m -->
<script setup lang="ts">
import artwork from '../_assets/core-gameplay-mechanics-origami-v01.png'
</script>

<template>
  <main class="stage">
    <img
      class="art"
      :src="artwork"
      width="1254"
      height="1254"
      alt="A folded-paper arcade joystick with a red knob and two yellow buttons"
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
