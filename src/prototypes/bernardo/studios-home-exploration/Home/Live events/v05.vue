<!-- @studio-id 0hmb9c8t3j3mqwtj -->
<!-- The big screen: one cinema-wide still from a past episode across the whole blue ground, with only its title, length and Watch; the small frames beside choose what plays and fly up into the screen, and the next event is one line above. -->
<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { papers } from '../_kit2/tokens'
import {
  coming,
  lede,
  next,
  recordings,
  title,
  watchLabel,
} from '../_live-events/r2-content'

// The screen opens on episode 18: its still is the brightest and sharpest we have.
const first = Math.max(
  0,
  recordings.findIndex((r) => r.number === 18),
)
// What the caption and the frames say plays, at once; what the screen shows under a still that is still flying in.
const playing = ref(first)
const shown = ref(first)
const flying = ref<number | null>(null)
const shownStill = computed(() => recordings[shown.value]!)
const flyingStill = computed(() =>
  flying.value === null ? null : recordings[flying.value]!,
)

const screen = ref<HTMLElement>()
const fly = ref<HTMLImageElement>()
let turn = 0

// The chosen frame grows out of its place in the strip into the screen, like a slide pushed into a projector.
async function play(i: number, event: MouseEvent) {
  if (i === playing.value) return
  playing.value = i
  const thumb = (event.currentTarget as HTMLElement).querySelector('img')
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still || !thumb || !screen.value) {
    shown.value = i
    return
  }
  const mine = ++turn
  flying.value = i
  await nextTick()
  const s = screen.value.getBoundingClientRect()
  const t = thumb.getBoundingClientRect()
  const motion = fly.value?.animate(
    [
      {
        transform: `translate(${t.left - s.left}px, ${t.top - s.top}px) scale(${t.width / s.width}, ${t.height / s.height})`,
      },
      { transform: 'none' },
    ],
    { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
  await motion?.finished.catch(() => undefined)
  if (mine !== turn) return
  shown.value = i
  flying.value = null
}

const ground = papers.cobalt.sheet
const look = {
  '--le5-pale': papers.cobalt.paper,
  '--le5-dark': papers.cobalt.ink,
  '--le5-gold': papers.butter.sheet,
}
const day = next.date.spoken.split(', ')[1]
</script>

<template>
  <Sheet :ground="ground">
    <div class="le5-grid" :style="look">
      <Title class="le5-head" :title="title" :lede="lede" />

      <p class="le5-next">
        {{ coming }}
        <time :datetime="next.iso">{{ next.weekday }}, {{ day }}</time>
        <span class="le5-dash" aria-hidden="true"> — </span>
        <span class="le5-next-title">{{ next.title }}</span>
      </p>

      <div class="le5-stage">
        <div class="le5-screen-box">
          <figure ref="screen" class="le5-screen">
            <img
              :key="shownStill.number"
              :src="shownStill.cine"
              :alt="recordings[playing]!.cineAlt"
              class="le5-still"
              width="1148"
              height="478"
            />
          </figure>
          <img
            v-if="flyingStill"
            ref="fly"
            :src="flyingStill.cine"
            alt=""
            class="le5-fly"
          />
        </div>

        <div class="le5-under">
          <!-- Both captions share one place, so nothing moves whichever plays. -->
          <div class="le5-captions" aria-live="polite">
            <div
              v-for="(r, i) in recordings"
              :key="r.number"
              class="le5-caption"
              :class="{ 'le5-off': playing !== i }"
              :inert="playing !== i"
              :aria-hidden="playing !== i"
            >
              <p class="le5-meta">Ep. {{ r.number }} · {{ r.length }}</p>
              <h3 class="le5-title">{{ r.title }}</h3>
              <div class="le5-acts">
                <Action
                  class="le5-watch"
                  kind="ghost"
                  :label="watchLabel"
                  :href="r.url"
                />
              </div>
            </div>
          </div>

          <div class="le5-frames" role="group" aria-label="Choose an episode">
            <button
              v-for="(r, i) in recordings"
              :key="r.number"
              type="button"
              class="le5-frame"
              :aria-pressed="playing === i"
              @click="play(i, $event)"
            >
              <img :src="r.still" alt="" class="le5-thumb" />
              <span class="le5-frame-title">{{ r.title }}</span>
              <span class="le5-frame-label"
                >Ep. {{ r.number }} · {{ r.length }}</span
              >
            </button>
          </div>
        </div>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
/* The screen spans the 1216px column: the stills are 1148 and 1150px wide, so it enlarges them by 6% at most. */
.le5-grid {
  display: grid;
  gap: 16px;
  color: #fff;
}

/* The kit's title and lede, in white and pale blue on the blue ground. */
.le5-head :deep(.k2-title) {
  color: #fff;
}

.le5-head :deep(.k2-lede) {
  color: var(--le5-pale);
}

.le5-next {
  margin: 0;
  padding-top: 16px;
  border-top: 1px solid #ffffff3d;
  color: var(--le5-pale);
  font-size: 16px;
  line-height: 24px;
  text-wrap: pretty;
}

/* On a phone "Coming up" and the date share a line; the title follows on its own. */
.le5-next time {
  margin-left: 6px;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
}

.le5-dash {
  display: none;
}

.le5-next-title {
  display: block;
  color: #fff;
}

.le5-stage {
  display: grid;
  gap: 12px;
}

.le5-screen-box {
  position: relative;
}

.le5-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 1148 / 478;
  margin: 0;
  overflow: hidden;
  border-radius: 8px;
  background: var(--le5-dark);
}

