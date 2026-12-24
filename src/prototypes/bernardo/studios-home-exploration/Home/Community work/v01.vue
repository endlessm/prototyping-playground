<!-- @studio-id jz4xq52924cmxmnx -->
<!-- Large center: one cover large in the middle, its neighbors cropped by the section's sides, the maker credited under it. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { useReducedMotion } from '../_kit/motion'
import { heroChoices } from '../_kit/tokens'
import { useGameCarousel, useSwipe, useWidth } from '../_community-work/carousel'
import { games, place, threadbareUrl } from '../_community-work/games'

const { index, go, next, prev, onKey } = useGameCarousel({ wrap: true })
const stage = ref<HTMLElement>()
const width = useWidth(stage)
const reduced = useReducedMotion()
const { offset, dragging, listeners, swallowClick } = useSwipe(stage, { next, prev })
const play = heroChoices.find((choice) => choice.id === 'play')!
const teach = heroChoices.find((choice) => choice.id === 'teach')!

// From 1024px the neighbours show beside the centre, cropped by the section's edge but wide enough that their
// characters stay whole. Below, one cover fills the column and the others wait just past the edge.
const layout = computed(() => {
  const W = width.value || 1216
  const wide = W >= 1024
  const gutter = W < 640 ? 20 : 28
  const card = wide ? (W >= 1360 ? 720 : W >= 1180 ? 600 : 480) : Math.min(720, W - gutter * 2)
  const side = wide ? card * 0.6 : card
  const gap = wide ? 32 : 24
  const first = wide ? card / 2 + gap + side / 2 : (W + card) / 2 + gap
  return { W, wide, card, height: (card * 7) / 12, side, first, step: side + gap }
})

// How far a game is from the current one, the short way round, with the drag added.
function distance(i: number) {
  const n = games.length
  let d = (i - index.value + n) % n
  if (d > n / 2) d -= n
  return d - offset.value / layout.value.first
}

function slideStyle(i: number) {
  const L = layout.value
  const d = distance(i)
  const a = Math.min(Math.abs(d), 1)
  const x = Math.sign(d) * (a * L.first + Math.max(Math.abs(d) - 1, 0) * L.step)
  const scale = 1 - a * (1 - L.side / L.card)
  return {
    width: `${L.card}px`,
    height: `${L.height}px`,
    transform: `translateX(${L.W / 2 - L.card / 2 + x}px) scale(${scale})`,
    background: games[i]!.ground,
    zIndex: 10 - Math.round(Math.abs(d) * 2),
    visibility: Math.abs(d) > 2.2 ? ('hidden' as const) : undefined,
  }
}

// A neighbour's art slides toward the centre inside its frame only as far as it takes to keep every character and
// prop clear of the section's edge, so what the edge hides is ground. At the centre it sits where it belongs.
function artStyle(i: number) {
  const L = layout.value
  const game = games[i]!
  const d = distance(i)
  const a = Math.min(Math.abs(d), 1)
  const base = { objectPosition: game.position }
  if (!L.wide || a === 0) return base
  const left = L.W / 2 + Math.sign(d) * L.first - L.side / 2
  const margin = 16
  const [from, to] = [left + game.keep[0] * L.side, left + game.keep[1] * L.side]
  const shift = from < margin ? margin - from : to > L.W - margin ? L.W - margin - to : 0
  return { ...base, transform: `translateX(${(a * shift) / (L.side / L.card)}px)` }
}

function veil(i: number) {
  return { opacity: Math.min(Math.abs(distance(i)), 1) * 0.3 }
}

function choose(i: number) {
  if (i !== index.value) go(i)
}
</script>

