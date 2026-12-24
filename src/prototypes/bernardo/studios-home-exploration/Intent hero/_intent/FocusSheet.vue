<script setup lang="ts">
import OfferDetail from './OfferDetail.vue'
import type { Offer } from './offers'

const props = defineProps<{
  offer: Offer | null
  back: string
  calm?: boolean
  // Where the offer's card sits in the scene right now, or null when it is gone.
  from: (id: string) => DOMRect | null
}>()
const emit = defineEmits<{ close: []; returned: [id: string] }>()

// The sheet grows out of the card that was picked and shrinks back into it, so it reads as that card coming forward.
function fly(element: Element, forward: boolean, done: () => void) {
  const sheet = element as HTMLElement
  const origin = props.calm ? null : props.from(sheet.dataset.id!)
  const box = sheet.getBoundingClientRect()
  const away = origin
    ? {
        transform: `translate(${origin.left + origin.width / 2 - box.left - box.width / 2}px, ${
          origin.top + origin.height / 2 - box.top - box.height / 2
        }px) scale(${origin.width / box.width})`,
        opacity: 0.5,
      }
    : { transform: 'scale(0.94)', opacity: 0 }
  const here = { transform: 'none', opacity: 1 }
  const animation = sheet.animate(forward ? [away, here] : [here, away], {
    duration: props.calm ? 1 : forward ? 680 : 380,
    easing: forward
      ? 'cubic-bezier(0.22, 1.16, 0.36, 1)'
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
      class="forward"
      :class="offer.cover ? 'picture' : 'piece'"
      :data-id="offer.id"
      :style="{ '--accent': offer.accent }"
    >
      <div class="media">
        <img
          :src="offer.art"
          alt=""
          draggable="false"
          :style="{ objectPosition: offer.artPosition }"
        />
      </div>
      <OfferDetail
        class="words"
        compact
        :offer="offer"
        :back="back"
        @close="emit('close')"
      />
    </div>
  </Transition>
</template>

<style scoped>
.forward {
  position: absolute;
  z-index: 30;
  top: 50%;
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 26);
  background: #fffffff7;
  box-shadow:
    0 calc(var(--u) * 30) calc(var(--u) * 70) #0f172a24,
    0 calc(var(--u) * 4) calc(var(--u) * 12) #0f172a0f;
  translate: 0 -50%;
}

.piece {
  left: calc(var(--u) * 566);
  display: grid;
  grid-template-columns: calc(var(--u) * 176) minmax(0, 1fr);
  align-items: center;
  gap: calc(var(--u) * 8);
  width: calc(var(--u) * 574);
  padding: calc(var(--u) * 28) calc(var(--u) * 28) calc(var(--u) * 28) 0;
}

.piece .media {
  margin-left: calc(var(--u) * -46);
}

.piece .media img {
  display: block;
  width: calc(var(--u) * 216);
  height: calc(var(--u) * 216);
  object-fit: contain;
  filter: drop-shadow(0 calc(var(--u) * 20) calc(var(--u) * 18) #0d14292e);
  animation: bob 5s ease-in-out infinite alternate;
}

.picture {
  left: calc(var(--u) * 600);
  width: calc(var(--u) * 500);
  overflow: hidden;
}

.picture .media img {
  display: block;
  width: 100%;
  height: calc(var(--u) * 232);
  object-fit: cover;
}

.picture .words {
  padding: calc(var(--u) * 20) calc(var(--u) * 26) calc(var(--u) * 24);
}

@keyframes bob {
  from {
    transform: translateY(calc(var(--u) * -6)) rotate(-2deg);
  }
  to {
    transform: translateY(calc(var(--u) * 6)) rotate(2deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .piece .media img {
    animation: none;
  }
}
</style>
