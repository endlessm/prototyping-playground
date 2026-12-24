<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { domainList } from '../_kit/tokens'
import flag from './art/clay-steps-flag.webp'
import { playbookPages, training } from './content'

// Teach: the material itself, drawn as interface. The Educator Training to start from (nothing started yet), and a
// shelf with one playbook per program; the open playbook shows its first page: the program's own sessions and what
// learners make in each. Choosing another playbook opens it. It lays itself out by its own width.
const tone = {
  Explore: { soft: '#eff6ff', ink: '#1d4ed8', spine: '#3b82f6' },
  Core: { soft: '#f5f3ff', ink: '#6d28d9', spine: '#8b5cf6' },
  More: { soft: '#f0fdfa', ink: '#0f766e', spine: '#14b8a6' },
} as const

const shelfTitle = useId()
const openId = ref(playbookPages[0]!.id)
const page = computed(() => playbookPages.find((book) => book.id === openId.value)!)
const leadLabel = computed(() => (page.value.unit === 'workshops' ? 'Workshop' : page.value.unit === 'milestones' ? 'Milestone' : 'Session'))

// Explore: Threadbare's workshops are led by their domain, in the app's domain colours.
const domain = (label: string) => domainList.find((entry) => entry.label === label)
const paint = (level: keyof typeof tone) => ({
  '--ht-soft': tone[level].soft,
  '--ht-ink': tone[level].ink,
  '--ht-spine': tone[level].spine,
})
</script>

<template>
  <div class="ht-place">
    <div class="ht-window" role="group" aria-label="Educator Training and the playbooks">
      <div class="ht-chrome" aria-hidden="true">
        <span class="ht-dots"><i /><i /><i /></span>
        <span class="ht-address">
          <UIcon name="i-lucide-lock" class="ht-lock" />Playbooks · {{ page.level }}: {{ page.game }}
        </span>
      </div>

      <div class="ht-body">
        <div class="ht-side">
          <div class="ht-training">
            <img class="ht-art" :src="flag" alt="" draggable="false" />
            <p class="ht-tag"><i class="ht-pip" />Start here</p>
            <p class="ht-name">{{ training.name }}</p>
            <p class="ht-line">Learn to run a program before your first session.</p>
            <ol class="ht-parts">
              <li v-for="(part, i) in training.parts" :key="part">
                <span class="ht-count">{{ i + 1 }}</span>{{ part }}
              </li>
            </ol>
            <p class="ht-note">{{ training.parts.length }} parts · {{ training.note }} · A certificate when you finish</p>
          </div>

          <div class="ht-shelf-place">
            <p :id="shelfTitle" class="ht-shelf-title">Playbooks</p>
            <div class="ht-shelf" role="group" :aria-labelledby="shelfTitle">
              <button
                v-for="book in playbookPages"
                :key="book.id"
                type="button"
                class="ht-book"
                :style="paint(book.level)"
                :aria-pressed="book.id === openId"
                @click="openId = book.id"
              >
                <span class="ht-spine" aria-hidden="true" />
                <span class="ht-book-name"><span class="ht-level">{{ book.level }}:</span> {{ book.game }}</span>
                <span class="ht-book-size">{{ book.count }} {{ book.unit }} · {{ book.ages.replace('Ages ', '') }}</span>
              </button>
            </div>
          </div>
        </div>

        <div :key="page.id" class="ht-page" :style="paint(page.level)" aria-live="polite">
          <div class="ht-head">
            <p class="ht-kicker">Playbook</p>
            <p class="ht-title"><span class="ht-level">{{ page.level }}:</span> {{ page.game }}</p>
            <p class="ht-about">{{ page.about }}</p>
            <p class="ht-facts">
              <span class="ht-fact"><strong>{{ page.count }}</strong> {{ page.unit }}</span>
              <span class="ht-fact">{{ page.ages }}</span>
            </p>
          </div>
          <div class="ht-table" role="table" :aria-label="`${page.level}: ${page.game}, first page`">
            <div class="ht-row ht-row-head" role="row">
              <span role="columnheader">{{ leadLabel }}</span>
              <span role="columnheader" class="ht-makes-head">Learners make</span>
            </div>
            <div v-for="row in page.rows" :key="row.lead + row.title" class="ht-row" role="row">
              <span role="cell" class="ht-what">
                <span
                  v-if="domain(row.lead)"
                  class="ht-domain"
                  :style="{ '--ht-dot': domain(row.lead)!.color, '--ht-dot-ink': domain(row.lead)!.ink }"
                  >{{ row.lead }}</span
                >
                <span v-else class="ht-lead" aria-hidden="true">{{ row.lead }}</span>
                <span class="ht-row-title">{{ row.title }}</span>
              </span>
              <span role="cell" class="ht-makes">{{ row.makes }}</span>
            </div>
            <p v-if="page.more" class="ht-more">{{ page.more }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ht-place {
  container: hero-teach / inline-size;
  width: 100%;
}

.ht-window {
  /* A hero may let the window run past the page's edge by --hero-bleed; its content keeps the room it measured. */
  margin-right: calc(-1 * var(--hero-bleed, 0px));
  overflow: hidden;
  border: 1px solid #0f172914;
  border-radius: var(--kit-radius-lg, 20px);
  background: #fff;
  box-shadow:
    0 24px 48px -16px #0f172a33,
    0 4px 12px #0f172a0d;
  text-align: left;
}

.ht-chrome {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 40px;
  padding: 0 calc(14px + var(--hero-bleed, 0px)) 0 14px;
  border-bottom: 1px solid #0f17290f;
  background: #f8fafc;
}

.ht-dots {
  display: flex;
  gap: 6px;
}

.ht-dots i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #e2e8f0;
}