<template>
  <KitSection bleed lines glow="sides" :tints="[play.accent, teach.accent]" :strength="0.32">
    <KitContainer>
      <SectionHeading
        align="center"
        title="Selected work from the"
        highlight="community"
        lede="Threadbare, and the short games learners built inside it."
      />
    </KitContainer>

    <div
      ref="stage"
      class="cw1-stage"
      :class="{ 'cw1-moving': !dragging && !reduced }"
      :style="{ height: `${layout.height}px` }"
      role="region"
      aria-roledescription="carousel"
      aria-label="Games by the community"
      tabindex="0"
      @keydown="onKey"
      v-on="listeners"
      @click.capture="swallowClick"
    >
      <div
        v-for="(game, i) in games"
        :key="game.id"
        class="cw1-slide"
        :class="{ 'cw1-current': i === index }"
        role="group"
        aria-roledescription="slide"
        :aria-label="place(i)"
        :aria-hidden="i === index ? undefined : 'true'"
        :style="slideStyle(i)"
        @click="choose(i)"
      >
        <img
          class="cw1-art"
          :src="game.art"
          :alt="i === index ? game.name : ''"
          :lang="game.lang"
          draggable="false"
          :style="artStyle(i)"
        />
        <span class="cw1-veil" aria-hidden="true" :style="veil(i)" />
      </div>
    </div>

    <KitContainer>
      <div class="cw1-caption" :style="{ maxWidth: `${layout.card}px` }">
        <div class="cw1-texts">
          <div
            v-for="(game, i) in games"
            :key="game.id"
            class="cw1-text"
            :class="{ 'cw1-shown': i === index }"
            :aria-hidden="i === index ? undefined : 'true'"
          >
            <p class="cw1-kind">{{ game.kind }}</p>
            <h3 class="cw1-name">
              <span :lang="game.lang">{{ game.name }}</span>
            </h3>
            <p class="cw1-line">{{ game.line }}</p>
            <p class="cw1-credit">
              <UIcon name="i-lucide-users" class="cw1-credit-icon" aria-hidden="true" />
              <span>Made by {{ game.credit }}</span>
            </p>
          </div>
        </div>
        <div class="cw1-controls">
          <span class="cw1-count" aria-hidden="true">{{ place(index) }}</span>
          <UButton
            class="cw1-arrow"
            icon="i-lucide-arrow-left"
            color="neutral"
            variant="outline"
            aria-label="Previous game"
            @click="prev"
          />
          <UButton
            class="cw1-arrow"
            icon="i-lucide-arrow-right"
            color="neutral"
            variant="outline"
            aria-label="Next game"
            @click="next"
          />
        </div>
      </div>
      <p class="sr-only" aria-live="polite">
        <span :lang="games[index]!.lang">{{ games[index]!.name }}</span>, {{ place(index) }}
      </p>
      <SectionActions
        class="cw1-actions"
        align="center"
        :actions="[createAccount, { label: 'Play Threadbare', kind: 'secondary', href: threadbareUrl }]"
      />
    </KitContainer>
  </KitSection>
</template>

<style scoped>
.cw1-stage {
  position: relative;
  margin-top: 40px;
  overflow: hidden;
  cursor: grab;
  outline: none;
  touch-action: pan-y;
  user-select: none;
}

.cw1-stage:active {
  cursor: grabbing;
}

.cw1-slide {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  border-radius: var(--kit-radius-lg);
  box-shadow:
    0 1px 2px #0f172a14,
    0 18px 40px -18px #0f172a40;
  transform-origin: center;
}

.cw1-slide:not(.cw1-current) {
  cursor: pointer;
}

.cw1-moving .cw1-slide,
.cw1-moving .cw1-art,
.cw1-moving .cw1-veil {
  transition:
    transform 520ms cubic-bezier(0.2, 0.7, 0.2, 1),
    opacity 520ms ease;
}

.cw1-art {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
  pointer-events: none;
}

.cw1-veil {
  position: absolute;
  inset: 0;
  background: #fff;
  pointer-events: none;
}

.cw1-stage:focus-visible .cw1-current {
  outline: 3px solid #be123c;
  outline-offset: 4px;
}

.cw1-stage:focus-visible {
  overflow: visible;
}

.cw1-caption {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 28px auto 0;
}

.cw1-texts {
  display: grid;
}

.cw1-text {
  grid-area: 1 / 1;
  visibility: hidden;
  opacity: 0;
}

.cw1-text.cw1-shown {
  visibility: visible;
  opacity: 1;
  transition: opacity 360ms ease;
}

.cw1-kind {
  margin: 0;
  color: #be123c;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.cw1-name {
  margin: 6px 0 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.cw1-line {
  margin: 8px 0 0;
  color: var(--kit-text);
  font-size: 16px;
  line-height: 1.5;
}

.cw1-credit {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 10px 0 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 20px;
}

.cw1-credit-icon {
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 2px;
}

.cw1-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cw1-count {
  margin-right: auto;
  color: var(--kit-muted);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.cw1-arrow {
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
}

.cw1-actions {
  margin-top: 40px;
}

@container kit-section (min-width: 640px) {
  .cw1-caption {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: 32px;
  }

  .cw1-count {
    margin-right: 8px;
  }

  .cw1-name {
    font-size: 28px;
  }

  .cw1-stage {
    margin-top: 48px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cw1-text.cw1-shown {
    transition: none;
  }
}
</style>
