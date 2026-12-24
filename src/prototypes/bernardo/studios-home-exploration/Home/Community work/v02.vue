<!-- @studio-id x0g1gsbj1w7hba0j -->
<!-- Whole width: one game fills a band across the section in its own colors, and a strip of every cover below chooses which. -->
<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { useReducedMotion } from '../_kit/motion'
import { heroChoices } from '../_kit/tokens'
import { useGameCarousel, useSwipe, useWidth } from '../_community-work/carousel'
import { games, place, threadbareUrl } from '../_community-work/games'

const { index, current, go, next, prev, onKey, canPrev, canNext } = useGameCarousel({ wrap: false })
const band = ref<HTMLElement>()
const width = useWidth(band)
const reduced = useReducedMotion()
const { offset, dragging, listeners, swallowClick } = useSwipe(band, {
  next,
  prev,
  atStart: () => !canPrev.value,
  atEnd: () => !canNext.value,
})
const play = heroChoices.find((choice) => choice.id === 'play')!
const teach = heroChoices.find((choice) => choice.id === 'teach')!
const ids = games.map(() => useId())
const panelId = useId()
const tabs = ref<HTMLButtonElement[]>([])

// The cover keeps its own shape (12:7) and grows by whole pixels where it can: 2× on a wide band, 1.5× below.
const size = computed(() => {
  const W = width.value || 1216
  const art = W >= 1180 ? 960 : W >= 1024 ? 720 : Math.min(720, W - (W < 640 ? 40 : 56))
  const pad = W >= 1024 ? 48 : W >= 640 ? 36 : 20
  return { W, art, height: (art * 7) / 12 + pad * 2 }
})

const track = computed(() => ({
  transform: `translateX(${-index.value * size.value.W + offset.value}px)`,
}))

function choose(i: number, focus = false) {
  go(i)
  if (focus) tabs.value[index.value]?.focus()
}

// Arrows, Home and End move along the strip and choose, as tabs do.
function onStripKey(event: KeyboardEvent) {
  if (onKey(event)) tabs.value[index.value]?.focus()
}
</script>

<template>
  <KitSection bleed lines glow="sides" :tints="[play.accent, teach.accent]" :strength="0.32">
    <KitContainer>
      <SectionHeading
        title="Selected work from the"
        highlight="community"
        lede="Threadbare, and the short games learners built inside it."
      />
    </KitContainer>

    <div
      :id="panelId"
      ref="band"
      class="cw2-band"
      :class="{ 'cw2-moving': !dragging && !reduced }"
      :style="{ height: `${size.height}px` }"
      role="tabpanel"
      :aria-labelledby="ids[index]"
      tabindex="0"
      @keydown="onKey"
      v-on="listeners"
      @click.capture="swallowClick"
    >
      <div class="cw2-track" :style="track">
        <div
          v-for="(game, i) in games"
          :key="game.id"
          class="cw2-panel"
          :style="{ width: `${size.W}px`, '--cw2-ground': game.ground }"
          :aria-hidden="i === index ? undefined : 'true'"
        >
          <img
            class="cw2-art"
            :src="game.art"
            :alt="i === index ? game.name : ''"
            :lang="game.lang"
            draggable="false"
            :style="{ width: `${size.art}px`, objectPosition: game.position }"
          />
        </div>
      </div>
    </div>

    <KitContainer>
      <div class="cw2-under">
        <div class="cw2-texts">
          <div
            v-for="(game, i) in games"
            :key="game.id"
            class="cw2-text"
            :class="{ 'cw2-shown': i === index }"
            :aria-hidden="i === index ? undefined : 'true'"
          >
            <p class="cw2-kind">{{ game.kind }}</p>
            <h3 class="cw2-name">
              <span :lang="game.lang">{{ game.name }}</span>
            </h3>
            <p class="cw2-line">{{ game.line }}</p>
            <p class="cw2-credit">
              <UIcon name="i-lucide-users" class="cw2-credit-icon" aria-hidden="true" />
              <span>Made by {{ game.credit }}</span>
            </p>
          </div>
        </div>
        <div class="cw2-controls">
          <span class="cw2-count" aria-hidden="true">{{ place(index) }}</span>
          <UButton
            class="cw2-arrow"
            icon="i-lucide-arrow-left"
            color="neutral"
            variant="outline"
            aria-label="Previous game"
            :disabled="!canPrev"
            @click="prev"
          />
          <UButton
            class="cw2-arrow"
            icon="i-lucide-arrow-right"
            color="neutral"
            variant="outline"
            aria-label="Next game"
            :disabled="!canNext"
            @click="next"
          />
        </div>
      </div>

      <div class="cw2-strip" role="tablist" aria-label="Choose a game" @keydown="onStripKey">
        <button
          v-for="(game, i) in games"
          :id="ids[i]"
          :key="game.id"
          ref="tabs"
          type="button"
          role="tab"
          class="cw2-tab"
          :class="{ 'cw2-on': i === index }"
          :aria-selected="i === index"
          :aria-controls="panelId"
          :tabindex="i === index ? 0 : -1"
          @click="choose(i)"
        >
          <span class="cw2-thumb" :style="{ background: game.ground }">
            <img :src="game.art" alt="" draggable="false" :style="{ objectPosition: game.position }" />
          </span>
          <span class="cw2-tab-name" :lang="game.lang">{{ game.name }}</span>
        </button>
      </div>

      <p class="sr-only" aria-live="polite">
        <span :lang="current.lang">{{ current.name }}</span>, {{ place(index) }}
      </p>
      <SectionActions
        class="cw2-actions"
        :actions="[createAccount, { label: 'Play Threadbare', kind: 'secondary', href: threadbareUrl }]"
      />
    </KitContainer>
  </KitSection>
