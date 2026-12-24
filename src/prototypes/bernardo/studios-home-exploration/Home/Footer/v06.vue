<!-- @studio-id 5kayp1w6b69qjd9n -->
<!-- The short one: four large words that each open their three links, one legal line, and The Workshop's name drawn as one thin line that writes itself once and rests as a finished word. -->
<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import { choicePaper } from '../_kit2/tokens'
import FooterLink from '../_footer/FooterLink.vue'
import Languages from '../_footer/r2-Languages.vue'
import { drawnName } from '../_footer/r2-drawn'
import { asu, columns, copyright, credit, help, legal } from '../_footer/links'

// One way in is always open, so the row under the words is never empty and the footer never changes height.
const open = ref(columns[0]!.id)
function choose(id: typeof open.value) {
  open.value = id
}
function point(event: PointerEvent, id: typeof open.value) {
  if (event.pointerType === 'mouse') choose(id)
}

// The line writes the name the first time the footer comes on screen, then stays written.
let seen = false
function arrived(onScreen: boolean) {
  if (onScreen) seen = true
  return seen
}
</script>

<template>
  <Sheet v-slot="{ onScreen, reduced }" as="footer" space="tight" label="Footer">
    <div class="ft6">
      <nav class="ft6-ways" aria-label="Explore The Workshop">
        <template v-for="column in columns" :key="column.id">
          <h2 class="ft6-way" :style="{ '--ft6-ink': choicePaper[column.id].ink }">
            <button
              type="button"
              class="ft6-word"
              :aria-expanded="open === column.id"
              :aria-controls="`ft6-${column.id}`"
              @click="choose(column.id)"
              @focus="choose(column.id)"
              @pointerenter="point($event, column.id)"
            >
              {{ column.label }}
            </button>
          </h2>
          <ul v-show="open === column.id" :id="`ft6-${column.id}`" class="ft6-links" :aria-label="column.label">
            <li v-for="link in column.links" :key="link.label">
              <FooterLink :link="link" class="ft6-link" />
            </li>
          </ul>
        </template>
      </nav>

      <div class="ft6-sign">
        <p class="sr-only">The Workshop, by Endless Studios</p>
        <svg
          class="ft6-mark"
          :class="{ 'ft6-write': !reduced && arrived(onScreen) }"
          :viewBox="drawnName.viewBox"
          aria-hidden="true"
        >
          <path :d="drawnName.d" pathLength="1" />
        </svg>
        <p class="ft6-by" aria-hidden="true">by Endless Studios</p>
      </div>

      <div class="ft6-end">
        <div class="ft6-line">
          <div class="ft6-group">
            <h2 class="ft6-label">Support</h2>
            <ul class="ft6-list">
              <li v-for="link in help" :key="link.label"><FooterLink :link="link" class="ft6-small" /></li>
            </ul>
          </div>
          <div class="ft6-group ft6-policies">
            <h2 class="ft6-label">Policies</h2>
            <ul class="ft6-list">
              <li v-for="link in legal" :key="link.label"><FooterLink :link="link" class="ft6-small" /></li>
            </ul>
          </div>
          <Languages class="ft6-langs ft6-wide-only" />
        </div>
        <div class="ft6-notes">
          <p>{{ asu.line }} {{ asu.disclaimer }}</p>
          <div class="ft6-credits">
            <p>
              {{ credit.before }}<FooterLink :link="credit.link" class="ft6-inline" />{{ credit.middle
              }}<FooterLink :link="credit.license" class="ft6-inline" />{{ credit.after }}
            </p>
            <div class="ft6-last">
              <p class="ft6-copy">{{ copyright }}</p>
              <Languages class="ft6-phone-only" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.ft6 {
  display: grid;
  gap: 28px;
  padding-top: 4px;
  color: var(--k2-text);
}

/* One hairline where the section above ends, so white meets white on purpose. */
.ft6::before {
  position: absolute;
  inset: 0 0 auto;
  height: 1px;
  background: var(--k2-rule);
  content: '';
}

/* The four words on one shared line, the open one marked on it; under the line, the open word's links. */
.ft6-ways {
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  gap: 0 12px;
}

.ft6-ways::after {
  grid-row: 2;
  grid-column: 1 / -1;
  height: 1px;
  margin-top: -1px;
  background: var(--k2-rule);
  content: '';
}

.ft6-way {
  margin: 0;
}

