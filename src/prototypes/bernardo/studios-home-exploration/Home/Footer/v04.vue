<!-- @studio-id fra51t41336gt8tf -->
<!-- The Workshop's name set in eleven pale paper tiles, one letter each, under the four ways in; point at a letter and its tile turns over to its strong cobalt side, as the last one already has. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import { choicePaper, papers } from '../_kit2/tokens'
import FooterLink from '../_footer/FooterLink.vue'
import Languages from '../_footer/r2-Languages.vue'
import { asu, columns, copyright, credit, help, legal } from '../_footer/links'

// Each tile is as wide as its letter needs (a W wider, an r narrower), so the word reads as lettering, not as a grid.
// Three tiles carry the folded corner, and the last one rests turned over to its strong side.
const widths: Record<string, number> = { W: 1.14, r: 0.84, s: 0.92 }
const folded = new Set(['0-0', '1-0', '1-7'])
const words = ['The', 'Workshop'].map((word, w) =>
  [...word].map((letter, i) => ({
    letter,
    width: widths[letter] ?? 1,
    fold: folded.has(`${w}-${i}`),
    turned: w === 1 && i === word.length - 1,
  })),
)
const tile = {
  '--ft4-front': papers.cobalt.paper,
  '--ft4-turn': papers.cobalt.fold,
  '--ft4-back': papers.cobalt.sheet,
}

// On a phone the four headings open their links, so the footer stays short; from 600px all twelve links show.
const nav = ref<HTMLElement>()
const narrow = ref(false)
const open = ref<string | null>(null)
let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(([entry]) => (narrow.value = (entry?.contentRect.width ?? 1000) < 600))
  if (nav.value) observer.observe(nav.value)
})
onBeforeUnmount(() => observer?.disconnect())

// The cobalt side runs once from T to p the first time the footer comes on screen, then rests on the still.
let seen = false
function arrived(onScreen: boolean) {
  if (onScreen) seen = true
  return seen
}
</script>

<template>
  <Sheet v-slot="{ onScreen, reduced }" as="footer" space="tight" label="Footer">
    <div class="ft4">
      <nav ref="nav" class="ft4-columns" aria-label="Explore The Workshop">
        <div v-for="column in columns" :key="column.id">
          <h2 class="ft4-head" :style="{ color: choicePaper[column.id].ink }">
            <button
              v-if="narrow"
              type="button"
              class="ft4-toggle"
              :aria-expanded="open === column.id"
              :aria-controls="`ft4-${column.id}`"
              @click="open = open === column.id ? null : column.id"
            >
              {{ column.label }}
              <UIcon name="i-lucide-chevron-down" class="ft4-chevron" aria-hidden="true" />
            </button>
            <template v-else>{{ column.label }}</template>
          </h2>
          <ul v-show="!narrow || open === column.id" :id="`ft4-${column.id}`" class="ft4-links">
            <li v-for="link in column.links" :key="link.label">
              <FooterLink :link="link" class="ft4-link" />
            </li>
          </ul>
        </div>
      </nav>

      <div class="ft4-sign">
        <p class="sr-only">The Workshop, by Endless Studios</p>
        <div class="ft4-mark" aria-hidden="true">
          <div class="ft4-words" :class="{ 'ft4-arrive': !reduced && arrived(onScreen) }" :style="tile">
            <span v-for="(word, w) in words" :key="w" class="ft4-word">
              <span
                v-for="(t, i) in word"
                :key="i"
                class="ft4-tile"
                :class="{ 'ft4-turned': t.turned, 'ft4-wide': t.letter === 'W' }"
                :style="{ '--ft4-fw': t.width, '--ft4-i': w * 3 + i }"
              >
                <span class="ft4-card">
                  <span class="ft4-face ft4-front" :class="{ 'ft4-folded': t.fold && !t.turned }">{{ t.letter }}</span>
                  <span class="ft4-face ft4-back" :class="{ 'ft4-folded ft4-fold-tl': t.turned }">{{ t.letter }}</span>
                </span>
              </span>
            </span>
          </div>
        </div>
        <p class="ft4-by" aria-hidden="true">by Endless Studios</p>
      </div>

      <div class="ft4-end">
        <div class="ft4-group">
          <h2 class="ft4-group-head">Support</h2>
          <ul class="ft4-fine">
            <li v-for="link in help" :key="link.label"><FooterLink :link="link" class="ft4-link" /></li>
          </ul>
        </div>
        <div class="ft4-group">
          <h2 class="ft4-group-head">Policies</h2>
          <ul class="ft4-fine">
            <li v-for="link in legal" :key="link.label"><FooterLink :link="link" class="ft4-link" /></li>
          </ul>
        </div>
        <div class="ft4-notes">
          <p>{{ asu.line }} {{ asu.disclaimer }}</p>
          <p>
            {{ credit.before }}<FooterLink :link="credit.link" class="ft4-inline" />{{ credit.middle
            }}<FooterLink :link="credit.license" class="ft4-inline" />{{ credit.after }}
          </p>
        </div>
        <div class="ft4-last">
          <p class="ft4-copy">{{ copyright }}</p>
          <Languages class="ft4-langs" />
        </div>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.ft4 {
  display: grid;
  gap: 28px;
  padding-top: 4px;
  color: var(--k2-text);
}

