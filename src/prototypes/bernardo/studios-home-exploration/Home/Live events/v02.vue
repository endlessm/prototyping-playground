<!-- @studio-id 4fse5ze5g7q1yth7 -->
<!-- A schedule by date: the next Loom Lounge open at the top, past episodes below, each opening to its picture and a way to watch. -->
<script setup lang="ts">
import { ref } from 'vue'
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
  lede,
  next,
  past,
  series,
  title,
  type Episode,
} from '../_live-events/events'

const teach = heroChoices.find((choice) => choice.id === 'teach')!
const nextFormat = formatById(next.format)

interface Row {
  id: string
  upcoming: boolean
  band: string
  big: string
  spoken: string
  kicker: string
  title: string
  episode?: Episode
}

const rows: Row[] = [
  {
    id: 'next',
    upcoming: true,
    band: `${next.date.weekday} · ${next.date.month}`,
    big: next.date.day,
    spoken: next.date.spoken,
    kicker: 'Next live',
    title: next.title,
  },
  ...past.map((episode) => ({
    id: `ep${episode.number}`,
    upcoming: false,
    band: episode.date
      ? `${episode.date.weekday} · ${episode.date.month}`
      : 'Earlier',
    big: episode.date ? episode.date.day : `${episode.number}`,
    spoken: episode.date ? episode.date.spoken : 'Earlier in 2026',
    kicker: [`Ep. ${episode.number}`, episode.date?.year, episode.length]
      .filter(Boolean)
      .join(' · '),
    title: episode.title,
    episode,
  })),
]

// One row open at a time; the next episode starts open.
const open = ref('next')
const toggle = (id: string) => (open.value = open.value === id ? '' : id)

const buttons = ref<HTMLButtonElement[]>([])
function move(event: KeyboardEvent, index: number) {
  const last = rows.length - 1
  const to =
    event.key === 'ArrowDown'
      ? Math.min(index + 1, last)
      : event.key === 'ArrowUp'
        ? Math.max(index - 1, 0)
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? last
            : -1
  if (to < 0) return
  event.preventDefault()
  buttons.value[to]?.focus()
}

const actions = [
  createAccount,
  {
    label: 'All past streams',
    kind: 'secondary' as const,
    href: series.streams,
  },
]
</script>

<template>
  <KitSection
    lines
    glow="top"
    :tints="[teach.accent, '#ff2056']"
    :strength="0.35"
  >
    <div class="le2-head">
      <SectionHeading
        :eyebrow="series.name"
        :title="title"
        :highlight="highlight"
        :lede="lede"
        align="center"
      />
      <ul class="le2-legend" aria-label="Four kinds of episode">
        <li
          v-for="format in formats"
          :key="format.id"
          class="le2-pill"
          :style="{ background: format.soft, color: format.ink }"
        >
          <UIcon :name="format.icon" class="size-4" />
          {{ format.plural }}
        </li>
      </ul>
    </div>

    <ol class="le2-list">
      <li
        v-for="(row, index) in rows"
        :key="row.id"
        class="le2-row"
        :class="{ 'le2-open': open === row.id, 'le2-next': row.upcoming }"
      >
        <p v-if="index === 0" class="le2-group">Coming up</p>
        <p v-else-if="index === 1" class="le2-group">Past episodes</p>
        <div class="le2-card">
          <h3 class="le2-h">
            <button
              :ref="(el) => (buttons[index] = el as HTMLButtonElement)"
              type="button"
              class="le2-button"
              :aria-expanded="open === row.id"
              :aria-controls="`le2-panel-${row.id}`"
              @click="toggle(row.id)"
              @keydown="move($event, index)"
            >
              <span class="le2-date" aria-hidden="true">
                <span class="le2-band">{{ row.band }}</span>
                <span class="le2-day">
                  <UIcon
                    v-if="!row.upcoming && !row.episode?.date"
                    name="i-lucide-history"
                    class="le2-history"
                  />
                  <template v-else>{{ row.big }}</template>
                </span>
              </span>
              <span class="sr-only">{{ row.spoken }}.</span>
              <span class="le2-main">
                <span class="le2-kicker">
                  <span
                    v-if="row.upcoming"
                    class="le2-dot"
                    aria-hidden="true"
                  />
                  {{ row.kicker }}
                </span>
                <span class="le2-title">{{ row.title }}</span>
              </span>
              <UIcon
                name="i-lucide-chevron-down"
                class="le2-chevron"
                aria-hidden="true"
              />
            </button>
          </h3>

          <div
            v-show="open === row.id"
            :id="`le2-panel-${row.id}`"
            class="le2-panel"
            role="region"
            :aria-label="row.title"
          >
            <div class="le2-picture">
              <LoungeScene v-if="row.upcoming" fill />
              <img
                v-else
                :src="row.episode!.art"
                :alt="row.episode!.alt"
                class="le2-cover"
              />
            </div>
            <div class="le2-detail">
              <template v-if="row.upcoming">
                <span
                  class="le2-chip"
                  :style="{
                    background: nextFormat.soft,
                    color: nextFormat.ink,
                  }"
                >
                  <UIcon :name="nextFormat.icon" class="size-4" />
                  {{ nextFormat.label }}
                </span>
                <p class="le2-text">{{ nextFormat.line }} {{ series.line }}</p>
                <p class="le2-when">
                  <UIcon name="i-lucide-calendar" class="size-4" />
                  {{ next.date.spoken }} · {{ next.where }}
                </p>
                <KitAction
                  label="See it on YouTube"
                  :href="series.streams"
                  kind="primary"
                />
              </template>
              <template v-else>
                <p class="le2-text">
                  Missed it? The whole stream is on YouTube.
                </p>
                <KitAction
                  :label="`Watch Ep. ${row.episode!.number}`"
                  :href="row.episode!.url"
                  kind="secondary"
                />
              </template>
            </div>
          </div>
        </div>
      </li>
    </ol>

    <div class="le2-actions">
      <SectionActions :actions="actions" align="center" />
    </div>
  </KitSection>
