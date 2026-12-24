<script setup lang="ts">
import IntentGrid from './IntentGrid.vue'

withDefaults(
  defineProps<{
    accent: string
    width?: number
    height?: number
    grid?: boolean
    // Fill the page's width instead of stopping at the design width.
    fluid?: boolean
  }>(),
  { width: 1216, height: 680, grid: true, fluid: false },
)
</script>

<template>
  <section class="hero" :style="{ '--accent': accent }">
    <div
      class="stage"
      :style="{ '--w': width, maxWidth: fluid ? undefined : `${width}px` }"
    >
      <div class="canvas" :style="{ aspectRatio: `${width} / ${height}` }">
        <div class="glow glow-a" />
        <div class="glow glow-b" />
        <IntentGrid v-if="grid" :width="width" :height="height" />
        <slot name="back" />
        <div class="veil top" />
        <div class="veil bottom" />
        <div class="veil left" />
        <div class="veil right" />
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  place-items: center;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: hidden;
  background: #fff;
}

.stage {
  width: 100%;
  container-type: inline-size;
}

.canvas {
  --u: calc(100cqw / var(--w));
  position: relative;
  font-family: var(--font-sans);
}

.glow {
  position: absolute;
  border-radius: 50%;
  background-color: var(--accent);
  opacity: 0.1;
  filter: blur(calc(var(--u) * 70));
  pointer-events: none;
  transition: background-color 0.8s ease-out;
}

.glow-a {
  top: 14%;
  left: 14%;
  width: 42%;
  height: 46%;
}

.glow-b {
  top: 30%;
  left: 52%;
  width: 36%;
  height: 44%;
  opacity: 0.07;
}

.veil {
  position: absolute;
  pointer-events: none;
}

.veil.top {
  inset: 0 0 auto;
  height: 10%;
  background: linear-gradient(#fff, #fff0);
}

.veil.bottom {
  inset: auto 0 0;
  height: 12%;
  background: linear-gradient(#fff0, #fff);
}

.veil.left {
  inset: 0 auto 0 0;
  width: 7.9%;
  background: linear-gradient(90deg, #fff, #fff0);
}

.veil.right {
  inset: 0 0 0 auto;
  width: 7.9%;
  background: linear-gradient(270deg, #fff, #fff0);
}
</style>