.le5-still,
.le5-fly {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.le5-fly {
  position: absolute;
  z-index: 2;
  inset: 0;
  border-radius: 8px;
  transform-origin: 0 0;
}

.le5-under {
  display: grid;
  gap: 20px;
}

.le5-captions {
  display: grid;
}

.le5-caption {
  display: grid;
  grid-area: 1 / 1;
  gap: 6px;
  justify-items: start;
  transition: opacity 0.3s var(--k2-ease);
}

.le5-off {
  visibility: hidden;
  opacity: 0;
}

.le5-meta {
  margin: 0;
  color: var(--le5-pale);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  line-height: 20px;
}

.le5-title {
  max-width: 20em;
  margin: 0;
  color: #fff;
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.12;
  text-wrap: balance;
}

.le5-acts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  margin-top: 8px;
}

/* Watch is a white sheet on the blue: the filled orange stays the page's sign-up. */
.le5-caption :deep(.le5-watch.k2-action) {
  border-radius: 8px;
  background: #fff;
  color: var(--k2-ink);
}

.le5-caption :deep(.le5-watch.k2-action:hover) {
  background: var(--le5-pale);
}

.le5-caption :deep(.k2-action:focus-visible) {
  outline: 2px solid var(--le5-gold);
  outline-offset: 3px;
}

.le5-frames {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  gap: 16px;
}

.le5-frame {
  display: grid;
  gap: 4px;
  justify-items: start;
  min-height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--le5-pale);
  font: inherit;
  cursor: pointer;
}

.le5-thumb {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 6px;
  object-fit: cover;
  transition: transform 0.3s var(--k2-ease);
}

.le5-frame-title {
  max-width: 100%;
  margin-top: 4px;
  font-size: 15px;
  font-weight: 600;
  line-height: 19px;
  text-align: start;
  text-wrap: balance;
}

.le5-frame-label {
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}

.le5-frame[aria-pressed='true'] {
  color: #fff;
}

/* The frame on the screen is ringed in white. */
.le5-frame[aria-pressed='true'] .le5-thumb {
  box-shadow:
    0 0 0 2px var(--le5-dark),
    0 0 0 4px #fff;
}

@media (hover: hover) {
  .le5-frame[aria-pressed='false']:hover .le5-thumb {
    transform: translateY(-3px);
  }
}

.le5-frame:focus-visible {
  outline: 2px solid var(--le5-gold);
  outline-offset: 6px;
}

@container kit-section (min-width: 640px) {
  .le5-grid {
    gap: 32px;
  }

  .le5-next {
    padding-top: 20px;
  }

  /* From here the event is one line: the date in semibold, a dash, the title. */
  .le5-next time {
    margin-left: 10px;
  }

  .le5-dash {
    display: inline;
  }

  .le5-next-title {
    display: inline;
    color: var(--le5-pale);
  }

  .le5-title {
    font-size: 30px;
  }

  .le5-under {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 40px;
    align-items: start;
  }

  .le5-stage {
    gap: 24px;
  }

  .le5-frames {
    grid-template-columns: repeat(2, 184px);
  }
}

@container kit-section (min-width: 1024px) {
  .le5-grid {
    gap: 40px;
  }

  .le5-head :deep(.k2-title) {
    max-width: 15.2em;
    text-wrap: wrap;
  }

  .le5-next {
    padding-top: 24px;
    font-size: 18px;
    line-height: 28px;
  }

  .le5-next time {
    font-size: 22px;
    font-weight: 700;
  }

  .le5-title {
    font-size: 38px;
    letter-spacing: -0.03em;
    line-height: 1.06;
  }

  .le5-frames {
    grid-template-columns: repeat(2, 232px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .le5-caption,
  .le5-thumb {
    transition: none;
  }
}
</style>