</template>

<style scoped>
.cw2-band {
  position: relative;
  margin-top: 40px;
  overflow: hidden;
  cursor: grab;
  outline: none;
  touch-action: pan-y;
  user-select: none;
}

.cw2-band:active {
  cursor: grabbing;
}

.cw2-band:focus-visible::after {
  position: absolute;
  inset: 4px;
  border: 3px solid #be123c;
  border-radius: var(--kit-radius-md);
  content: '';
  pointer-events: none;
}

.cw2-track {
  display: flex;
  height: 100%;
}

.cw2-moving .cw2-track {
  transition: transform 560ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

/* The game's own ground runs across the whole band, a little lighter where the cover stands. */
.cw2-panel {
  position: relative;
  background: radial-gradient(
    ellipse 60% 80% at center,
    color-mix(in srgb, #fff 30%, var(--cw2-ground)),
    var(--cw2-ground) 75%
  );
  display: grid;
  flex: none;
  place-items: center;
  height: 100%;
  overflow: hidden;
}

.cw2-art {
  position: relative;
  display: block;
  aspect-ratio: 12 / 7;
  object-fit: cover;
  border-radius: var(--kit-radius-md);
  box-shadow:
    0 0 0 3px #ffffffb3,
    0 1px 2px #0f172a1f,
    0 24px 48px -24px #0f172a59;
  image-rendering: pixelated;
  pointer-events: none;
}

.cw2-under {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 28px;
}

.cw2-texts {
  display: grid;
  max-width: 720px;
}

.cw2-text {
  grid-area: 1 / 1;
  visibility: hidden;
  opacity: 0;
}

.cw2-text.cw2-shown {
  visibility: visible;
  opacity: 1;
  transition: opacity 360ms ease;
}

.cw2-kind {
  margin: 0;
  color: #be123c;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.cw2-name {
  margin: 6px 0 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.cw2-line {
  margin: 8px 0 0;
  font-size: 16px;
  line-height: 1.5;
}

.cw2-credit {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 10px 0 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 20px;
}

.cw2-credit-icon {
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 2px;
}

.cw2-controls {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
}

.cw2-count {
  margin-right: auto;
  color: var(--kit-muted);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.cw2-arrow {
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
}

.cw2-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin-top: 28px;
}

.cw2-tab {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--kit-muted);
  text-align: start;
  cursor: pointer;
  outline: none;
}

.cw2-thumb {
  display: block;
  overflow: hidden;
  aspect-ratio: 12 / 7;
  border-radius: var(--kit-radius-sm);
  box-shadow: 0 0 0 1px #0f172a1a;
  transition: transform 200ms ease;
}

.cw2-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
}

.cw2-tab:hover .cw2-thumb {
  transform: translateY(-2px);
}

.cw2-on .cw2-thumb {
  box-shadow:
    0 0 0 3px #fff,
    0 0 0 5px #be123c;
}

.cw2-tab:focus-visible .cw2-thumb {
  box-shadow:
    0 0 0 3px #fff,
    0 0 0 6px #1d4ed8;
}

.cw2-on .cw2-tab-name {
  color: var(--kit-ink);
  font-weight: 600;
}

/* On a phone the names would be cut to a word; the tab keeps its name for screen readers only. */
.cw2-tab-name {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.cw2-actions {
  margin-top: 40px;
}

@container kit-section (max-width: 639px) {
  .cw2-thumb {
    min-height: 44px;
  }
}

@container kit-section (min-width: 640px) {
  .cw2-band {
    margin-top: 48px;
  }

  .cw2-under {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: 32px;
  }

  .cw2-count {
    margin-right: 8px;
  }

  .cw2-name {
    font-size: 30px;
  }

  .cw2-strip {
    gap: 20px 16px;
  }

  .cw2-tab-name {
    position: static;
    display: -webkit-box;
    width: auto;
    height: auto;
    overflow: hidden;
    clip-path: none;
    font-size: 13px;
    line-height: 18px;
    white-space: normal;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
}

@container kit-section (min-width: 1024px) {
  .cw2-strip {
    grid-template-columns: repeat(8, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .cw2-text.cw2-shown,
  .cw2-thumb {
    transition: none;
  }
}
</style>
