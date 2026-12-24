<!-- @studio-id 85mccgnbkn5qk3n6 -->
<!-- The programme: type only, like a good festival programme. The next date set enormous, the subject large beside it, then past episodes as rows; pointing at one brings its still up beside the list. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { papers } from '../_kit2/tokens'
import {
  allLabel,
  freeNote,
  lede,
  next,
  nextLabel,
  pastHeading,
  recordings,
  streamsUrl,
  title,
  watchLabel,
} from '../_live-events/r2-content'

// The still beside the list shows the episode pointed at or focused; at rest, the latest one.
const shown = ref(0)
const still = computed(() => recordings[shown.value]!)

const blue = papers.cobalt.sheet
const digits = next.date.day.split('')
</script>

<template>
  <Sheet>
    <div class="le4-grid" :style="{ '--le4-blue': blue }">
      <Title class="le4-head" :title="title" :lede="lede" />

      <article class="le4-next" aria-labelledby="le4-next-title">
        <p class="le4-sr">
          <time :datetime="next.iso">{{ nextLabel }}: {{ next.date.spoken }}</time>
        </p>
        <p class="le4-date" aria-hidden="true">
          <span class="le4-weekday">{{ nextLabel }}</span>
          <span class="le4-month">{{ next.date.month }}</span>
          <span class="le4-year"
            >{{ next.date.weekday }} · {{ next.date.year }}</span
          >
          <span class="le4-day">
            <span
              v-for="(d, i) in digits"
              :key="i"
              class="le4-digit"
              :style="{ animationDelay: `${120 + i * 70}ms` }"
              >{{ d }}</span
            >
          </span>
        </p>
        <div class="le4-next-words">
          <h3 id="le4-next-title" class="le4-subject">{{ next.title }}</h3>
          <p class="le4-what">
            {{ next.kind }}, live on YouTube {{ next.who }}.
          </p>
          <div class="le4-act">
            <Action :label="watchLabel" :href="streamsUrl" kind="ghost" />
            <span class="le4-note">{{ freeNote }}</span>
          </div>
        </div>
      </article>

      <section class="le4-past" aria-labelledby="le4-past-title">
        <h3 id="le4-past-title" class="le4-past-title">{{ pastHeading }}</h3>

        <div class="le4-still" aria-hidden="true">
          <Transition name="le4-swap">
            <img
              :key="still.number"
              :src="still.still"
              alt=""
              class="le4-still-img"
            />
          </Transition>
        </div>

        <ol class="le4-rows" @pointerleave="shown = 0">
          <li v-for="(r, i) in recordings" :key="r.number" class="le4-item">
            <a
              :href="r.url"
              target="_blank"
              rel="noopener"
              class="le4-row"
              :class="{ 'le4-cur': shown === i }"
              @pointerenter="shown = i"
              @focus="shown = i"
              @blur="shown = 0"
            >
              <img :src="r.still" alt="" class="le4-thumb" />
              <span class="le4-num"
                ><span class="le4-ep">Ep. </span>{{ r.number }}</span
              >
              <span class="le4-title">{{ r.title }}</span>
              <span class="le4-len">
                <span class="le4-ep">Ep. {{ r.number }} · </span>{{ r.length }}
                <UIcon name="i-lucide-arrow-up-right" class="le4-arrow" />
              </span>
            </a>
          </li>
        </ol>

        <Action
          :label="allLabel"
          kind="link"
          :href="streamsUrl"
          class="le4-all"
        />
      </section>
    </div>
  </Sheet>
</template>

<style scoped>
.le4-grid {
  display: grid;
  gap: 32px;
}

.le4-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* The next episode: the date in one colour, as large as its column allows. */
.le4-next {
  display: grid;
  gap: 20px;
}

.le4-date {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 12px;
  margin: 0;
  color: var(--le4-blue);
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 0.8;
}

.le4-weekday {
  flex-basis: 100%;
  margin-bottom: 12px;
  color: var(--k2-ink);
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 24px;
}

.le4-month {
  font-size: 64px;
}

/* The year is quiet beside the month on a desktop; on a phone it follows the day. */
.le4-year {
  order: 3;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1;
}

.le4-day {
  display: inline-flex;
  font-size: 112px;
  /* The digits rise into place through the baseline; above it nothing is cut. */
  clip-path: inset(-60% -20% -0.06em -20%);
}

.le4-digit {
  display: inline-block;
  animation: le4-rise 0.6s var(--k2-ease) both;
  animation-play-state: var(--kit-play, running);
}

@keyframes le4-rise {
  from {
    transform: translateY(0.95em);
  }
}

.le4-next-words {
  display: grid;
  gap: 12px;
  justify-items: start;
}

.le4-subject {
  max-width: 17em;
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.1;
  text-wrap: balance;
}

.le4-what {
  max-width: 34em;
  margin: 0;
  color: var(--k2-text);
  font-size: 16px;
  line-height: 24px;
}

.le4-act {
  display: grid;
  gap: 10px;
  margin-top: 12px;
}

/* The one action is a real link to the streams page, so it stays outlined: the filled button is the page's sign-up. */
.le4-act :deep(.k2-action) {
  border-radius: 8px;
  box-shadow: inset 0 0 0 1.5px var(--k2-ink);
}

.le4-note {
  color: var(--k2-muted);
  font-size: 14px;
  line-height: 20px;
}

/* The programme of past episodes. On a phone each row carries its own small still. */
.le4-past {
  display: grid;
  gap: 12px;
  margin-top: 8px;
}

