<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useSection } from '../_kit/motion'
import { ink, papers } from '../_kit2/tokens'

// Closing CTA v05: an open white card from which a small cut-paper world stands up, layer by layer, the first time
// the section is seen: a far hill, a house, a near hill with a tree, and a rocket standing on the floor in front.
// Few, large, simple shapes in the kit's clean papers; each has one crisp fold (a lit half and a shaded half) and
// one soft contact shadow on the floor. The world turns a little with the pointer, so its layers part in depth
// like a real pop-up. `lift` (Start Today pointed at or focused) raises the rocket. Under reduced motion the world
// stands still and does not follow the pointer.
const props = withDefaults(defineProps<{ lift?: boolean }>(), { lift: false })

const { running, reduced, onScreen } = useSection()
const { leaf, tangerine, cobalt } = papers
// The shaded side of a fold: the same paper's darker tone laid over it, so the shade stays clean, never grey.
const fold = (color: string, opacity: number) => ({ fill: color, 'fill-opacity': opacity })

// The layers stand up once, back to front.
const popped = ref(false)
watch(
  [onScreen, reduced],
  () => {
    if (reduced.value || onScreen.value) popped.value = true
  },
  { immediate: true },
)

// The pointer's place over the card, from -0.5 to 0.5 each way.
const point = ref({ x: 0, y: 0 })
function follow(event: PointerEvent) {
  if (!running.value || event.pointerType === 'touch') return
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  point.value = { x: (event.clientX - box.left) / box.width - 0.5, y: (event.clientY - box.top) / box.height - 0.5 }
}
const rest = () => (point.value = { x: 0, y: 0 })

// At rest the card is turned a little, so its depth shows even in a still picture.
const tilt = computed(() => ({
  '--cc5p-ry': `${(-8 + point.value.x * 16).toFixed(2)}deg`,
  '--cc5p-rx': `${(point.value.y * -8).toFixed(2)}deg`,
}))
</script>

<template>
  <div
    class="cc5p"
    :class="{ 'cc5p-popped': popped, 'cc5p-lift': props.lift, 'cc5p-still': reduced }"
    role="img"
    aria-label="An open paper card with a small world standing up from its fold: two hills, a house, a tree, the sun and a rocket."
    @pointermove="follow"
    @pointerleave="rest"
  >
    <div class="cc5p-tilt" :style="tilt">
      <div class="cc5p-card">
        <div class="cc5p-back">
          <svg viewBox="0 0 900 460" aria-hidden="true">
            <circle cx="790" cy="100" r="46" :fill="tangerine.fold" />
            <path d="M790 54 A46 46 0 0 1 790 146 Z" v-bind="fold(tangerine.sheet, 0.3)" />
          </svg>
        </div>
        <div class="cc5p-floor" />

        <!-- A far hill, folded once from its crest. -->
        <div class="cc5p-layer cc5p-far" style="--cc5p-z: 3cqw; --cc5p-order: 0">
          <svg viewBox="0 0 620 250" aria-hidden="true">
            <path d="M0 250 C40 120 190 36 320 36 C450 36 580 130 620 250 Z" :fill="cobalt.fold" />
            <path d="M320 36 C450 36 580 130 620 250 H372 Z" v-bind="fold(cobalt.sheet, 0.2)" />
          </svg>
          <span class="cc5p-shade" />
        </div>

        <!-- One house, folded down its middle like a tent of paper. -->
        <div class="cc5p-layer cc5p-house" style="--cc5p-z: 9cqw; --cc5p-order: 1">
          <svg viewBox="0 0 180 196" aria-hidden="true">
            <path d="M24 86 H156 V196 H24 Z" fill="#ffffff" />
            <path d="M90 86 H156 V196 H90 Z" :fill="cobalt.paper" />
            <path d="M8 92 L90 14 L172 92 Z" :fill="tangerine.sheet" />
            <path d="M90 14 L172 92 H90 Z" v-bind="fold(tangerine.ink, 0.3)" />
            <path d="M72 196 V158 A18 18 0 0 1 108 158 V196 Z" :fill="cobalt.sheet" />
            <path d="M90 140 A18 18 0 0 1 108 158 V196 H90 Z" v-bind="fold(cobalt.ink, 0.5)" />
          </svg>
          <span class="cc5p-shade" />
        </div>

        <!-- A near hill with one round tree on it. -->
        <div class="cc5p-layer cc5p-near" style="--cc5p-z: 15cqw; --cc5p-order: 2">
          <svg viewBox="0 -150 560 350" aria-hidden="true">
            <path d="M160 -10 H176 V70 H160 Z" :fill="tangerine.ink" />
            <circle cx="168" cy="-72" r="66" :fill="leaf.sheet" />
            <path d="M168 -138 A66 66 0 0 1 168 -6 Z" v-bind="fold(leaf.ink, 0.5)" />
            <path d="M0 200 C60 92 190 40 300 40 C420 40 520 112 560 200 Z" :fill="leaf.fold" />
            <path d="M300 40 C420 40 520 112 560 200 H344 Z" v-bind="fold(leaf.sheet, 0.26)" />
          </svg>
          <span class="cc5p-shade" />
        </div>

        <!-- The rocket, standing on the floor in front of everything, folded down its length. -->
        <div class="cc5p-layer cc5p-rocket-layer" style="--cc5p-z: 25cqw; --cc5p-order: 3">
          <svg viewBox="0 0 130 250" aria-hidden="true">
            <g class="cc5p-rocket">
              <path d="M38 162 L6 250 L42 232 Z" :fill="cobalt.sheet" />
              <path d="M92 162 L124 250 L88 232 Z" :fill="cobalt.sheet" />
              <path d="M92 162 L124 250 L88 232 Z" v-bind="fold(cobalt.ink, 0.5)" />
              <path d="M65 4 C34 40 30 92 32 150 L36 236 H94 L98 150 C100 92 96 40 65 4 Z" :fill="tangerine.sheet" />
              <path d="M65 4 C96 40 100 92 98 150 L94 236 H65 Z" v-bind="fold(tangerine.ink, 0.28)" />
              <path d="M65 4 C46 26 38 48 35 72 H95 C92 48 84 26 65 4 Z" :fill="cobalt.ink" />
              <path d="M65 4 C84 26 92 48 95 72 H65 Z" v-bind="fold(ink, 0.35)" />
              <circle cx="65" cy="118" r="20" fill="#ffffff" />
              <circle cx="65" cy="118" r="12" :fill="cobalt.sheet" />
            </g>
          </svg>
          <span class="cc5p-shade" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cc5p {
  position: relative;
  width: min(100%, 720px);
  container-type: inline-size;
  aspect-ratio: 1 / 0.68;
  /* In proportion to the section, so a phone sees about the same depth of floor as a desktop. */
  perspective: clamp(780px, 111cqw, 1600px);
  perspective-origin: 50% -70%;
  touch-action: pan-y;
}