.ft6-word {
  min-height: 48px;
  border-bottom: 3px solid transparent;
  color: var(--ft6-ink);
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  cursor: pointer;
  transition: border-color 250ms var(--k2-ease);
}

.ft6-word[aria-expanded='true'] {
  border-bottom-color: var(--ft6-ink);
}

.ft6-word:focus-visible {
  border-radius: 6px;
  outline: 2px solid var(--ft6-ink);
  outline-offset: 4px;
}

.ft6-links {
  display: grid;
  grid-row: 3;
  grid-column: 1 / -1;
  align-content: start;
  min-height: 140px;
  padding-top: 8px;
  animation: ft6-show 250ms var(--k2-ease);
}

.ft6-link {
  font-size: 17px;
}

.ft6-link:hover {
  color: var(--k2-ink);
}

@keyframes ft6-show {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

/* The name, written by one thin line. The still is the finished word. */
.ft6-sign {
  display: grid;
  gap: 12px;
}

.ft6-mark {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.ft6-mark path {
  fill: none;
  stroke: var(--k2-ink);
  stroke-width: 8;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
}

.ft6-write path {
  animation: ft6-write 2200ms cubic-bezier(0.45, 0, 0.25, 1) 200ms backwards;
  animation-play-state: var(--kit-play);
}

@keyframes ft6-write {
  from {
    stroke-dashoffset: 1;
  }

  to {
    stroke-dashoffset: 0;
  }
}

.ft6-by {
  justify-self: end;
  margin: 0;
  color: var(--k2-muted);
  font-size: 16px;
}

.ft6-end {
  display: grid;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid var(--k2-rule);
  font-size: 14px;
  line-height: 1.5;
}

.ft6-line {
  display: grid;
  gap: 8px;
}

.ft6-group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 16px;
}

.ft6-label {
  margin: 0;
  color: var(--k2-ink);
  font-size: 14px;
  font-weight: 600;
}

.ft6-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0 16px;
}

.ft6-small {
  font-size: 15px;
}

/* On a phone the four policies sit two by two under their heading. */
.ft6-policies {
  display: grid;
}

.ft6-policies .ft6-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
}

.ft6-small:hover {
  color: var(--k2-ink);
}

.ft6-notes {
  display: grid;
  gap: 8px;
  color: var(--k2-muted);
}

.ft6-notes p {
  max-width: 64ch;
  margin: 0;
}

.ft6-notes .ft6-inline {
  display: inline;
  min-height: 0;
  text-decoration: underline;
  white-space: nowrap;
}

.ft6-last {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 24px;
}

.ft6-credits {
  display: grid;
  gap: 8px;
}

/* The languages close the policies' line on wide screens and the copyright's line on a phone. */
.ft6-line .ft6-wide-only {
  display: none;
}

.ft6-phone-only {
  color: var(--k2-text);
}

@container kit-section (min-width: 640px) {
  .ft6 {
    gap: 36px;
  }

  .ft6-end {
    margin-top: -12px;
  }

  .ft6-ways {
    gap: 0 48px;
  }

  .ft6-word {
    min-height: 0;
    padding-bottom: 14px;
    font-size: 48px;
  }

  /* The open word's three links, one group under the line. */
  .ft6-links {
    display: flex;
    grid-row: 3;
    gap: 0 24px;
    min-height: 60px;
    padding-top: 12px;
  }

  .ft6-link {
    font-size: 18px;
  }

  .ft6-mark path {
    stroke-width: 4.4;
  }

  .ft6-line {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 12px 40px;
  }

  .ft6-policies,
  .ft6-policies .ft6-list {
    display: flex;
  }

  .ft6-line .ft6-langs {
    display: inline-flex;
    margin-left: auto;
    color: var(--k2-text);
  }

  .ft6-last .ft6-phone-only {
    display: none;
  }

  .ft6-notes {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    gap: 8px 48px;
  }

  /* The art credit and the copyright, set together against the right edge. */
  .ft6-credits {
    display: grid;
    align-content: start;
    justify-items: end;
    gap: 8px;
    text-align: right;
  }
}

@container kit-section (min-width: 1024px) {
  .ft6-word {
    font-size: 64px;
  }

  .ft6-mark path {
    stroke-width: 4.1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ft6-links {
    animation: none;
  }

  .ft6-word {
    transition: none;
  }
}
</style>