.le4-past-title {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.le4-still {
  display: none;
}

.le4-all {
  justify-self: start;
}

.le4-rows {
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--k2-rule);
  list-style: none;
}

.le4-item {
  border-bottom: 1px solid var(--k2-rule);
}

.le4-row {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  grid-template-areas:
    'thumb title'
    'thumb len';
  column-gap: 16px;
  row-gap: 2px;
  align-items: center;
  padding: 16px 0;
  color: var(--k2-ink);
  text-decoration: none;
}

.le4-row:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--k2-ink);
  outline-offset: 2px;
}

.le4-thumb {
  grid-area: thumb;
  width: 112px;
  height: 63px;
  border-radius: 8px;
  object-fit: cover;
}

.le4-num {
  display: none;
  grid-area: num;
}

.le4-title {
  grid-area: title;
  align-self: end;
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  text-wrap: balance;
}

.le4-len {
  display: inline-flex;
  grid-area: len;
  align-items: center;
  align-self: start;
  gap: 4px;
  color: var(--k2-muted);
  font-size: 14px;
  line-height: 20px;
}

.le4-arrow {
  width: 14px;
  height: 14px;
  color: var(--k2-ink);
}

@container kit-section (min-width: 640px) {
  .le4-month {
    font-size: 96px;
  }

  .le4-day {
    font-size: 176px;
  }

  .le4-subject {
    font-size: 34px;
  }

  .le4-act {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .le4-row {
    grid-template-columns: 144px minmax(0, 1fr);
    column-gap: 24px;
  }

  .le4-thumb {
    width: 144px;
    height: 81px;
  }

  .le4-title {
    font-size: 22px;
  }
}

/* Wide: two columns, the date and the still on the left, the words on the right. */
@container kit-section (min-width: 1024px) {
  .le4-grid {
    gap: 64px;
  }

  /* Two lines, broken after "industry". */
  .le4-head :deep(.k2-title) {
    max-width: 15.2em;
    text-wrap: wrap;
  }

  .le4-next,
  .le4-past {
    grid-template-columns: 420px minmax(0, 1fr);
    column-gap: 48px;
  }

  .le4-next {
    align-items: start;
  }

  /* "Coming up Friday", then the month with its year beside it, then the day. */
  .le4-date {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: baseline;
    column-gap: 16px;
  }

  .le4-weekday {
    grid-column: 1 / -1;
    margin-bottom: 16px;
  }

  .le4-month {
    font-size: 112px;
    line-height: 0.9;
  }

  .le4-year {
    order: 0;
  }

  .le4-day {
    grid-column: 1 / -1;
    font-size: 320px;
    line-height: 0.74;
  }

  /* The subject sits beside the day, so date and subject read as one composition. */
  .le4-next-words {
    gap: 16px;
    padding-top: 100px;
  }

  .le4-subject {
    font-size: 48px;
    letter-spacing: -0.035em;
    line-height: 1.04;
  }

  .le4-what {
    font-size: 18px;
    line-height: 28px;
  }

  .le4-past {
    grid-template-rows: auto auto 1fr;
    row-gap: 12px;
    margin-top: 0;
  }

  .le4-past-title {
    grid-column: 2;
    grid-row: 1;
    line-height: 28px;
  }

  .le4-rows {
    grid-column: 2;
    grid-row: 2;
  }

  .le4-all {
    grid-column: 2;
    grid-row: 3;
  }

  /* The still: top with the first row's hairline, as wide as the date column. */
  .le4-still {
    position: relative;
    display: block;
    grid-column: 1;
    grid-row: 1 / 4;
    align-self: start;
    margin-top: 40px;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 8px;
  }

  .le4-still-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .le4-row {
    grid-template-columns: 56px minmax(0, 1fr) auto;
    grid-template-areas: 'num title len';
    column-gap: 16px;
    padding: 24px 0;
  }

  .le4-thumb,
  .le4-ep {
    display: none;
  }

  .le4-num {
    display: block;
    align-self: baseline;
    color: var(--k2-muted);
    font-family: var(--font-heading);
    font-size: 22px;
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    line-height: 1.2;
    transition: color 0.24s var(--k2-ease);
  }

  .le4-cur .le4-num,
  .le4-cur .le4-title {
    color: var(--le4-blue);
  }

  .le4-title {
    align-self: baseline;
    font-size: 28px;
    letter-spacing: -0.02em;
    line-height: 1.15;
    transition:
      color 0.24s var(--k2-ease),
      transform 0.4s var(--k2-ease);
  }

  .le4-len {
    align-self: baseline;
    gap: 8px;
    font-size: 16px;
  }

  .le4-arrow {
    width: 18px;
    height: 18px;
    transition: transform 0.4s var(--k2-ease);
  }

  .le4-row:hover .le4-title,
  .le4-row:focus-visible .le4-title {
    transform: translateX(6px);
  }

  .le4-row:hover .le4-arrow,
  .le4-row:focus-visible .le4-arrow {
    transform: translate(2px, -2px);
  }
}

.le4-swap-enter-active {
  transition:
    opacity 0.24s var(--k2-ease),
    transform 0.5s var(--k2-ease);
}

.le4-swap-leave-active {
  transition: opacity 0.24s ease-in;
}

.le4-swap-enter-from {
  opacity: 0;
  transform: scale(1.04);
}

.le4-swap-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .le4-digit {
    animation: none;
  }

  .le4-num,
  .le4-title,
  .le4-arrow,
  .le4-swap-enter-active,
  .le4-swap-leave-active {
    transition: none;
  }
}
</style>