.cc5p-tilt {
  position: absolute;
  inset: 0;
  transform: scale(var(--cc5p-scale, 1)) rotateX(var(--cc5p-rx, 0deg)) rotateY(var(--cc5p-ry, 0deg));
  transform-style: preserve-3d;
  transition: transform 0.7s var(--k2-ease);
}

/* The card: its back page stands, its floor page lies towards us. White paper on the section's colour. */
.cc5p-card {
  position: absolute;
  top: 6cqw;
  left: 4cqw;
  width: 92cqw;
  height: 46cqw;
  transform-style: preserve-3d;
}

.cc5p-back,
.cc5p-floor {
  position: absolute;
  inset: 0;
  border-radius: 6px;
}

.cc5p-back {
  background: #ffffff;
}

.cc5p-back svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* The lower page: a shade off the standing one, so the fold between them reads. */
.cc5p-floor {
  top: 100%;
  height: 40cqw;
  background: #f1f3f7;
  transform: rotateX(90deg);
  transform-origin: top;
}

/* Every layer stands on the fold, at its own depth; before the card is seen, it lies flat on the floor. */
.cc5p-layer {
  position: absolute;
  bottom: 0;
  transform: translateZ(var(--cc5p-z)) rotateX(-90deg);
  transform-origin: bottom;
  transform-style: preserve-3d;
  transition: transform 0.75s var(--k2-ease);
  transition-delay: calc(var(--cc5p-order) * 70ms + 120ms);
}

.cc5p-far {
  left: 4cqw;
  width: 58cqw;
}

.cc5p-house {
  left: 15cqw;
  width: 17cqw;
}

.cc5p-near {
  right: 8cqw;
  width: 52cqw;
}

.cc5p-rocket-layer {
  right: 24cqw;
  width: 13cqw;
}

.cc5p-layer svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

/* One soft contact shadow on the floor in front of each piece, from a light above and behind the viewer. */
.cc5p-shade {
  position: absolute;
  top: 100%;
  right: 2%;
  left: 2%;
  height: 3cqw;
  background: radial-gradient(ellipse 50% 100% at 50% 0, rgb(23 24 28 / 0.12), rgb(23 24 28 / 0));
  transform: rotateX(90deg);
  transform-origin: top;
  pointer-events: none;
}

/* Under the rocket, one soft oval instead. */
.cc5p-rocket-layer .cc5p-shade {
  right: -6%;
  left: -6%;
  height: 4cqw;
  background: radial-gradient(closest-side, rgb(23 24 28 / 0.16), rgb(23 24 28 / 0));
}

/* On a narrow section the turned card is drawn a little smaller, so its near corner keeps clear of the edge. */
@container (max-width: 440px) {
  .cc5p-tilt {
    --cc5p-scale: 0.84;
  }
}

.cc5p-popped .cc5p-layer {
  transform: translateZ(var(--cc5p-z));
}

.cc5p-rocket {
  transition: transform 0.45s var(--k2-ease);
}

.cc5p-lift .cc5p-rocket {
  transform: translateY(-30px);
}

@media (hover: hover) {
  .cc5p-rocket-layer:hover .cc5p-rocket {
    transform: translateY(-30px);
  }
}

.cc5p-still .cc5p-tilt,
.cc5p-still .cc5p-layer,
.cc5p-still .cc5p-rocket {
  transition: none;
}
</style>
