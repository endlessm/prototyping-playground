<!-- @studio-id cwp7r35v8f07cwc1 -->
<!-- The heading stays put on the left while staggered cards pass on the right: the next Loom Lounge, past episodes and an open invitation. -->
<script setup lang="ts">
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
const nextFormat = formatById(next.format)
const actions = [
  createAccount,
  {
    label: 'Watch on YouTube',
    kind: 'secondary' as const,
    href: series.streams,
  },
]
</script>

<template>
  <KitSection
    lines
    glow="right"
    :tints="[play.accent, formats[1]!.color]"
    :strength="0.4"
  >
    <div class="le1-layout">
      <div class="le1-intro">
        <SectionHeading
          :eyebrow="series.name"
          :title="title"
          :highlight="highlight"
          :lede="lede"
        />
        <ul class="le1-formats" aria-label="Four kinds of episode">
          <li v-for="format in formats" :key="format.id" class="le1-format">
            <span
              class="le1-format-icon"
              :style="{ background: format.soft, color: format.ink }"
            >
              <UIcon :name="format.icon" class="size-5" />
            </span>
            <span class="le1-format-text">
              <span class="le1-format-name">{{ format.plural }}</span>
              <span class="le1-format-line">{{ format.line }}</span>
            </span>
          </li>
        </ul>
        <div class="le1-actions">
          <SectionActions :actions="actions" />
        </div>
      </div>

      <div class="le1-cards">
        <div class="le1-column">
          <a
            class="le1-card le1-next"
            :href="series.streams"
            target="_blank"
            rel="noopener"
          >
            <LoungeScene class="le1-scene" :height="200" />
            <span class="le1-body">
              <span class="le1-live">
                <span class="le1-dot" aria-hidden="true" />
                Next live
              </span>
              <span class="le1-date">
                <span class="sr-only">{{ next.date.spoken }}</span>
                <span aria-hidden="true"
                  >{{ next.date.weekday }}, {{ next.date.month }}
                  {{ next.date.day }}</span
                >
              </span>
              <span class="le1-title">{{ next.title }}</span>
              <span class="le1-meta">
                <span
                  class="le1-chip"
                  :style="{
                    background: nextFormat.soft,
                    color: nextFormat.ink,
                  }"
                >
                  <UIcon :name="nextFormat.icon" class="size-4" />
                  {{ nextFormat.label }}
                </span>
                <span>{{ next.where }}</span>
              </span>
              <span class="le1-go">
                See it on YouTube
                <UIcon name="i-lucide-arrow-up-right" class="size-4" />
              </span>
            </span>
          </a>

          <a
            class="le1-card le1-invite"
            :href="series.streams"
            target="_blank"
            rel="noopener"
          >
            <UIcon name="i-lucide-messages-square" class="le1-invite-icon" />
            <span class="le1-invite-text">{{ series.invite }}</span>
            <span class="le1-meta">{{ series.line }}</span>
            <span class="le1-go">
              All past streams
              <UIcon name="i-lucide-arrow-up-right" class="size-4" />
            </span>
          </a>
        </div>

        <div class="le1-column le1-column-low">
          <a
            v-for="episode in past"
            :key="episode.number"
            class="le1-card"
            :href="episode.url"
            target="_blank"
            rel="noopener"
          >
            <img class="le1-cover" :src="episode.art" :alt="episode.alt" />
            <span class="le1-body">
              <span class="le1-kicker">{{ kicker(episode) }}</span>
              <span class="le1-title">{{ episode.title }}</span>
              <span class="le1-go">
                Watch the stream
                <UIcon name="i-lucide-arrow-up-right" class="size-4" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
.le1-layout {
  display: grid;
  gap: 40px;
}

.le1-intro {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.le1-formats {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.le1-format {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.le1-format-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--kit-radius-md);
}

.le1-format-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 40px;
  justify-content: center;
}

.le1-format-name {
  color: var(--kit-ink);
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;
}

.le1-format-line {
  color: var(--kit-muted);
  font-size: 15px;
  line-height: 21px;
}

.le1-cards {
  display: grid;
  gap: 20px;
}

.le1-column {
  display: grid;
  align-content: start;
  gap: 20px;
}

.le1-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  box-shadow:
    0 1px 2px #0f172a0d,
    0 12px 32px -18px #0f172a33;
  color: var(--kit-text);
  text-decoration: none;
  transition:
    translate 0.2s ease,
    box-shadow 0.2s ease;
}

.le1-card:hover {
  translate: 0 -3px;
  box-shadow:
    0 1px 2px #0f172a0d,
    0 18px 40px -18px #0f172a4d;
}

.le1-card:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 3px;
}

.le1-next {
  border-color: color-mix(in srgb, #ff2056 30%, transparent);
}

.le1-scene {
  border-bottom: 1px solid var(--kit-line-strong);
}

.le1-cover {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-bottom: 1px solid var(--kit-line-strong);
}

.le1-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 22px 22px;
}

.le1-live {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: #fff1f2;
  color: #c70036;
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
}

.le1-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff2056;
  animation: le1-pulse 1.6s ease-in-out infinite;
  animation-play-state: var(--kit-play, running);
}

@keyframes le1-pulse {
  50% {
    opacity: 0.35;
    transform: scale(0.7);
  }
}

.le1-date {
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.1;
  /* The heading font's tight spacing nearly closes the gap after the comma. */
  word-spacing: 0.12em;
}

.le1-kicker {
  color: var(--kit-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.le1-title {
  color: var(--kit-ink);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.35;
  text-wrap: balance;
}

.le1-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 20px;
}

.le1-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.le1-go {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  min-height: 24px;
  color: var(--kit-action);
  font-size: 15px;
  font-weight: 600;
}

.le1-invite {
  gap: 12px;
  padding: 26px 24px;
  background: color-mix(in srgb, #70e8f0 14%, #fff);
}

.le1-invite-icon {
  width: 28px;
  height: 28px;
  color: #387478;
}

.le1-invite-text {
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

@container kit-section (max-width: 639px) {
  .le1-actions :deep(.kit-actions > *) {
    min-height: 44px;
  }
}

@container kit-section (min-width: 640px) {
  .le1-formats {
    grid-template-columns: 1fr 1fr;
    gap: 20px 24px;
  }

  .le1-cards {
    grid-template-columns: 1fr 1fr;
  }

  /* The past episodes' column sits lower, so the cards step down the page. */
  .le1-column-low {
    padding-top: 72px;
  }
}

@container kit-section (min-width: 1024px) {
  .le1-layout {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 56px;
    align-items: start;
  }

  .le1-intro {
    position: sticky;
    top: 96px;
  }

  .le1-formats {
    grid-template-columns: 1fr;
  }

  .le1-column-low {
    padding-top: 112px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .le1-dot {
    animation: none;
  }

  .le1-card {
    transition: none;
  }

  .le1-card:hover {
    translate: none;
  }
}
</style>
