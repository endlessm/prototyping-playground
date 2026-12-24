<script setup lang="ts">
import OfferDetail from '../../Intent hero/_intent/OfferDetail.vue'
import type { Offer } from '../../Intent hero/_intent/offers'

export type Motion = 'lift' | 'flip' | 'deal' | 'unfold' | 'popout'

const props = defineProps<{
  offer: Offer | null
  back: string
  motion: Motion
  calm?: boolean
  // Where the offer's card sits in the scene right now, or null when it is gone.
  from: (id: string) => DOMRect | null
}>()
const emit = defineEmits<{ close: []; returned: [id: string] }>()

// The offset and scale that put the tall card over the small one that was picked.
function origin(sheet: HTMLElement) {
  const from = props.calm ? null : props.from(sheet.dataset.id!)
  if (!from) return null
  const box = sheet.getBoundingClientRect()
  return {
    x: from.left + from.width / 2 - box.left - box.width / 2,
    y: from.top + from.height / 2 - box.top - box.height / 2,
    s: from.width / box.width,
  }
}

const spring = 'cubic-bezier(0.22, 1.16, 0.36, 1)'
const settle = 'cubic-bezier(0.22, 1, 0.36, 1)'
const away = 'cubic-bezier(0.5, 0, 0.2, 1)'

function play(element: Element, forward: boolean, done: () => void) {
  const sheet = element as HTMLElement
  if (props.calm) {
    sheet
      .animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 160,
        direction: forward ? 'normal' : 'reverse',
        fill: 'both',
      })
      .finished.then(done, done)
    return
  }
  const o = origin(sheet)
  const at = o
    ? `translate(${o.x}px, ${o.y}px) scale(${o.s})`
    : 'translateY(24px) scale(0.9)'
  const face = sheet.querySelector<HTMLElement>('.face')
  const radius = face ? parseFloat(getComputedStyle(face).borderTopLeftRadius) || 0 : 0
  let animation: Animation

  if (props.motion === 'lift') {
    animation = sheet.animate(
      forward
        ? [{ transform: at, opacity: 0.4 }, { transform: 'none', opacity: 1 }]
        : [{ transform: 'none', opacity: 1 }, { transform: at, opacity: 0.3 }],
      { duration: forward ? 680 : 380, easing: forward ? spring : away, fill: 'both' },
    )
  } else if (props.motion === 'flip') {
    const turned = o
      ? `perspective(1400px) translate(${o.x}px, ${o.y}px) scale(${o.s}) rotateY(180deg)`
      : 'perspective(1400px) rotateY(180deg) scale(0.9)'
    const half = o
      ? `perspective(1400px) translate(${o.x / 2}px, ${o.y / 2}px) scale(${(o.s + 1) / 2}) rotateY(90deg)`
      : 'perspective(1400px) rotateY(90deg)'
    const frames = [
      { transform: turned, opacity: 0.6 },
      { transform: half, opacity: 1, offset: 0.5 },
      { transform: 'perspective(1400px) rotateY(0deg)', opacity: 1 },
    ]
    animation = sheet.animate(forward ? frames : [...frames].reverse(), {
      duration: forward ? 900 : 520,
      easing: forward ? settle : away,
      fill: 'both',
    })
  } else if (props.motion === 'deal') {
    animation = sheet.animate(
      forward
        ? [
            { transform: 'translate(-30%, -125%) rotate(-16deg)', opacity: 0 },
            { transform: 'translate(0, 3%) rotate(2.5deg)', opacity: 1, offset: 0.7 },
            { transform: 'none', opacity: 1 },
          ]
        : [
            { transform: 'none', opacity: 1 },
            { transform: 'translate(18%, 70%) rotate(10deg)', opacity: 0 },
          ],
      { duration: forward ? 760 : 420, easing: forward ? settle : away, fill: 'both' },
    )
  } else if (props.motion === 'unfold') {
    const shut = `inset(0 0 58% 0 round ${radius}px)`
    const open = `inset(0 0 0% 0 round ${radius}px)`
    const frames = [
      { transform: at, clipPath: shut, opacity: 0.5 },
      { transform: 'none', clipPath: shut, opacity: 1, offset: 0.42 },
      { transform: 'none', clipPath: open, opacity: 1 },
    ]
    animation = sheet.animate(forward ? frames : [...frames].reverse(), {
      duration: forward ? 980 : 520,
      easing: forward ? settle : away,
      fill: 'both',
    })
  } else {
    // Pop out: the sleeve rises from below, then the piece jumps out over its top edge.
    animation = sheet.animate(
      forward
        ? [
            { transform: 'translateY(115%)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ]
        : [
            { transform: 'none', opacity: 1 },
            { transform: 'translateY(115%)', opacity: 0 },
          ],
      { duration: forward ? 620 : 400, easing: forward ? settle : away, fill: 'both' },
    )
    const art = sheet.querySelector<HTMLElement>('.media img')
    art?.animate(
      forward
        ? [
            { transform: 'translateY(55%) scale(0.35)', opacity: 0 },
            { transform: 'translateY(-8%) scale(1.08)', opacity: 1, offset: 0.7 },
            { transform: 'none', opacity: 1 },
          ]
        : [
            { transform: 'none', opacity: 1 },
            { transform: 'translateY(55%) scale(0.35)', opacity: 0 },
          ],
      {
        duration: forward ? 640 : 220,
        delay: forward ? 300 : 0,
        easing: forward ? spring : away,
        fill: 'both',
      },
    )
  }
  animation.finished.then(done, done)
}
</script>

<template>
  <Transition
    :css="false"
    @enter="(element, done) => play(element, true, done)"
    @leave="(element, done) => play(element, false, done)"
    @after-leave="(element) => emit('returned', (element as HTMLElement).dataset.id!)"
  >
    <div
      v-if="offer"
      :key="offer.id"
      class="sheet"
      :class="[motion, offer.cover ? 'picture' : 'piece']"
      :data-id="offer.id"
      :style="{ '--accent': offer.accent }"
    >
      <div class="face">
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
      <div v-if="motion === 'flip'" class="reverse" aria-hidden="true">
        <img :src="offer.art" alt="" draggable="false" />
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.sheet {
  position: absolute;
  z-index: 30;
  top: 50%;
  left: calc(var(--u) * 730);
  width: calc(var(--u) * 340);
  translate: 0 -50%;
}

.face,
.reverse {
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 26);
  background: #fffffffa;
  box-shadow:
    0 calc(var(--u) * 30) calc(var(--u) * 70) #0f172a24,
    0 calc(var(--u) * 4) calc(var(--u) * 12) #0f172a0f;
}

