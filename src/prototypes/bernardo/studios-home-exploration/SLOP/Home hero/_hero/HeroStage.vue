<script setup lang="ts">
import { useId } from 'vue'
import type { HeroBeam } from './hero'

defineProps<{ beams: HeroBeam[] }>()

const id = useId()
const columns = Array.from({ length: 21 }, (_, i) => 48 + i * 56)
const rows = Array.from({ length: 11 }, (_, i) => 56 + i * 56)
const marks = Array.from({ length: 10 }, (_, i) => 104 + i * 112).flatMap((x) =>
  [56, 168, 280, 392, 504].map((y) => ({ x, y })),
)
</script>

<template>
  <section class="hero">
    <div class="stage">
      <div class="canvas">
        <div class="glow" />
        <svg class="lines" viewBox="0 0 1216 680" fill="none" aria-hidden="true">
          <g stroke="#94A3B8" stroke-opacity=".14">
            <path v-for="x in columns" :key="`c${x}`" :d="`M${x} 24V620`" />
            <path v-for="y in rows" :key="`r${y}`" :d="`M24 ${y}H1192`" />
          </g>
          <g stroke="#94A3B8" stroke-opacity=".34">
            <path
              v-for="mark in marks"
              :key="`${mark.x}-${mark.y}`"
              :d="`M${mark.x - 3} ${mark.y}H${mark.x + 3}M${mark.x} ${mark.y - 3}V${mark.y + 3}`"
            />
          </g>
          <defs>
            <linearGradient
              v-for="(beam, i) in beams"
              :id="`${id}-${i}`"
              :key="i"
              gradientUnits="userSpaceOnUse"
              :x1="beam.from[0]"
              :y1="beam.from[1]"
              :x2="beam.to[0]"
              :y2="beam.to[1]"
            >
              <stop :stop-color="beam.color" stop-opacity="0" />
              <stop offset=".7" :stop-color="beam.color" stop-opacity=".62" />
              <stop offset="1" :stop-color="beam.color" />
            </linearGradient>
          </defs>
          <g
            v-for="(beam, i) in beams"
            :key="i"
            class="beam"
            :style="{
              '--delay': `${i * -2.3}s`,
              '--dx': `${beam.from[0] - beam.to[0]}px`,
              '--dy': `${beam.from[1] - beam.to[1]}px`,
            }"
          >
            <path
              class="beam-line"
              :d="`M${beam.from[0]} ${beam.from[1]}L${beam.to[0]} ${beam.to[1]}`"
              :stroke="`url(#${id}-${i})`"
              stroke-width="1.75"
              stroke-linecap="round"
              pathLength="1"
            />
            <g class="beam-head" :fill="beam.color">
              <circle :cx="beam.to[0]" :cy="beam.to[1]" r="8" fill-opacity=".18" />
              <circle :cx="beam.to[0]" :cy="beam.to[1]" r="3" />
            </g>
          </g>
        </svg>
        <div class="veil top" />
        <div class="veil bottom" />
        <div class="veil left" />
        <div class="veil right" />
        <slot />
        <div class="hairline" />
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
  width: min(100%, 1216px);
  container-type: inline-size;
}

.canvas {
  --u: calc(100cqw / 1216);
  position: relative;
  aspect-ratio: 1216 / 680;
  font-family: var(--font-sans);
}

.glow,
.lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.glow {
  background:
    radial-gradient(
      ellipse 33% 44% at 38% 43%,
      rgb(255 133 61 / 0.12),
      transparent
    ),
    radial-gradient(
      ellipse 32% 44% at 64% 38%,
      rgb(166 102 255 / 0.12),
      transparent
    );
}

.veil {
  position: absolute;
  pointer-events: none;
}

.veil.top {
  inset: 0 0 auto;
  height: 12.4%;
  background: linear-gradient(#fff, #fff0);
}

.veil.bottom {
  inset: auto 0 0;
  height: 20.6%;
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

.hairline {
  position: absolute;
  top: 93.5%;
  right: 4%;
  left: 4%;
  height: 1px;
  background: linear-gradient(
    90deg,
    rgb(15 23 41 / 0),
    rgb(15 23 41 / 0.08) 20%,
    rgb(15 23 41 / 0.08) 80%,
    rgb(15 23 41 / 0)
  );
}

.beam-line {
  stroke-dasharray: 1;
  animation: beam-line 9s cubic-bezier(0.65, 0, 0.35, 1) var(--delay) infinite;
}

.beam-head {
  animation: beam-head 9s cubic-bezier(0.65, 0, 0.35, 1) var(--delay) infinite;
}

@keyframes beam-line {
  0% {
    stroke-dashoffset: 1;
    opacity: 0;
  }
  6% {
    opacity: 1;
  }
  34%,
  86% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  100% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
}

@keyframes beam-head {
  0% {
    transform: translate(var(--dx), var(--dy));
    opacity: 0;
  }
  6% {
    opacity: 1;
  }
  34%,
  86% {
    transform: none;
    opacity: 1;
  }
  100% {
    transform: none;
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .beam-line,
  .beam-head {
    animation: none;
  }
}
</style>
