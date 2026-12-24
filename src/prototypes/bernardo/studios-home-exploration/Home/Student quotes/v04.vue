<!-- @studio-id 7e6ag3hqk7fyy377 -->
<!-- One voice at a time: one student's words fill the section in large type, the words that carry them in ink and the rest quieter; three names at the foot choose the voice, and it moves on by itself, line after line. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { papers } from '../_kit2/tokens'
import { heading, lede, voices, type Part } from '../_student-quotes/r2-voices'

const active = ref(0)
// The voice that is leaving, kept on screen while its lines slide out.
const previous = ref<number | null>(null)
// Pointer or focus inside the section: the voice stays.
const held = ref(false)
// Once a person picks a voice, a screen reader hears the change; while it moves by itself, it doesn't.
const told = ref(false)
const stage = ref<HTMLElement>()
let clear: ReturnType<typeof setTimeout> | undefined

// Each quote as its parts, every part on a line of its own, each word with its place in the quote.
const quotes = voices.map((voice) => {
  const parts: { strong: boolean; words: (Part & { index: number })[] }[] = []
  voice.words.forEach((word, index) => {
    const last = parts.at(-1)
    const item = { ...word, index }
    if (last && parts.length - 1 === word.part) last.words.push(item)
    else parts.push({ strong: word.strong, words: [item] })
  })
  return { voice, parts, count: voice.words.length }
})

const lines = ref<number[][]>(quotes.map((quote) => Array.from({ length: quote.count }, () => 0)))

function show(index: number, byPerson = false) {
  if (byPerson) told.value = true
  if (index === active.value) return
  previous.value = active.value
  active.value = index
  clearTimeout(clear)
  clear = setTimeout(() => (previous.value = null), 1200)
}

function next() {
  show((active.value + 1) % voices.length)
}

// Which line each word sits on, so the lines can leave and arrive one after the other.
function measure() {
  if (!stage.value) return
  lines.value = quotes.map((_, q) => {
    const words = [...stage.value!.querySelectorAll<HTMLElement>(`[data-q="${q}"] .sq4-word`)]
    let line = -1
    let top = -Infinity
    return words.map((word) => {
      const at = word.getBoundingClientRect().top
      if (at > top + 4) {
        line += 1
        top = at
      }
      return line
    })
  })
}

