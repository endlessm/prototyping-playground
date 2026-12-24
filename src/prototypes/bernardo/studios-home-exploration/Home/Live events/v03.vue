<!-- @studio-id k0ahgq5whbbxj481 -->
<!-- The next Loom Lounge as one big poster, with its date in huge type and the four kinds of episode as its line-up; past episodes run in a strip below. -->
<script setup lang="ts">
import KitAction from '../_kit/KitAction.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { heroChoices } from '../_kit/tokens'
import LoungeScene from '../_live-events/LoungeScene.vue'
import {
  formatById,
  formats,
  highlight,
  kicker,
  lede,
  next,
  past,
  series,
  title,
} from '../_live-events/events'

const play = heroChoices.find((choice) => choice.id === 'play')!
const learn = heroChoices.find((choice) => choice.id === 'learn')!
const nextFormat = formatById(next.format)
const longMonth = new Date(`${next.date.month} 1, 2000`).toLocaleString(
  'en-US',
  { month: 'long' },
)
const weekday = next.date.spoken.split(',')[0]
</script>

<template>
  <KitSection
    lines
    glow="sides"
    :tints="[play.accent, learn.accent]"
    :strength="0.35"
  >
    <SectionHeading
      :eyebrow="series.name"
      :title="title"
      :highlight="highlight"
      :lede="lede"
    />

    <article class="le3-poster" aria-labelledby="le3-poster-title">
      <div class="le3-top">
        <span class="le3-live">
          <span class="le3-dot" aria-hidden="true" />
          Next live
        </span>
        <span class="le3-series">{{ series.name }} · {{ next.where }}</span>
      </div>

      <div class="le3-main">
        <div class="le3-words">
          <p class="le3-date">
            <span class="sr-only">{{ next.date.spoken }}</span>
            <span aria-hidden="true" class="le3-weekday">{{ weekday }}</span>
            <span aria-hidden="true" class="le3-big"
              >{{ next.date.month }} {{ next.date.day }}</span
            >
          </p>
          <h3 id="le3-poster-title" class="le3-title">{{ next.title }}</h3>
          <p class="le3-meta">
            <span class="le3-chip" :style="{ color: nextFormat.ink }">
              <UIcon :name="nextFormat.icon" class="size-4" />
              {{ nextFormat.label }}
            </span>
            <span
              >{{ longMonth }} {{ next.date.day }}, {{ next.date.year }}</span
            >
          </p>
          <div class="le3-cta">
            <KitAction
              label="See it on YouTube"
              :href="series.streams"
              kind="secondary"
            />
          </div>
        </div>

        <div class="le3-screen">
          <LoungeScene fill />
        </div>
      </div>

      <ul class="le3-lineup" aria-label="Four kinds of episode">
        <li v-for="format in formats" :key="format.id" class="le3-act">
          <UIcon
            :name="format.icon"
            class="le3-act-icon"
            :style="{ color: format.ink }"
          />
          <span class="le3-act-name">{{ format.plural }}</span>
        </li>
      </ul>
    </article>

    <h3 class="le3-strip-title">Past episodes</h3>
    <ul class="le3-strip">
      <li v-for="episode in past" :key="episode.number">
        <a class="le3-card" :href="episode.url" target="_blank" rel="noopener">
          <img class="le3-cover" :src="episode.art" :alt="episode.alt" />
          <span class="le3-card-body">
            <span class="le3-kicker">{{ kicker(episode) }}</span>
            <span class="le3-card-title">{{ episode.title }}</span>
            <span class="le3-go">
              Watch the stream
              <UIcon name="i-lucide-arrow-up-right" class="size-4" />
            </span>
          </span>
        </a>
      </li>
      <li class="le3-all-item">
        <a
          class="le3-card le3-all"
          :href="series.streams"
          target="_blank"
          rel="noopener"
        >
          <UIcon name="i-lucide-tv" class="le3-all-icon" />
          <span class="le3-card-title">Every past stream</span>
          <span class="le3-kicker">{{ series.line }}</span>
          <span class="le3-go">
            Open the channel
            <UIcon name="i-lucide-arrow-up-right" class="size-4" />
          </span>
        </a>
      </li>
    </ul>

    <div class="le3-actions">
      <SectionActions :actions="[createAccount]" />
    </div>
  </KitSection>
</template>

