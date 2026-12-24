<!-- @studio-id 9h0g74920b0y9tn4 -->
<!-- Quotes among the results: a checkerboard where each student's words sit between the figures, and each figure shows its place, its sample and a small drawing of its number. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { heroChoices } from '../_kit/tokens'
import {
  certificateShare,
  countries,
  figures,
  godotGrowth,
  highlight,
  lede,
  portraitMax,
  quotes,
  title,
  type Figure,
  type StudentQuote,
} from '../_student-quotes/content'

type Cell = { kind: 'figure'; figure: Figure } | { kind: 'quote'; quote: StudentQuote }

// Figure, quote, figure on the first row; quote, figure, quote on the second.
const cells: Cell[] = figures.flatMap((figure, index) => [
  { kind: 'figure' as const, figure },
  { kind: 'quote' as const, quote: quotes[index]! },
])

const beforeShare = `${(100 / godotGrowth).toFixed(1)}%`
</script>

<template>
  <KitSection lines glow="sides" :tints="heroChoices.map((c) => c.accent)" :strength="0.35">
    <SectionHeading :title="title" :highlight="highlight" :lede="lede" />

    <ul class="sq3-board">
      <li
        v-for="cell in cells"
        :key="cell.kind === 'figure' ? cell.figure.id : cell.quote.id"
        class="sq3-cell"
        :class="cell.kind === 'figure' ? 'sq3-figure' : 'sq3-said'"
        :style="
          cell.kind === 'figure'
            ? { '--sq3-accent': cell.figure.tone.accent, '--sq3-ink': cell.figure.tone.ink }
            : { '--sq3-accent': cell.quote.tone.accent, '--sq3-ink': cell.quote.tone.ink }
        "
      >
        <template v-if="cell.kind === 'figure'">
          <p class="sq3-number">
            <span class="sq3-value">{{ cell.figure.value }}</span>
            <span class="sq3-label">{{ cell.figure.label }}</span>
          </p>

          <ul class="sq3-meta">
            <li>
              <UIcon :name="cell.figure.placeIcon" class="sq3-meta-icon" aria-hidden="true" />
              <span class="sr-only">Where: </span>{{ cell.figure.place }}
            </li>
            <li>
              <UIcon :name="cell.figure.sampleIcon" class="sq3-meta-icon" aria-hidden="true" />
              <span class="sr-only">{{ cell.figure.id === 'reach' ? 'Source: ' : 'Sample: ' }}</span
              >{{ cell.figure.sample }}
            </li>
          </ul>

          <div v-if="cell.figure.id === 'reach'" class="sq3-drawing sq3-countries" aria-hidden="true">
            <span v-for="n in countries" :key="n" class="sq3-country" />
            <span class="sq3-bar-name sq3-countries-key">One square, one country</span>
          </div>
          <div v-else-if="cell.figure.id === 'godot'" class="sq3-drawing sq3-bars" aria-hidden="true">
            <span class="sq3-bar-name">Before</span>
            <span class="sq3-bar-track"><span class="sq3-bar sq3-bar-before" :style="{ width: beforeShare }" /></span>
            <span class="sq3-bar-name">After</span>
            <span class="sq3-bar-track"><span class="sq3-bar" /></span>
          </div>
          <div v-else class="sq3-drawing sq3-waffle" aria-hidden="true">
            <span
              v-for="n in 100"
              :key="n"
              class="sq3-square"
              :class="{ 'sq3-square-on': n <= certificateShare }"
            />
          </div>
        </template>

        <figure v-else class="sq3-quote">
          <blockquote class="sq3-words">
            <UIcon name="i-lucide-quote" class="sq3-mark" aria-hidden="true" />
            <p>{{ cell.quote.quote }}</p>
          </blockquote>
          <figcaption class="sq3-person">
            <img
              class="sq3-portrait"
              :src="cell.quote.portrait"
              :alt="`Portrait of ${cell.quote.name}`"
              :width="portraitMax"
              :height="portraitMax"
            />
            <span class="sq3-who">
              <span class="sq3-name">{{ cell.quote.name }}</span>
              <span class="sq3-school">{{ cell.quote.school }}</span>
            </span>
          </figcaption>
        </figure>
      </li>
    </ul>

    <div class="sq3-actions">
      <SectionActions :actions="[createAccount]" />
    </div>
  </KitSection>
