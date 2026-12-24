<script setup lang="ts">
import { domains } from '../_kit/tokens'
import { route } from './content'

// Learning Pathways as a route: four one-hour workshops from three domains, joined by one orthogonal line, and
// what the route adds up to. With `play`, the line draws and the stops arrive one by one.
withDefaults(defineProps<{ play?: boolean }>(), { play: false })

const domainCount = new Set(route.map((stop) => stop.domain)).size
</script>

<template>
  <div class="nb-path" :class="{ 'nb-path-play': play }">
    <div class="nb-path-route">
      <ol class="nb-path-stops" aria-label="A route of four workshops">
        <li
          v-for="(stop, index) in route"
          :key="stop.id"
          class="nb-path-stop"
          :style="{ '--stop-color': domains[stop.domain].color, '--stop-soft': domains[stop.domain].soft, '--i': index }"
        >
          <span class="nb-path-tile">
            <img :src="stop.art" alt="" width="72" height="72" />
          </span>
          <span class="nb-path-name">
            <span class="nb-path-dot" aria-hidden="true" />{{ stop.short }}
          </span>
          <span class="sr-only">{{ stop.name }}, {{ domains[stop.domain].label }}</span>
        </li>
      </ol>
      <svg class="nb-path-line" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M12 1 H25 V63 H50 V1 H75 V63 H88" />
      </svg>
    </div>
    <p class="nb-path-sum">
      <span><strong>4 h</strong> of workshops</span>
      <span aria-hidden="true">·</span>
      <span><strong>{{ domainCount }}</strong> domains</span>
    </p>
  </div>
</template>

<style scoped>
.nb-path {
  position: relative;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 460px;
  padding: 16px 16px 14px;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-lg, 20px);
  background: #fff;
  box-shadow: 0 10px 24px -14px #0f172a40;
}

/* When a layout stretches the card taller than the route, the route centres and the total stays at the bottom. */
.nb-path-route {
  --nb-path-gap: 16px;
  position: relative;
  margin-block: auto;
}

/* A narrow route (a phone): closer stops, and labels on one line without their dot, so each stays under its tile. */
@container (max-width: 359px) {
  .nb-path-route {
    --nb-path-gap: 8px;
  }

  .nb-path .nb-path-name {
    font-size: 12px;
  }

  .nb-path .nb-path-dot {
    display: none;
  }
}

.nb-path-stops {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: start;
  gap: var(--nb-path-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Each label sits right under its own tile, whatever the row's height. */
.nb-path-stop {
  display: grid;
  align-content: start;
  justify-items: center;
  gap: 8px;
}

/* Every other stop sits lower, so the line between them turns at right angles. */
.nb-path-stop:nth-child(even) {
  margin-top: 64px;
}

.nb-path-tile {
  display: grid;
  width: 100%;
  max-width: 68px;
  aspect-ratio: 1;
  place-items: center;
  border: 2px solid var(--stop-color);
  border-radius: var(--kit-radius-md, 12px);
  background: var(--stop-soft);
}

.nb-path-tile img {
  width: 82%;
  height: 82%;
  object-fit: contain;
}

.nb-path-name {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  text-align: center;
  white-space: nowrap;
}

.nb-path-dot {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 999px;
  background: var(--stop-color);
}

/* One stepped line behind the tiles: across at the upper row's middle, down, across, and so on. */
.nb-path-line {
  position: absolute;
  top: calc(min((100cqi - 3 * var(--nb-path-gap)) / 4, 68px) / 2 - 1px);
  left: 0;
  width: 100%;
  height: 66px;
  overflow: visible;
  transform-origin: left center;
}

.nb-path-line path {
  fill: none;
  stroke: #94a3b8;
  stroke-dasharray: 4 4;
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
}

.nb-path-sum {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin: 14px 0 0;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 18px;
}

.nb-path-sum strong {
  color: var(--ui-text-highlighted);
}

.nb-path-play .nb-path-line {
  animation: nb-path-draw 0.9s 0.2s cubic-bezier(0.4, 0, 0.2, 1) both;
  animation-play-state: var(--kit-play, running);
}

.nb-path-play .nb-path-stop {
  animation: nb-path-pop 0.45s calc(0.3s + var(--i) * 0.25s) cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
  animation-play-state: var(--kit-play, running);
}

.nb-path-play .nb-path-sum {
  animation: nb-path-fade 0.4s 1.5s ease-out both;
  animation-play-state: var(--kit-play, running);
}

@keyframes nb-path-draw {
  from {
    transform: scaleX(0);
  }
}

@keyframes nb-path-pop {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.85);
  }
}

@keyframes nb-path-fade {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb-path-play .nb-path-line,
  .nb-path-play .nb-path-stop,
  .nb-path-play .nb-path-sum {
    animation: none;
  }
}
</style>