<style scoped>
.le3-poster {
  container: le3-poster / inline-size;
  position: relative;
  display: flex;
  flex-direction: column;
  margin-top: 40px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, #ff2056 26%, transparent);
  border-radius: var(--kit-radius-xl);
  background-color: #fff5f6;
  background-image:
    linear-gradient(to right, #ff20560f 1px, transparent 1px),
    linear-gradient(to bottom, #ff20560f 1px, transparent 1px);
  background-size: 28px 28px;
  box-shadow: 0 24px 60px -40px #c7003666;
}

.le3-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 18px 20px;
  border-bottom: 1px solid color-mix(in srgb, #ff2056 20%, transparent);
}

.le3-live {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: #c70036;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
}

.le3-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #fff;
  animation: le3-pulse 1.6s ease-in-out infinite;
  animation-play-state: var(--kit-play, running);
}

@keyframes le3-pulse {
  50% {
    opacity: 0.35;
    transform: scale(0.7);
  }
}

.le3-series {
  color: #9f1239;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.le3-main {
  display: grid;
  gap: 24px;
  padding: 24px 20px;
}

.le3-words {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.le3-date {
  display: flex;
  flex-direction: column;
  margin: 0;
  color: #9f1239;
}

.le3-weekday {
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
}

.le3-big {
  font-family: var(--font-heading);
  font-size: 22cqw;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.95;
}

.le3-title {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.15;
  text-wrap: balance;
}

.le3-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin: 0;
  color: #57534e;
  font-size: 15px;
  line-height: 22px;
}

.le3-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.le3-cta {
  display: flex;
  margin-top: 4px;
}

.le3-cta :deep(a) {
  min-height: 44px;
  background: #fff;
}

.le3-screen {
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border: 1px solid color-mix(in srgb, #ff2056 22%, transparent);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  box-shadow: 0 18px 40px -26px #0f172a55;
}

.le3-lineup {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0;
  padding: 0;
  border-top: 1px solid color-mix(in srgb, #ff2056 20%, transparent);
  list-style: none;
}

.le3-act {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 64px;
  padding: 12px 20px;
  border-color: color-mix(in srgb, #ff2056 20%, transparent);
}

.le3-act:nth-child(odd) {
  border-right: 1px solid color-mix(in srgb, #ff2056 20%, transparent);
}

.le3-act:nth-child(-n + 2) {
  border-bottom: 1px solid color-mix(in srgb, #ff2056 20%, transparent);
}

.le3-act-icon {
  flex: none;
  width: 22px;
  height: 22px;
}

.le3-act-name {
  color: var(--kit-ink);
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
}

.le3-strip-title {
  margin: 48px 0 16px;
  color: var(--kit-ink);
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
}

.le3-strip {
  display: grid;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.le3-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  color: var(--kit-text);
  text-decoration: none;
  transition:
    translate 0.2s ease,
    box-shadow 0.2s ease;
}

.le3-card:hover {
  translate: 0 -3px;
  box-shadow: 0 18px 40px -22px #0f172a4d;
}

.le3-card:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 3px;
}

.le3-cover {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-bottom: 1px solid var(--kit-line-strong);
}

.le3-card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  padding: 18px 20px 20px;
}

.le3-kicker {
  color: var(--kit-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.le3-card-title {
  color: var(--kit-ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.35;
  text-wrap: balance;
}

.le3-go {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 4px;
  color: var(--kit-action);
  font-size: 15px;
  font-weight: 600;
}

.le3-all {
  justify-content: center;
  gap: 10px;
  padding: 24px;
  background: #f8fafc;
}

.le3-all .le3-go {
  margin-top: 4px;
}

.le3-all-icon {
  width: 30px;
  height: 30px;
  color: #c70036;
}

.le3-actions {
  margin-top: 40px;
}

@container kit-section (max-width: 639px) {
  .le3-actions :deep(.kit-actions > *) {
    min-height: 44px;
  }

  .le3-cta :deep(a) {
    flex: 1;
    justify-content: center;
  }
}

@container kit-section (min-width: 640px) {
  .le3-strip {
    grid-template-columns: 1fr 1fr;
  }

  .le3-all-item {
    grid-column: 1 / -1;
  }

  .le3-all {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 6px 18px;
  }

  .le3-all .le3-kicker {
    grid-column: 2;
  }

  .le3-all .le3-card-title {
    grid-column: 2;
    grid-row: 1;
  }

  .le3-all-icon {
    grid-row: 1 / span 2;
  }

  .le3-all .le3-go {
    grid-column: 3;
    grid-row: 1 / span 2;
    margin: 0;
  }
}

@container kit-section (min-width: 1024px) {
  .le3-strip {
    grid-template-columns: 1fr 1fr 0.8fr;
  }

  .le3-all-item {
    grid-column: auto;
  }

  .le3-all {
    display: flex;
    align-items: flex-start;
  }
}

@container le3-poster (min-width: 760px) {
  .le3-top {
    padding: 20px 32px;
  }

  .le3-main {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: 40px;
    padding: 40px 32px;
  }

  .le3-big {
    font-size: min(150px, 12.5cqw);
  }

  .le3-title {
    font-size: 30px;
  }

  .le3-lineup {
    grid-template-columns: repeat(4, 1fr);
  }

  .le3-act {
    justify-content: center;
    padding: 18px 16px;
    border-bottom: 0 !important;
  }

  .le3-act:not(:last-child) {
    border-right: 1px solid color-mix(in srgb, #ff2056 20%, transparent);
  }

  .le3-act-name {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .le3-dot {
    animation: none;
  }

  .le3-card {
    transition: none;
  }

  .le3-card:hover {
    translate: none;
  }
}
</style>
