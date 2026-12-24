<script setup lang="ts">
import { computed, ref } from 'vue'
import { book, captionAt, folds, pieceShare } from './origami'

// Closing CTA v03's book. The 13 origami skills float around a closed book; pointing at it, or at Start Today
// (`invite`), opens it and the pieces gather onto its pages. A click or Enter keeps it open (or closes it), which is
// also how a phone opens it. Under reduced motion it changes at once; both states are complete pictures.
const props = defineProps<{ invite?: boolean }>()

const hovered = ref(false)
const pinned = ref(false)
const open = computed(() => hovered.value || pinned.value || props.invite === true)

const onEnter = (event: PointerEvent) => {
  if (event.pointerType !== 'touch') hovered.value = true
}
const onLeave = () => (hovered.value = false)
const toggle = () => {
  pinned.value = !open.value
  if (!pinned.value) hovered.value = false
}

const geometry = {
  '--cc-book-left': `${book.left}%`,
  '--cc-book-top': `${book.top}%`,
  '--cc-book-width': `${book.width}%`,
  '--cc-book-height': `${book.height}%`,
  // Closed, the book slides so its cover, the right half, sits in the middle of the stage.
  '--cc-book-shift': `${-book.width / 4}cqw`,
  '--cc-piece': `${book.width * pieceShare}cqw`,
}
</script>

<template>
  <div class="cc-book-wrap">
    <button
      type="button"
      class="cc-stage"
      :class="{ 'cc-open': open }"
      :style="geometry"
      :data-cc-state="open ? 'open' : 'closed'"
      data-cc-toggle
      :aria-pressed="open"
      :aria-label="open ? 'Close the book of 13 skills' : 'Open the book of 13 skills'"
      @pointerenter="onEnter"
      @pointerleave="onLeave"
      @click="toggle"
    >
      <span class="cc-shadow" aria-hidden="true" />
      <span class="cc-book" aria-hidden="true">
        <span class="cc-spine" />
        <span class="cc-board" />
        <span class="cc-page cc-page-right" />
        <span class="cc-cover">
          <span class="cc-front">
            <span class="cc-label">Your story</span>
          </span>
          <span class="cc-back">
            <span class="cc-page cc-page-left" />
          </span>
        </span>
      </span>

      <span
        class="cc-caption"
        aria-hidden="true"
        :style="{ left: `${captionAt[0]}%`, top: `${captionAt[1]}%` }"
        >13 skills, one story</span
      >

      <span
        v-for="(fold, index) in folds"
        :key="fold.id"
        class="cc-fold"
        aria-hidden="true"
        :style="{
          left: `${fold.slot[0]}%`,
          top: `${fold.slot[1]}%`,
          '--cc-dx': `${fold.loose[0] - fold.slot[0]}cqw`,
          '--cc-dy': `${((fold.loose[1] - fold.slot[1]) * 4) / 5}cqw`,
          '--cc-tilt': `${fold.loose[2]}deg`,
          '--cc-order': index,
        }"
      >
        <img :src="fold.art" alt="" class="cc-fold-art" draggable="false" />
      </span>
    </button>
    <p class="cc-skills">
      The 13 skills: <template v-for="(fold, index) in folds" :key="fold.id">{{ fold.name }}{{ index < folds.length - 1 ? ', ' : '.' }}</template>
    </p>
  </div>
</template>

<style scoped>
.cc-book-wrap {
  position: relative;
  width: 100%;
}

.cc-stage {
  --cc-red: #c0272d;
  --cc-red-deep: #9f1239;
  --cc-paper: #fffdf8;
  --cc-rule: #efe8da;
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 5 / 4;
  padding: 0;
  border: 0;
  border-radius: var(--kit-radius-xl);
  background: transparent;
  container: cc-stage / size;
  cursor: pointer;
  perspective: 1100px;
  perspective-origin: 30% 40%;
}

.cc-stage:focus-visible {
  outline: 3px solid #d03d0b;
  outline-offset: 6px;
}

/* The book's two boards side by side when open. Closed, it slides so the cover sits in the middle. */
.cc-book {
  position: absolute;
  z-index: 1;
  top: var(--cc-book-top);
  left: var(--cc-book-left);
  width: var(--cc-book-width);
  height: var(--cc-book-height);
  transform: translateX(var(--cc-book-shift));
  transform-style: preserve-3d;
  transition: transform 650ms cubic-bezier(0.4, 0, 0.2, 1);
}

.cc-open .cc-book {
  transform: none;
}

