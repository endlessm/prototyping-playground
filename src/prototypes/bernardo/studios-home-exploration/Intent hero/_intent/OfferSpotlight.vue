<script setup lang="ts">
import { u } from './hero'
import type { Offer } from './offers'

const props = defineProps<{
  offer: Offer | null
  x: number
  y: number
  size: number
  calm?: boolean
  // Where the piece sits in the scene right now, or null when it is gone.
  from: (id: string) => DOMRect | null
}>()
const emit = defineEmits<{ returned: [id: string] }>()

// The art flies between its place in the scene and the spotlight, so it reads as one piece coming forward.
function fly(element: Element, forward: boolean, done: () => void) {
  const piece = element as HTMLElement
  const origin = props.calm ? null : props.from(piece.dataset.id!)
  const box = piece.getBoundingClientRect()
  const away = origin
    ? {
        transform: `translate(${origin.left + origin.width / 2 - box.left - box.width / 2}px, ${
          origin.top + origin.height / 2 - box.top - box.height / 2
        }px) scale(${origin.width / box.width}) rotate(-10deg)`,
        opacity: 1,
      }
    : { transform: 'scale(0.6)', opacity: 0 }
  const here = { transform: 'none', opacity: 1 }
  const animation = piece.animate(forward ? [away, here] : [here, away], {
    duration: props.calm ? 1 : forward ? 760 : 460,
    easing: forward
      ? 'cubic-bezier(0.22, 1.18, 0.36, 1)'
      : 'cubic-bezier(0.5, 0, 0.2, 1)',
    fill: 'both',
  })
  animation.finished.then(done, done)
}
</script>

<template>
  <Transition
    :css="false"
    @enter="(element, done) => fly(element, true, done)"
    @leave="(element, done) => fly(element, false, done)"
    @after-leave="
      (element) => emit('returned', (element as HTMLElement).dataset.id!)
    "
  >
    <div
      v-if="offer"
      :key="offer.id"
      class="spot"
      :data-id="offer.id"
      :style="{
        left: u(x - size / 2),
        top: u(y - size / 2),
        width: u(size),
        height: u(size),
        '--accent': offer.accent,
      }"
    >
      <span class="halo" />
      <span class="pulse" />
      <img :src="offer.art" alt="" draggable="false" />
    </div>
  </Transition>
</template>

<style scoped>
.spot {
  position: absolute;
  z-index: 30;
  pointer-events: none;
}

.halo,
.pulse {
  position: absolute;
  inset: 6%;
  border-radius: 50%;
}

.halo {
  background: radial-gradient(
    closest-side,
    color-mix(in srgb, var(--accent) 22%, transparent),
    transparent
  );
  scale: 1.5;
}

.pulse {
  border: 2px solid var(--accent);
  opacity: 0;
  animation: pulse 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.45s;
}

img {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 calc(var(--u) * 22) calc(var(--u) * 20) #0d14292e);
  animation: bob 5s ease-in-out infinite alternate;
}

@keyframes pulse {
  from {
    opacity: 0.7;
    scale: 0.7;
  }
  to {
    opacity: 0;
    scale: 1.7;
  }
}

@keyframes bob {
  from {
    transform: translateY(calc(var(--u) * -6)) rotate(-1.5deg);
  }
  to {
    transform: translateY(calc(var(--u) * 6)) rotate(1.5deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  img,
  .pulse {
    animation: none;
  }
}
</style>
