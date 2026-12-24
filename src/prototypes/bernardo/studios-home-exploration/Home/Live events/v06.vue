<!-- @studio-id 0tpjfqm0cq0zv93m -->
<!-- The ticket: the next event as one large yellow paper ticket with a single tear line, the folded corner and the origami envelope and paper plane on its stub; the past episodes are two smaller stubs beside it, each a link to watch. -->
<script setup lang="ts">
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import Paper from '../_kit2/Paper.vue'
import { papers } from '../_kit2/tokens'
import {
  allLabel,
  art,
  lede,
  next,
  nextLabel,
  pastHeading,
  recordings,
  seriesName,
  streamsUrl,
  ticketLine,
  title,
  watchLabel,
} from '../_live-events/r2-content'

// The ticket is the butter paper's full-strength sheet, not its pale one: a pale card reads as an invitation.
const yellow = {
  '--k2-paper': papers.butter.sheet,
  '--k2-turn': papers.butter.fold,
  '--k2-paper-ink': '#17181c',
}
const look = {
  '--le6-brown': papers.butter.ink,
}
</script>

<template>
  <Sheet>
    <div class="le6-grid" :style="look">
      <Title class="le6-head" :title="title" :lede="lede" />

      <article class="le6-ticket" aria-labelledby="le6-next-title">
        <Paper corner="none" class="le6-body" :style="yellow">
          <p class="le6-label">{{ nextLabel }} · {{ next.weekday }}</p>
          <p class="le6-date">
            <time :datetime="next.iso" class="le6-when">
              <span class="le6-day"
                >{{ next.date.month }} {{ next.date.day }}</span
              >
              <span class="le6-small">{{ next.date.year }}</span>
            </time>
          </p>
          <h3 id="le6-next-title" class="le6-title">{{ next.title }}</h3>
          <Action class="le6-watch" kind="ghost" :label="watchLabel" :href="streamsUrl" />
        </Paper>

        <Paper corner="br" :fold="36" class="le6-stub" :style="yellow">
          <img
            :src="art.paperPlane.src"
            alt=""
            class="le6-plane"
            width="981"
            height="879"
          />
          <div class="le6-stub-words">
            <p class="le6-series">{{ seriesName }}</p>
            <p class="le6-what">{{ ticketLine }}</p>
          </div>
        </Paper>
      </article>

      <section class="le6-past" aria-labelledby="le6-past-title">
        <h3 id="le6-past-title" class="le6-past-title">{{ pastHeading }}</h3>
        <ul class="le6-stubs">
          <li v-for="r in recordings" :key="r.number">
            <a :href="r.url" target="_blank" rel="noopener" class="le6-link">
              <img :src="r.still" alt="" class="le6-still" />
              <span class="le6-old-words">
                <span class="le6-old-title">{{ r.title }}</span>
                <span class="le6-old-meta">
                  Ep. {{ r.number }} · {{ r.length }}
                  <UIcon name="i-lucide-arrow-up-right" class="le6-arrow" />
                </span>
              </span>
            </a>
          </li>
        </ul>
        <Action class="le6-all" kind="link" :label="allLabel" :href="streamsUrl" />
      </section>
    </div>
  </Sheet>
</template>

<style scoped>
.le6-grid {
  --le6-notch: 14px;
  display: grid;
  gap: 32px;
}

/* One ticket in two parts. On a phone the tear runs across; from 640px it runs down. */
.le6-ticket {
  display: grid;
}