</template>

<style scoped>
.le2-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  text-align: center;
}

.le2-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}

.le2-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.le2-list {
  display: flex;
  flex-direction: column;
  max-width: 1000px;
  margin: 48px auto 0;
  padding: 0;
  list-style: none;
}

.le2-group {
  margin: 0 0 10px;
  color: var(--kit-muted);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 18px;
  text-transform: uppercase;
}

.le2-row + .le2-row .le2-group {
  margin-top: 28px;
}

.le2-row:not(.le2-next) .le2-card {
  border-top: 1px solid var(--kit-line-strong);
}

.le2-row:last-child .le2-card {
  border-bottom: 1px solid var(--kit-line-strong);
}

.le2-next .le2-card {
  /* The card's frame sits 4px outside the rows' lines, so its date, title and chevron line up with theirs. */
  margin-inline: -4px;
  border-radius: var(--kit-radius-lg);
  background: #fff;
  box-shadow:
    0 0 0 1px color-mix(in srgb, #ff2056 28%, transparent),
    0 14px 34px -22px #0f172a40;
}

.le2-h {
  margin: 0;
}

.le2-button {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) 24px;
  align-items: center;
  gap: 16px;
  width: 100%;
  min-height: 88px;
  padding: 14px 12px;
  border-radius: var(--kit-radius-lg);
  color: inherit;
  text-align: start;
  cursor: pointer;
}

.le2-next .le2-button {
  padding-inline: 16px;
}

.le2-button:hover .le2-title {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.le2-button:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 2px;
}

.le2-date {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-md);
  background: #fff;
  text-align: center;
}

.le2-band {
  padding: 3px 4px;
  background: #f1f5f9;
  color: #475569;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.le2-next .le2-band {
  background: #c70036;
  color: #fff;
}

.le2-day {
  padding: 4px 0 6px;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 28px;
  font-weight: 800;
  line-height: 32px;
}

.le2-history {
  display: block;
  width: 26px;
  height: 26px;
  margin: 3px auto;
  color: #475569;
}

.le2-main {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.le2-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--kit-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.le2-next .le2-kicker {
  color: #c70036;
  font-weight: 700;
}

.le2-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff2056;
  animation: le2-pulse 1.6s ease-in-out infinite;
  animation-play-state: var(--kit-play, running);
}

@keyframes le2-pulse {
  50% {
    opacity: 0.35;
    transform: scale(0.7);
  }
}

.le2-title {
  color: var(--kit-ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.35;
  text-wrap: balance;
}

.le2-chevron {
  width: 22px;
  height: 22px;
  color: var(--kit-muted);
  transition: rotate 0.2s ease;
}

.le2-open .le2-chevron {
  rotate: 180deg;
}

.le2-panel {
  display: grid;
  gap: 20px;
  padding: 4px 12px 24px;
}

.le2-next .le2-panel {
  padding-inline: 16px;
}

.le2-picture {
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-md);
}

.le2-cover {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.le2-detail {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.le2-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.le2-text {
  margin: 0;
  color: var(--kit-text);
  font-size: 16px;
  line-height: 1.55;
}

.le2-when {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 20px;
}

.le2-actions {
  margin-top: 40px;
}

@container kit-section (max-width: 639px) {
  .le2-detail :deep(.kit-action-primary),
  .le2-detail > :deep(a),
  .le2-actions :deep(.kit-actions > *) {
    min-height: 44px;
  }

  .le2-detail > :deep(a) {
    align-self: stretch;
    justify-content: center;
  }
}

@container kit-section (min-width: 640px) {
  .le2-button {
    grid-template-columns: 76px minmax(0, 1fr) 24px;
    gap: 22px;
    padding: 16px 20px;
  }

  .le2-next .le2-button {
    padding-inline: 24px;
  }

  .le2-title {
    font-size: 20px;
  }

  .le2-panel {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    align-items: center;
    gap: 28px;
    padding: 4px 20px 28px calc(20px + 76px + 22px);
  }

  .le2-next .le2-panel {
    padding-inline-start: calc(24px + 76px + 22px);
    padding-inline-end: 24px;
  }
}

@container kit-section (min-width: 1024px) {
  .le2-title {
    font-size: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .le2-dot {
    animation: none;
  }

  .le2-chevron {
    transition: none;
  }
}
</style>
