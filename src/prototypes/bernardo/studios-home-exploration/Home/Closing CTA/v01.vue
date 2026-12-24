<!-- @studio-id ed79k5whx17t732a -->
<!-- Threadbare's village closes the page: patchwork houses, gardens and villagers, and one empty plot in the middle for the visitor. -->
<script setup lang="ts">
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { heroChoices } from '../_kit/tokens'
import PixelSprite from '../_closing-cta/PixelSprite.vue'
import { actions, highlight, title } from '../_closing-cta/content'
import {
  ghost,
  grassEdge,
  grassFill,
  meadowTop,
  plot,
  plotArt,
  scene,
  walkFrom,
  walker,
  worldHeight,
  worldOverhang,
} from '../_closing-cta/village'

const tints = [heroChoices[3]!.accent, heroChoices[0]!.accent]
const px = (n: number) => `calc(${n} * var(--cc-px))`
</script>

<template>
  <KitSection lines glow="top" :tints="tints" :strength="0.45" bleed>
    <KitContainer>
      <div class="cc1-head">
        <SectionHeading
          :title="title"
          :highlight="highlight"
          align="center"
          size="xl"
          lede="There's a plot in the village with your name on it. Free for learners and educators in Endless Access programs."
        />
        <div class="cc1-actions">
          <SectionActions :actions="actions" align="center" size="xl" />
        </div>
      </div>
    </KitContainer>

    <div
      class="cc1-village"
      role="img"
      aria-label="Threadbare's village: patchwork houses, quilted trees and gardens, with one empty plot in the middle, lit and waiting for you. The elder faces it and the musician walks over to it."
      :style="{ height: px(worldHeight + worldOverhang) }"
    >
      <div class="cc1-layer" :style="{ top: px(worldOverhang), height: px(worldHeight) }">
        <div class="cc1-edge" :style="{ top: px(meadowTop), backgroundImage: `url(&quot;${grassEdge}&quot;)` }" />
        <div class="cc1-fill" :style="{ top: px(meadowTop + 64), bottom: px(62), backgroundImage: `url(&quot;${grassFill}&quot;)` }" />
        <!-- The meadow ends in the same stitched edge it starts with, turned over: a hem, not a cut. -->
        <div class="cc1-edge cc1-hem" :style="{ backgroundImage: `url(&quot;${grassEdge}&quot;)` }" />

        <PixelSprite v-for="(sprite, index) in scene" :key="index" :sprite="sprite" />

        <span
          class="cc1-light"
          :style="{
            left: `calc(50% - ${px(150)})`,
            top: px(plot.y - plot.h / 2 - 105),
            width: px(300),
            height: px(210),
          }"
        />
        <img
          class="cc1-plot"
          :src="plotArt"
          alt=""
          :style="{
            left: `calc(50% - ${px(plot.w / 2)})`,
            top: px(plot.y - plot.h),
            zIndex: plot.y,
            width: px(plot.w),
            height: px(plot.h),
          }"
        />
        <PixelSprite class="cc1-ghost" :sprite="ghost" />
        <PixelSprite class="cc1-walker" :sprite="walker" :style="{ '--cc1-from': px(walkFrom) }" />
        <span class="cc1-tag" :style="{ top: `calc(${px(plot.y - plot.h)} - 8px)` }">
          <UIcon name="i-lucide-sprout" class="cc1-tag-icon" />
          This plot is yours
        </span>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
.cc1-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
}

.cc1-village {
  --cc-px: 1px;
  position: relative;
  margin-top: 32px;
  margin-bottom: calc(var(--kit-space) * -1);
}

.cc1-layer {
  position: absolute;
  inset-inline: 0;
}

.cc1-edge,
.cc1-fill {
  position: absolute;
  inset-inline: 0;
  background-position: center top;
  background-size: calc(64 * var(--cc-px)) calc(64 * var(--cc-px));
  image-rendering: pixelated;
}

.cc1-edge {
  height: calc(64 * var(--cc-px));
  background-repeat: repeat-x;
}

.cc1-fill {
  background-repeat: repeat;
}

.cc1-hem {
  /* Its last two art pixels are the scallop's gaps: they fall below the section, so the hem meets any neighbor. */
  bottom: calc(-2 * var(--cc-px));
  transform: scaleY(-1);
}