.face {
  overflow: hidden;
}

.media {
  display: grid;
  place-items: center;
  height: calc(var(--u) * 230);
  background: linear-gradient(
    160deg,
    color-mix(in srgb, var(--accent) 22%, #fff),
    color-mix(in srgb, var(--accent) 6%, #fff)
  );
}

.piece .media img {
  width: calc(var(--u) * 200);
  height: calc(var(--u) * 200);
  object-fit: contain;
  filter: drop-shadow(0 calc(var(--u) * 18) calc(var(--u) * 16) #0d14292e);
  animation: bob 5s ease-in-out infinite alternate;
}

.picture .media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.words {
  padding: calc(var(--u) * 20) calc(var(--u) * 24) calc(var(--u) * 24);
}

/* Flip: the card's back is a clay tile; the front faces you once it has turned. */
.flip {
  transform-style: preserve-3d;
}

.flip .face,
.flip .reverse {
  backface-visibility: hidden;
}

.reverse {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: linear-gradient(
    160deg,
    var(--accent),
    color-mix(in srgb, var(--accent) 60%, #0f172a)
  );
  transform: rotateY(180deg);
}

.reverse img {
  width: 62%;
  object-fit: contain;
}

.picture .reverse img {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
  opacity: 0.85;
}

/* Pop out: a shorter sleeve, the piece standing over its top edge. */
.popout .face {
  overflow: visible;
}

.popout.piece .media {
  position: relative;
  height: calc(var(--u) * 140);
  border-radius: calc(var(--u) * 26) calc(var(--u) * 26) 0 0;
}

.popout.piece .media img {
  position: absolute;
  bottom: calc(var(--u) * 6);
  left: 50%;
  margin-left: calc(var(--u) * -120);
  left: 50%;
  margin-left: calc(var(--u) * -120);
  width: calc(var(--u) * 240);
  height: calc(var(--u) * 240);
  animation: none;
}

.popout.picture .media {
  border-radius: calc(var(--u) * 26) calc(var(--u) * 26) 0 0;
  overflow: hidden;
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