/* A soft shadow on the ground: as wide as the cover when closed, as the open book when open. */
.cc-shadow {
  position: absolute;
  top: calc(var(--cc-book-top) + var(--cc-book-height) - 3%);
  left: 25%;
  width: 50%;
  height: 9%;
  border-radius: 50%;
  background: radial-gradient(closest-side, #4c051933, #4c051900);
  transition: transform 650ms cubic-bezier(0.4, 0, 0.2, 1);
}

.cc-open .cc-shadow {
  transform: scaleX(1.85);
  transition-duration: 900ms;
  transition-delay: 250ms;
}

.cc-spine {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(50% - 1.6%);
  width: 3.2%;
  border-radius: 3px;
  background: linear-gradient(90deg, var(--cc-red-deep), #be123c 50%, var(--cc-red-deep));
}

/* The right board under the pages: open, its red edge frames the right page as the cover's back frames the left. */
.cc-board {
  position: absolute;
  inset: 0 0 0 50%;
  border-radius: 3px var(--kit-radius-md) var(--kit-radius-md) 3px;
  background: var(--cc-red);
  box-shadow:
    0 18px 30px -12px #4c051966,
    0 4px 8px -4px #4c051940;
  transform: translateZ(0.5px);
}

.cc-page {
  position: absolute;
  top: 4.5%;
  bottom: 4.5%;
  background:
    repeating-linear-gradient(180deg, var(--cc-paper) 0 calc(var(--cc-piece) * 0.5 - 1px), var(--cc-rule) 0 calc(var(--cc-piece) * 0.5));
  background-color: var(--cc-paper);
}

/* Pages meet at the spine, with a soft fold shadow there and stacked paper edges at the outer side. */
.cc-page-right {
  right: 3%;
  left: 50%;
  border-radius: 0 4px 4px 0;
  box-shadow:
    inset 14px 0 18px -14px #4c05194d,
    2px 1px 0 #ece4d3,
    4px 2px 0 #ddd2bc;
  transform: translateZ(1px);
}

.cc-page-left {
  right: 0;
  left: 6%;
  border-radius: 4px 0 0 4px;
  box-shadow:
    inset -14px 0 18px -14px #4c05194d,
    -2px 1px 0 #ece4d3,
    -4px 2px 0 #ddd2bc;
}

/* The cover turns on the spine. Its back is the left board, with the left page on it. */
.cc-cover {
  position: absolute;
  inset: 0 0 0 50%;
  transform: translateZ(2px);
  transform-origin: left center;
  transform-style: preserve-3d;
  transition: transform 1100ms cubic-bezier(0.6, 0, 0.35, 1) 100ms;
}

.cc-open .cc-cover {
  transform: translateZ(2px) rotateY(-180deg);
}

.cc-stage:not(.cc-open) .cc-cover {
  transition-delay: 0ms;
}

.cc-front,
.cc-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
}

.cc-front {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 6%;
  border-radius: 3px var(--kit-radius-md) var(--kit-radius-md) 3px;
  background:
    linear-gradient(90deg, #00000033 0 6%, #ffffff26 6% 7%, #0000 7%),
    linear-gradient(150deg, #d03d0b, var(--cc-red) 55%, #be123c);
  box-shadow:
    inset 0 -3px 0 #0000001f,
    0 18px 30px -12px #4c051966;
}

/* Stitches along the cover's edge, as Threadbare sews its tiles. */
.cc-front::after {
  position: absolute;
  inset: 7% 7% 7% 13%;
  border: 2px dashed #ffffff8c;
  border-radius: var(--kit-radius-sm);
  content: '';
}

/* One line, sized with the book so it always sits inside the stitching. */
.cc-label {
  position: relative;
  padding: 0.35em 0.8em;
  border-radius: var(--kit-radius-sm);
  background: #fff;
  color: #be123c;
  font-family: var(--font-heading);
  font-size: max(12px, 3.6cqw);
  font-weight: 800;
  line-height: 1.25;
  white-space: nowrap;
  box-shadow: 0 2px 0 #0000001f;
}

.cc-back {
  border-radius: var(--kit-radius-md) 3px 3px var(--kit-radius-md);
  background: var(--cc-red);
  box-shadow: 0 18px 30px -12px #4c051966;
  transform: rotateY(180deg);
}

.cc-caption {
  position: absolute;
  z-index: 3;
  width: calc(var(--cc-book-width) * 0.36);
  color: #475569;
  font-size: max(12px, 2.6cqw);
  font-weight: 700;
  line-height: 1.25;
  text-align: center;
  text-wrap: balance;
  opacity: 0;
  transform: translate(-50%, -50%);
  transition: opacity 300ms ease;
}

.cc-open .cc-caption {
  opacity: 1;
  transition-delay: 900ms;
}

/* A piece, centred on its page place. Closed, it floats out at its loose place, larger and tilted, behind the book's
   layer, so the book slides over it and the cover is seen turning; it comes in front as it flies to its page. */
.cc-fold {
  position: absolute;
  z-index: 0;
  width: var(--cc-piece);
  height: var(--cc-piece);
  margin: calc(var(--cc-piece) / -2) 0 0 calc(var(--cc-piece) / -2);
  transform: translate(var(--cc-dx), var(--cc-dy)) rotate(var(--cc-tilt)) scale(1.3);
  transition:
    transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1),
    z-index 0s;
  transition-delay: calc(var(--cc-order) * 25ms);
}

/* The pieces land after the cover has turned past upright, so the opening is seen first. */
.cc-open .cc-fold {
  z-index: 2;
  transform: none;
  transition-delay: calc(720ms + var(--cc-order) * 35ms);
}

/* On a phone's small book the landed pieces fill more of their places. */
@container cc-stage (max-width: 420px) {
  .cc-open .cc-fold {
    transform: scale(1.18);
  }
}

.cc-fold-art {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 3px 4px #0f172a2e);
  animation: cc-float 4.2s ease-in-out calc(var(--cc-order) * -0.37s) infinite alternate;
  animation-play-state: var(--kit-play, running);
}

.cc-open .cc-fold-art {
  animation-play-state: paused;
}

@keyframes cc-float {
  from {
    transform: translateY(-4%);
  }
  to {
    transform: translateY(4%);
  }
}

.cc-skills {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .cc-book,
  .cc-shadow,
  .cc-cover,
  .cc-fold,
  .cc-caption {
    transition: none;
  }

  .cc-fold-art {
    animation: none;
  }
}
</style>