.le6-body {
  display: grid;
  align-content: center;
  gap: 12px;
  justify-items: start;
  padding: 28px 24px 24px;
  /* The two half-notches on the body's side of the tear. */
  mask-image:
    radial-gradient(circle var(--le6-notch) at 0 100%, #0000 98%, #000),
    radial-gradient(circle var(--le6-notch) at 100% 100%, #0000 98%, #000);
  mask-composite: intersect;
}

.le6-stub {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 20px 24px 24px;
  /* The two halves overlap by 1px so no seam shows along the tear. */
  margin-top: -1px;
  mask-image:
    radial-gradient(circle var(--le6-notch) at 0 0, #0000 98%, #000),
    radial-gradient(circle var(--le6-notch) at 100% 0, #0000 98%, #000);
  mask-composite: intersect;
  transition: transform 0.45s var(--k2-ease);
}

/* The tear: one row of small holes, nothing else. */
.le6-stub::before {
  position: absolute;
  top: 0;
  right: var(--le6-notch);
  left: var(--le6-notch);
  height: 2px;
  background: radial-gradient(circle, var(--le6-brown) 0.9px, #0000 1.2px) 0 0 / 8px 2px repeat-x;
  opacity: 0.55;
  content: '';
}

/* Pointing at Watch tears the stub a little away and turns its corner further. */
.le6-ticket:has(.le6-watch:hover, .le6-watch:focus-visible) .le6-stub {
  --k2-fold: var(--k2-fold-lift);
  transform: translateY(6px);
}

.le6-label {
  margin: 0;
  color: var(--k2-ink);
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
}

.le6-date {
  margin: 0;
}

.le6-when {
  display: flex;
  align-items: baseline;
  gap: 12px;
  color: var(--k2-ink);
}

.le6-day {
  font-family: var(--font-heading);
  font-size: 64px;
  font-weight: 700;
  letter-spacing: -0.045em;
  word-spacing: 0.12em;
  line-height: 0.86;
}

.le6-small {
  font-size: 16px;
  font-weight: 600;
  line-height: 18px;
}

.le6-title {
  max-width: 16em;
  margin: 8px 0 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.1;
  text-wrap: balance;
}

.le6-watch {
  margin-top: 12px;
}

/* Watch is ink on the yellow: the orange filled button stays the page's sign-up. */
.le6-body :deep(.le6-watch.k2-action) {
  border-radius: 8px;
  background: var(--k2-ink);
  color: #fff;
}

.le6-body :deep(.le6-watch.k2-action:hover) {
  background: #33353d;
  text-decoration: none;
}

.le6-body :deep(.le6-watch.k2-action:focus-visible) {
  outline: 2px solid var(--k2-ink);
  outline-offset: 3px;
}

.le6-plane {
  width: 112px;
  height: auto;
}

.le6-stub-words {
  display: grid;
  gap: 4px;
}

.le6-series {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.le6-what {
  margin: 0;
  color: var(--k2-ink);
  font-size: 16px;
  line-height: 22px;
}

/* Past episodes: two rows, each a link to its recording. */
.le6-past {
  display: grid;
  gap: 16px;
  align-content: start;
}

.le6-past-title {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 28px;
}

.le6-stubs {
  display: grid;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--k2-rule);
  list-style: none;
}

.le6-stubs > li {
  border-bottom: 1px solid var(--k2-rule);
}

/* Past episodes: plain rows, a still and its title. The ticket is the only paper. */
.le6-link {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 16px 0;
  border-radius: 8px;
  color: var(--k2-ink);
  text-decoration: none;
}

.le6-link:focus-visible {
  outline: 2px solid var(--k2-ink);
  outline-offset: 3px;
}

.le6-still {
  width: 112px;
  aspect-ratio: 16 / 9;
  border-radius: 6px;
  object-fit: cover;
}

.le6-old-words {
  display: grid;
  gap: 4px;
}

.le6-old-title {
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  text-wrap: balance;
}

.le6-old-meta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--k2-muted);
  font-size: 14px;
  line-height: 20px;
}

.le6-arrow {
  width: 14px;
  height: 14px;
  color: var(--k2-ink);
  transition: transform 0.35s var(--k2-ease);
}

@media (hover: hover) {
  .le6-link:hover .le6-arrow {
    transform: translate(2px, -2px);
  }
}

.le6-link:focus-visible .le6-arrow {
  transform: translate(2px, -2px);
}

.le6-all {
  justify-self: start;
}

/* From 640px the ticket lies on its side: body left, stub right, the tear running down between them. */
@container kit-section (min-width: 640px) {
  .le6-grid {
    --le6-notch: 16px;
  }

  .le6-ticket {
    grid-template-columns: minmax(0, 1fr) 232px;
  }

  .le6-body {
    gap: 16px;
    padding: 40px 40px 40px;
    mask-image:
      radial-gradient(circle var(--le6-notch) at 100% 0, #0000 98%, #000),
      radial-gradient(circle var(--le6-notch) at 100% 100%, #0000 98%, #000);
  }

  .le6-stub {
    grid-template-columns: none;
    align-content: center;
    justify-items: center;
    gap: 24px;
    padding: 40px 24px 40px;
    margin-top: 0;
    margin-left: -1px;
    text-align: center;
    mask-image:
      radial-gradient(circle var(--le6-notch) at 0 0, #0000 98%, #000),
      radial-gradient(circle var(--le6-notch) at 0 100%, #0000 98%, #000);
  }

  .le6-stub::before {
    top: var(--le6-notch);
    right: auto;
    bottom: var(--le6-notch);
    left: 0;
    width: 2px;
    height: auto;
    background: radial-gradient(circle, var(--le6-brown) 0.9px, #0000 1.2px) 0 0 / 2px 8px repeat-y;
  }

  .le6-ticket:has(.le6-watch:hover, .le6-watch:focus-visible) .le6-stub {
    transform: translateX(8px);
  }

  .le6-plane {
    width: 168px;
  }

  .le6-day {
    font-size: 96px;
  }

  .le6-small {
    padding-bottom: 0;
    font-size: 18px;
    line-height: 22px;
  }

  .le6-title {
    font-size: 34px;
  }

  .le6-link {
    grid-template-columns: 144px minmax(0, 1fr);
    gap: 20px;
    padding: 20px 0;
  }

  .le6-still {
    width: 144px;
  }
}

/* From 1024px the ticket at full strength; the past episodes run under it. */
@container kit-section (min-width: 1024px) {
  .le6-grid {
    row-gap: 56px;
  }

  .le6-head :deep(.k2-title) {
    max-width: 15.2em;
    text-wrap: wrap;
  }

  .le6-ticket {
    grid-template-columns: minmax(0, 1fr) 256px;
  }

  .le6-body {
    padding: 48px 48px 44px;
  }

  .le6-day {
    font-size: 120px;
  }

  .le6-title {
    font-size: 40px;
    letter-spacing: -0.03em;
    line-height: 1.05;
  }

  .le6-plane {
    width: 210px;
  }
}

/* Wide: the ticket takes most of the row, the two old stubs stacked beside it. */
@container kit-section (min-width: 1280px) {
  .le6-grid {
    grid-template-columns: minmax(0, 1.8fr) minmax(320px, 1fr);
    column-gap: 56px;
  }

  .le6-head {
    grid-column: 1 / -1;
  }

  .le6-link {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 16px;
    padding: 24px 0;
  }

  .le6-still {
    width: 200px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .le6-stub,
  .le6-arrow {
    transition: none;
  }
}
</style>