/* One hairline where the section above ends, so white meets white on purpose. */
.ft4::before {
  position: absolute;
  inset: 0 0 auto;
  height: 1px;
  background: var(--k2-rule);
  content: '';
}

.ft4-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
}

.ft4-head {
  margin: 0 0 6px;
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.ft4-links,
.ft4-fine {
  display: grid;
}

/* A heading that opens its links, on a phone only. */
.ft4-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 48px;
  border-radius: 6px;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.ft4-toggle:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.ft4-chevron {
  width: 18px;
  height: 18px;
  transition: transform 250ms var(--k2-ease);
}

.ft4-toggle[aria-expanded='true'] .ft4-chevron {
  transform: rotate(180deg);
}

.ft4-link {
  font-size: 16px;
}

.ft4-link:hover {
  color: var(--k2-ink);
}

.ft4-sign {
  display: grid;
  gap: 14px;
}

/* The mark is its own container, so the tiles are measured on its width. */
.ft4-mark {
  container: ft4-mark / inline-size;
}

.ft4-words {
  --ft4-gap: 1.2cqi;
  /* One width unit: "Workshop" is 7.9 units across the phone's column. */
  --ft4-u: calc((100cqi - 7 * var(--ft4-gap)) / 7.9);
  display: grid;
  gap: var(--ft4-gap);
}

.ft4-word {
  display: flex;
  gap: var(--ft4-gap);
}

.ft4-tile {
  --ft4-f: var(--ft4-fw);
  width: calc(var(--ft4-u) * var(--ft4-f));
  height: calc(var(--ft4-u) * 1.26);
  perspective: 600px;
}

.ft4-card {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 500ms var(--k2-ease);
}

.ft4-face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 8px;
  font-family: var(--font-heading);
  font-size: calc(var(--ft4-u) * 1.02);
  font-weight: 700;
  line-height: 1;
  /* Lifts the shared baseline a little, so the p's tail keeps air above the tile's edge. */
  padding-bottom: calc(var(--ft4-u) * 0.05);
  backface-visibility: hidden;
}

/* The pale side of the paper, the kit's ink on it. */
.ft4-front {
  background: var(--ft4-front);
  color: var(--k2-ink);
}

/* The strong side: what a tile shows when it is turned over. */
.ft4-back {
  background: var(--ft4-back);
  color: #fff;
  transform: rotateY(180deg);
}