.ht-address {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin-inline: auto;
  padding: 4px 14px;
  overflow: hidden;
  border-radius: 999px;
  background: #fff;
  color: var(--ui-text-muted);
  font-size: 12px;
  white-space: nowrap;
  text-overflow: ellipsis;
  box-shadow: inset 0 0 0 1px #0f172914;
}

.ht-lock {
  flex: none;
  width: 12px;
  height: 12px;
}

.ht-body {
  display: grid;
  gap: 14px;
  padding: 14px calc(14px + var(--hero-bleed, 0px)) 14px 14px;
}

.ht-side {
  display: grid;
  gap: 14px;
  align-content: start;
  min-width: 0;
}

/* The training: a course nobody has started yet, so every part is plain. */
.ht-training {
  position: relative;
  padding: 18px;
  border-radius: var(--kit-radius-md, 12px);
  background: linear-gradient(160deg, #eff6ff, #fff 70%);
  box-shadow: inset 0 0 0 1px #1d4ed81f;
}

.ht-art {
  position: absolute;
  top: -6px;
  right: 6px;
  width: 72px;
  height: 72px;
  object-fit: contain;
  filter: drop-shadow(0 10px 8px #0d142929);
  animation: ht-bob 5s ease-in-out infinite alternate;
  animation-play-state: var(--kit-play, running);
}

.ht-tag {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 600;
}

.ht-pip {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3b82f6;
}

.ht-name {
  max-width: calc(100% - 64px);
  margin: 6px 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.ht-line {
  margin: 6px 0 0;
  color: var(--ui-text-toned);
  font-size: 14px;
  line-height: 20px;
}

.ht-parts {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.ht-parts li {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 30px;
  color: var(--ui-text-toned);
  font-size: 14px;
}

.ht-count {
  display: grid;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  color: var(--ui-text-toned);
  font-size: 12px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px #0f17291f;
  place-items: center;
}

.ht-note {
  margin: 10px 0 0;
  color: var(--ui-text-muted);
  font-size: 12px;
  line-height: 17px;
}

.ht-shelf-title {
  margin: 4px 0 8px;
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 700;
}

.ht-shelf {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

/* A playbook on the shelf: a coloured spine and its program on the cover. The open one stands out. */
.ht-book {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  min-height: 56px;
  padding: 8px 10px 8px 20px;
  overflow: hidden;
  border: 0;
  border-radius: var(--kit-radius-sm, 6px) var(--kit-radius-md, 12px) var(--kit-radius-md, 12px)
    var(--kit-radius-sm, 6px);
  background: #fff;
  box-shadow: inset 0 0 0 1px #0f17291a;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.15s ease-out,
    box-shadow 0.15s ease-out;
}

.ht-book:hover {
  background: var(--ht-soft);
}

.ht-book[aria-pressed='true'] {
  background: var(--ht-soft);
  box-shadow:
    inset 0 0 0 2px var(--ht-ink),
    0 6px 16px #0f172a14;
}

.ht-book:focus-visible {
  outline: 2px solid var(--ht-ink);
  outline-offset: 2px;
}

.ht-spine {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 8px;
  background: var(--ht-spine);
}

.ht-book-name {
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 600;
  line-height: 17px;
}

.ht-level {
  color: var(--ht-ink);
}

.ht-book-size {
  color: var(--ui-text-muted);
  font-size: 12px;
  line-height: 16px;
}

/* The open playbook's first page. */
.ht-page {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 18px;
  border-radius: var(--kit-radius-md, 12px);
  background: #fff;
  box-shadow: inset 0 0 0 1px #0f172914;
  animation: ht-in 0.35s ease-out both;
}

.ht-head {
  padding-bottom: 14px;
  border-bottom: 1px solid #0f172914;
}

.ht-kicker {
  margin: 0;
  color: var(--ht-ink);
  font-size: 12px;
  font-weight: 600;
}

.ht-title {
  margin: 4px 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.ht-about {
  margin: 6px 0 0;
  color: var(--ui-text-toned);
  font-size: 14px;
  line-height: 20px;
}

.ht-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 10px 0 0;
}

.ht-fact {
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--ht-soft);
  color: var(--ht-ink);
  font-size: 12px;
  font-weight: 600;
}

.ht-table {
  display: flex;
  flex-direction: column;
}

.ht-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  padding: 9px 0;
  border-bottom: 1px solid #0f17290d;
}

.ht-row-head {
  padding: 10px 0 6px;
  color: var(--ui-text-muted);
  font-size: 12px;
  font-weight: 600;
}

/* One column on a phone: a header over it would sit on the tags, not the names. Screen readers still get it. */
@container hero-teach (max-width: 599px) {
  .ht-row-head {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

.ht-makes-head {
  display: none;
}

.ht-what {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

/* The tag before each name sits in one column, so every name starts at the same x. */
.ht-lead {
  display: grid;
  flex: none;
  width: 32px;
  height: 24px;
  border-radius: 999px;
  background: #fff;
  color: var(--ui-text-toned);
  font-size: 12px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px #0f17291f;
  place-items: center;
}

.ht-domain {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  width: 104px;
  color: var(--ht-dot-ink);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.ht-domain::before {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ht-dot);
  content: '';
}

.ht-row-title {
  min-width: 0;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
  line-height: 19px;
}

.ht-makes {
  color: var(--ui-text-toned);
  font-size: 13px;
  line-height: 18px;
}

.ht-more {
  margin: 10px 0 0;
  color: var(--ui-text-muted);
  font-size: 13px;
}

/* Some room: the training and the shelf side by side over the page, the four books in one row. */
@container hero-teach (min-width: 600px) {
  .ht-side {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
  }

  .ht-row {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 16px;
    align-items: center;
  }

  .ht-makes-head {
    display: block;
  }
}

/* Plenty of room: the training and the shelf in a column on the left, the open page on the right. */
@container hero-teach (min-width: 720px) {
  .ht-body {
    grid-template-columns: 292px minmax(0, 1fr);
    gap: 16px;
    padding: 16px calc(16px + var(--hero-bleed, 0px)) 16px 16px;
  }

  .ht-side {
    grid-template-columns: minmax(0, 1fr);
  }

  .ht-shelf {
    gap: 6px;
  }

  .ht-page {
    padding: 22px 24px;
  }

  .ht-title {
    font-size: 28px;
  }
}

@keyframes ht-bob {
  from {
    transform: translateY(-4px) rotate(-3deg);
  }
  to {
    transform: translateY(4px) rotate(3deg);
  }
}

@keyframes ht-in {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ht-art,
  .ht-page {
    animation: none;
  }

  .ht-book {
    transition: none;
  }
}
</style>