.cc1-plot {
  position: absolute;
  max-width: none;
  image-rendering: pixelated;
  filter: drop-shadow(0 0 calc(4 * var(--cc-px)) #fff1a8) brightness(1.08);
}

/* Warm light pooled on the plot, so it is the first thing seen after the buttons. */
.cc1-light {
  position: absolute;
  z-index: 100;
  border-radius: 50%;
  background: radial-gradient(closest-side, #fff4b8, #fde68acc 40%, #fde68a55 70%, #fde68a00);
  animation: cc1-glow 3.2s ease-in-out infinite alternate;
  animation-play-state: var(--kit-play, running);
}

@keyframes cc1-glow {
  from {
    opacity: 0.75;
  }
  to {
    opacity: 1;
  }
}

/* The musician walks in from the right, a step at a time, and stops beside the plot. */
.cc1-walker {
  animation: cc1-walk 2.4s steps(1, end) 0.5s both;
  animation-play-state: var(--kit-play, running);
}

@keyframes cc1-walk {
  0% { translate: var(--cc1-from) 0; }
  10% { translate: calc(var(--cc1-from) * 0.9) calc(-2 * var(--cc-px)); }
  20% { translate: calc(var(--cc1-from) * 0.8) 0; }
  30% { translate: calc(var(--cc1-from) * 0.7) calc(-2 * var(--cc-px)); }
  40% { translate: calc(var(--cc1-from) * 0.6) 0; }
  50% { translate: calc(var(--cc1-from) * 0.5) calc(-2 * var(--cc-px)); }
  60% { translate: calc(var(--cc1-from) * 0.4) 0; }
  70% { translate: calc(var(--cc1-from) * 0.3) calc(-2 * var(--cc-px)); }
  80% { translate: calc(var(--cc1-from) * 0.2) 0; }
  90% { translate: calc(var(--cc1-from) * 0.1) calc(-2 * var(--cc-px)); }
  100% { translate: 0 0; }
}

.cc1-ghost {
  opacity: 0;
  transform: translateY(-6px);
  transition:
    opacity 260ms ease,
    transform 360ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
  /* Once, when the village first comes into view (after the musician arrives), the house shows on the plot, so a
     phone, with no pointer to rest on Start Today, sees it too. */
  animation: cc1-peek 3.2s ease-in-out 3s backwards;
  animation-play-state: var(--kit-play, running);
}

.cc1-tag {
  animation: cc1-tag-peek 3.2s ease-in-out 3s backwards;
  animation-play-state: var(--kit-play, running);
}

@keyframes cc1-peek {
  0%,
  100% {
    opacity: 0;
    transform: translateY(-6px);
  }
  18%,
  78% {
    opacity: 0.7;
    transform: translateY(0);
  }
}

@keyframes cc1-tag-peek {
  0%,
  100% {
    opacity: 1;
  }
  12%,
  84% {
    opacity: 0;
  }
}

.cc1-tag {
  position: absolute;
  left: 50%;
  z-index: 1000;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 1px solid #15803d55;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 3px 0 #15803d33, 0 8px 20px -8px #15803d55;
  color: #15803d;
  font-size: 15px;
  font-weight: 800;
  line-height: 22px;
  white-space: nowrap;
  transform: translate(-50%, -100%);
  transition: opacity 200ms ease;
}

.cc1-tag-icon {
  width: 16px;
  height: 16px;
}

/* Pointing at or focusing Start Today shows a house standing on the empty plot. */
.kit-section:has(.kit-action-primary:hover, .kit-action-primary:focus-visible) .cc1-ghost {
  opacity: 0.7;
  transform: translateY(0);
}

.kit-section:has(.kit-action-primary:hover, .kit-action-primary:focus-visible) .cc1-tag {
  opacity: 0;
}

@container kit-section (min-width: 640px) {
  .cc1-village {
    --cc-px: 2px;
    margin-top: 16px;
  }

  .cc1-tag {
    gap: 8px;
    font-size: 18px;
    line-height: 26px;
    padding: 8px 18px;
  }

  .cc1-tag-icon {
    width: 18px;
    height: 18px;
  }
}

@container kit-section (max-width: 639px) {
  .cc1-village {
    margin-top: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cc1-ghost,
  .cc1-tag {
    transition: none;
    animation: none;
  }

  .cc1-light,
  .cc1-walker {
    animation: none;
  }
}
</style>