</template>

<style scoped>
.sq3-board {
  display: grid;
  gap: 1px;
  margin: 48px 0 0;
  padding: 0;
  overflow: hidden;
  list-style: none;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: var(--kit-line-strong);
}

.sq3-cell {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px 20px;
  background: #fff;
}

.sq3-figure {
  gap: 20px;
  background: color-mix(in srgb, var(--sq3-accent) 10%, #fff);
}

.sq3-number {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
}

.sq3-value {
  color: var(--sq3-ink);
  font-family: var(--font-heading);
  font-size: 44px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1;
}

.sq3-label {
  max-width: 28ch;
  color: var(--kit-ink);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  text-wrap: pretty;
}

/* The drawing sits at the cell's foot, so the three line up along a row. */
.sq3-drawing {
  margin-top: auto;
}

/* Eleven squares, one for each country. */
.sq3-countries {
  display: grid;
  grid-template-columns: repeat(11, minmax(0, 1fr));
  gap: 6px;
  max-width: 320px;
}

.sq3-country {
  aspect-ratio: 1;
  border-radius: 4px;
  background: var(--sq3-accent);
}

.sq3-countries-key {
  grid-column: 1 / -1;
}

/* Growth of 108%: the bar after is 2.08 times the bar before. */
.sq3-bars {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 10px 12px;
  max-width: 320px;
}

.sq3-bar-name {
  color: var(--sq3-ink);
  font-size: 13px;
  font-weight: 600;
}

.sq3-bar-track {
  display: block;
  height: 22px;
}

.sq3-bar {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 4px;
  background: var(--sq3-accent);
}

.sq3-bar-before {
  background: color-mix(in srgb, var(--sq3-accent) 45%, #fff);
}

/* A hundred squares, 92 of them filled. */
.sq3-waffle {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 4px;
  width: 100%;
  max-width: 150px;
}

.sq3-square {
  aspect-ratio: 1;
  border-radius: 2px;
  background: color-mix(in srgb, var(--sq3-accent) 22%, #fff);
}

.sq3-square-on {
  background: var(--sq3-accent);
}

.sq3-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
}

.sq3-meta li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.sq3-meta-icon {
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--sq3-ink);
}

.sq3-quote {
  display: flex;
  flex-direction: column;
  gap: 22px;
  height: 100%;
  margin: 0;
}

.sq3-words {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
}

.sq3-mark {
  width: 24px;
  height: 24px;
  color: var(--sq3-accent);
}

.sq3-words p {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 500;
  line-height: 1.45;
  text-wrap: pretty;
}

.sq3-person {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
}

.sq3-portrait {
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow:
    0 0 0 2px #fff,
    0 0 0 4px var(--sq3-accent);
}

.sq3-who {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sq3-name {
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
}

.sq3-school {
  color: color-mix(in srgb, var(--sq3-ink) 85%, #000);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
}

.sq3-actions {
  margin-top: 40px;
}

/* A tablet: figures on the left, the students' words on the right, row by row. */
@container kit-section (min-width: 640px) {
  .sq3-board {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sq3-cell {
    padding: 28px;
  }

  .sq3-value {
    font-size: 52px;
  }

  .sq3-portrait {
    width: 56px;
    height: 56px;
  }
}

/* Wide: three by two, figures and quotes alternating like a checkerboard. */
@container kit-section (min-width: 1024px) {
  .sq3-board {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 64px;
  }

  .sq3-cell {
    padding: 36px 32px;
  }

  .sq3-value {
    font-size: 60px;
  }

  .sq3-words p {
    font-size: 20px;
  }

  .sq3-actions {
    margin-top: 56px;
  }
}
</style>