/* A folded corner, on three tiles only. It is small enough never to reach a letter. */
.ft4-folded {
  --ft4-fold: clamp(8px, calc(var(--ft4-u) * 0.2), 20px);
  background:
    linear-gradient(225deg, transparent 50%, var(--ft4-turn) 50%) top right / var(--ft4-fold) var(--ft4-fold) no-repeat,
    var(--ft4-bg);
  clip-path: polygon(0 0, calc(100% - var(--ft4-fold)) 0, 100% var(--ft4-fold), 100% 100%, 0 100%);
}

.ft4-front.ft4-folded {
  --ft4-bg: var(--ft4-front);
}

/* The turned tile: its fold on the other corner, showing the pale side it was turned from. */
.ft4-back.ft4-fold-tl {
  --ft4-fold: clamp(11px, calc(var(--ft4-u) * 0.27), 28px);
  background:
    linear-gradient(135deg, transparent 50%, var(--ft4-front) 50%) top left / var(--ft4-fold) var(--ft4-fold) no-repeat,
    var(--ft4-back);
  clip-path: polygon(var(--ft4-fold) 0, 100% 0, 100% 100%, 0 100%, 0 var(--ft4-fold));
}

.ft4-turned .ft4-card {
  transform: rotateY(180deg);
}

@media (hover: hover) {
  .ft4-tile:hover .ft4-card {
    transform: rotateY(180deg);
  }

  .ft4-turned:hover .ft4-card {
    transform: none;
  }
}

/* Arrival: the strong side passes along the name once, from T to p, where it stays. */
.ft4-arrive .ft4-card {
  animation: ft4-pass 480ms var(--k2-ease) calc(var(--ft4-i) * 40ms) backwards;
  animation-play-state: var(--kit-play);
}

.ft4-arrive .ft4-turned .ft4-card {
  animation-name: ft4-land;
}

@keyframes ft4-pass {
  0%,
  100% {
    transform: none;
  }

  50% {
    transform: rotateY(180deg);
  }
}

@keyframes ft4-land {
  from {
    transform: none;
  }

  to {
    transform: rotateY(180deg);
  }
}

.ft4-by {
  margin: 0;
  color: var(--k2-muted);
  font-size: 16px;
}

.ft4-end {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 16px;
  padding-top: 28px;
  border-top: 1px solid var(--k2-rule);
  font-size: 14px;
  line-height: 1.5;
}

.ft4-group-head {
  margin: 0 0 4px;
  color: var(--k2-ink);
  font-size: 14px;
  font-weight: 600;
}

.ft4-fine .ft4-link {
  font-size: 15px;
}

.ft4-notes {
  display: grid;
  grid-column: 1 / -1;
  align-content: start;
  gap: 12px;
  color: var(--k2-muted);
}

.ft4-notes p {
  max-width: 62ch;
  margin: 0;
}

.ft4-notes .ft4-inline {
  display: inline;
  min-height: 0;
  text-decoration: underline;
  white-space: nowrap;
}

.ft4-last {
  display: flex;
  grid-column: 1 / -1;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
  color: var(--k2-muted);
}

.ft4-copy {
  margin: 0;
}

.ft4-langs {
  color: var(--k2-text);
}

@container kit-section (min-width: 640px) {
  .ft4 {
    gap: 56px;
  }

  .ft4-columns {
    gap: 24px 16px;
  }

  .ft4-words {
    --ft4-gap: 0.33cqi;
    --ft4-space: 2.2cqi;
    --ft4-u: calc((100cqi - 9 * var(--ft4-gap) - var(--ft4-space)) / 11);
    display: flex;
    gap: var(--ft4-space);
  }

  .ft4-tile.ft4-wide {
    --ft4-f: 1.24;
  }

  .ft4-end {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px 32px;
    margin-top: -24px;
  }

  .ft4-notes {
    grid-column: 3 / -1;
    grid-row: 1;
    gap: 16px;
  }
}

@container kit-section (min-width: 1024px) {
  .ft4-columns {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ft4-card,
  .ft4-chevron {
    transition: none;
  }
}
</style>