let observer: ResizeObserver | undefined
onMounted(async () => {
  await document.fonts?.ready
  measure()
  observer = new ResizeObserver(measure)
  if (stage.value) observer.observe(stage.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(clear)
})

const ground = papers.cobalt.paper
</script>

<template>
  <Sheet :ground="ground">
    <template #default="{ running, reduced }">
      <div
        class="sq4"
        @pointerenter="held = true"
        @pointerleave="held = false"
        @focusin="held = true"
        @focusout="held = false"
      >
        <Title class="sq4-head" :title="heading" :lede="lede" size="md" />

        <div ref="stage" class="sq4-stage" :aria-live="told ? 'polite' : 'off'">
          <figure
            v-for="(quote, q) in quotes"
            :id="`sq4-quote-${quote.voice.id}`"
            :key="quote.voice.id"
            :data-q="q"
            class="sq4-quote"
            :class="{ 'sq4-on': q === active, 'sq4-off': q === previous }"
            :aria-hidden="q === active ? undefined : 'true'"
          >
            <blockquote class="sq4-words">
              <p>
                <span v-for="(part, p) in quote.parts" :key="p" class="sq4-part" :class="{ 'sq4-strong': part.strong }"
                  ><template v-for="word in part.words" :key="word.index"
                    ><span class="sq4-word" :style="{ '--l': lines[q]?.[word.index] ?? 0 }">{{
                      (word.index === 0 ? '“' : '') + word.text + (word.index === quote.count - 1 ? '”' : '')
                    }}</span
                    >{{ ' ' }}</template
                  ></span
                >
              </p>
            </blockquote>
            <figcaption class="sq4-said">{{ quote.voice.name }} · {{ quote.voice.school }}</figcaption>
          </figure>
        </div>

        <div class="sq4-foot">
          <div class="sq4-choose">
            <ul class="sq4-names">
              <li v-for="(voice, q) in voices" :key="voice.id">
                <button
                  type="button"
                  class="sq4-name"
                  :class="{ 'sq4-name-on': q === active }"
                  :aria-pressed="q === active"
                  :aria-controls="`sq4-quote-${voice.id}`"
                  @click="show(q, true)"
                >
                  <span class="sq4-track" aria-hidden="true">
                    <span
                      v-if="q === active"
                      :key="`${active}-${reduced}`"
                      class="sq4-time"
                      :class="{ 'sq4-time-still': reduced }"
                      :style="{ animationPlayState: running && !held ? 'running' : 'paused' }"
                      @animationend="next"
                    />
                  </span>
                  <span class="sq4-face-box">
                    <img class="sq4-face" :src="voice.portrait" alt="" width="64" height="64" />
                  </span>
                  <span class="sq4-who">
                    <span class="sq4-person">{{ voice.name }}</span>
                    <span class="sq4-school">{{ voice.school }}</span>
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div class="sq4-action">
          <Action label="Create free account" />
        </div>
      </div>
    </template>
  </Sheet>
</template>

<style scoped>
.sq4 {
  --sq4-quiet: #5d6f9c;
  --sq4-rule: #1a439f33;
  --sq4-time: #d03d0b;
  display: grid;
}

.sq4-stage {
  display: grid;
  margin-top: 32px;
}

/* On a phone the student's words own the section: the heading steps down. */
.sq4-head :deep(.k2-title) {
  font-size: 24px;
  line-height: 28px;
}

@container kit-section (min-width: 640px) {
  .sq4-head :deep(.k2-title) {
    font-size: 34px;
    line-height: 1.12;
  }
}

@container kit-section (min-width: 1024px) {
  .sq4-head :deep(.k2-title) {
    font-size: 40px;
    line-height: 1.08;
  }
}

.sq4-quote {
  grid-area: 1 / 1;
  margin: 0;
  visibility: hidden;
}

.sq4-on,
.sq4-off {
  visibility: visible;
}

.sq4-words {
  margin: 0;
}

.sq4-words p {
  margin: 0;
  color: var(--sq4-quiet);
  font-family: var(--font-heading);
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

/* Every part of a quote starts a line: the words that carry it read as one block of ink. */
.sq4-part {
  display: block;
  text-wrap: balance;
}

/* The opening mark hangs outside the column, so the letters align with the title. */
.sq4-part:first-child {
  text-indent: -0.4em;
}

.sq4-strong {
  color: var(--k2-ink);
}

/* The sentences around the words that carry the quote are lighter as well as quieter. */
.sq4-part:not(.sq4-strong) {
  font-weight: 500;
}

.sq4-word {
  display: inline-block;
  text-indent: 0;
  opacity: 0;
  transform: translateY(0.45em);
  transition:
    transform 0.5s var(--k2-ease),
    opacity 0.4s var(--k2-ease);
}

.sq4-on .sq4-word {
  opacity: 1;
  transform: none;
  transition-delay: calc(260ms + var(--l) * 70ms);
}

.sq4-off .sq4-word {
  opacity: 0;
  transform: translateY(-0.35em);
  transition-duration: 0.32s;
  transition-delay: calc(var(--l) * 45ms);
}

/* On a phone the attribution sits under the quote; from a tablet up the names below carry it. */
.sq4-said {
  margin-top: 16px;
  color: var(--sq4-quiet);
  font-size: 14px;
  line-height: 20px;
  opacity: 0;
  transition: opacity 0.4s var(--k2-ease);
}

.sq4-on .sq4-said {
  opacity: 1;
  transition-delay: 0.5s;
}

.sq4-foot {
  display: grid;
  gap: 32px;
  margin-top: 28px;
}

/* On a phone: three faces and first names in a row. */
.sq4-names {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.sq4-name {
  display: grid;
  grid-template-areas:
    'face'
    'who'
    'track';
  justify-items: start;
  row-gap: 8px;
  width: 100%;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--k2-ink);
  text-align: start;
  cursor: pointer;
}

.sq4-name:focus-visible {
  border-radius: 8px;
  outline: 2px solid var(--k2-ink);
  outline-offset: 6px;
}

.sq4-track {
  display: grid;
  grid-area: track;
  align-items: center;
  width: 100%;
  height: 4px;
}

/* A hairline when waiting, a 4px orange line filling with the time left when chosen. */
.sq4-track::before {
  height: 1px;
  background: var(--sq4-rule);
  content: '';
  grid-area: 1 / 1;
}

.sq4-name-on .sq4-track::before {
  height: 4px;
  border-radius: 2px;
  background: #d03d0b33;
}

.sq4-time {
  grid-area: 1 / 1;
  height: 4px;
  border-radius: 2px;
  background: var(--sq4-time);
  transform-origin: left center;
  animation: sq4-time 9s linear both;
}

.sq4-time-still {
  animation: none;
}

@keyframes sq4-time {
  from {
    transform: scaleX(0.04);
  }

  to {
    transform: scaleX(1);
  }
}

/* The box keeps the chosen size, so nothing moves when the choice changes. */
.sq4-face-box {
  display: grid;
  grid-area: face;
  place-items: center start;
  width: 56px;
  height: 56px;
}

.sq4-face {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 1px #17181c1a;
  transform: scale(0.714);
  transform-origin: left center;
  transition: transform 0.4s var(--k2-ease);
}

.sq4-name-on .sq4-face {
  transform: none;
}

.sq4-who {
  display: grid;
  grid-area: who;
  gap: 1px;
  line-height: 1.3;
}

.sq4-person {
  color: #52658a;
  font-size: 16px;
  font-weight: 500;
}

.sq4-name-on .sq4-person {
  color: var(--k2-ink);
  font-weight: 700;
}

.sq4-school {
  display: none;
  color: var(--sq4-quiet);
  font-size: 14px;
}

@media (hover: hover) {
  .sq4-name:hover .sq4-face {
    transform: scale(0.8);
  }

  .sq4-name:hover .sq4-person {
    color: var(--k2-ink);
  }

  .sq4-name-on:hover .sq4-face {
    transform: none;
  }
}

.sq4-action,
.sq4-action :deep(.k2-action) {
  display: grid;
}

.sq4-action {
  margin-top: 32px;
}

/* The page's 8px corner. */
.sq4-action :deep(.k2-action) {
  border-radius: 8px;
}

@container kit-section (min-width: 640px) {
  .sq4-stage {
    margin-top: 48px;
  }

  .sq4-words p {
    font-size: 40px;
    line-height: 1.14;
  }

  .sq4-names {
    column-gap: 28px;
  }

  /* From a tablet up: the track on top, face, name and university beside each other. */
  .sq4-name {
    grid-template-columns: 64px minmax(0, 1fr);
    grid-template-areas:
      'track track'
      'face who';
    align-items: center;
    column-gap: 12px;
    row-gap: 16px;
  }

  .sq4-face-box {
    width: 64px;
    height: 64px;
  }

  .sq4-face {
    width: 64px;
    height: 64px;
    transform: scale(0.6875);
    /* A waiting face shrinks towards its name, so every face sits 12px from its caption. */
    transform-origin: right center;
  }

  .sq4-school {
    display: block;
  }

  .sq4-said {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .sq4-foot {
    margin-top: 48px;
  }

  .sq4-action,
  .sq4-action :deep(.k2-action) {
    display: inline-flex;
  }
}

@container kit-section (min-width: 1024px) {
  .sq4-words p {
    font-size: clamp(44px, 3.6cqw, 52px);
    letter-spacing: -0.03em;
    line-height: 1.115;
  }

  .sq4-part {
    max-width: 23em;
  }

  .sq4-foot {
    display: block;
  }

  .sq4-names {
    column-gap: 32px;
  }

  /* The action stands at the top right, level with the title, apart from the orange of the timer. */
  .sq4 {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 64px;
  }

  .sq4-head {
    grid-area: 1 / 1;
  }

  .sq4-action {
    grid-area: 1 / 2;
    align-self: end;
    margin-top: 0;
  }

  .sq4-stage,
  .sq4-foot {
    grid-column: 1 / -1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sq4-word,
  .sq4-face {
    transition: none;
  }
}
</style>
