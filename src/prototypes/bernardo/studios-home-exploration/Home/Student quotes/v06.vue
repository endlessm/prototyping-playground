<!-- @studio-id m351bmnksdwyzqdg -->
<!-- Three letters: the three students' words on three sheets of paper of different sizes, laid overlapping on a butter table; the longer the words, the larger the sheet, and the one you point at comes to the front. On a phone, a stack you page through. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import Paper from '../_kit2/Paper.vue'
import { papers } from '../_kit2/tokens'
import { heading, lede, voices } from '../_student-quotes/r2-voices'

// Where each letter lies on the table, in % of the table's width (its height follows a 760 × 600 table). Faris's,
// the longest, is the largest and lies on top in the middle; Deborah's slides under it from the top left, Bassam's,
// the shortest, under its lower left, folded at the other corner. Every overlap falls on paper with no words on it, whichever letter is in front.
const lay = {
  deborah: { x: 0, y: 1.6, w: 41.5, h: 299, z: 1, fold: 36, corner: 'tl' },
  faris: { x: 38, y: 14.7, w: 62, h: 332, z: 3, fold: 36, corner: 'br' },
  bassam: { x: 3.3, y: 43.1, w: 38.8, h: 257, z: 2, fold: 36, corner: 'bl' },
} as const

// The letter pointed at or focused comes to the front.
const front = ref<string | null>(null)
const z = (id: keyof typeof lay) => (front.value === id ? 10 : lay[id].z)
// The letter on top: the one pointed at, else Faris's.
const onTop = computed(() => front.value ?? 'faris')

// On a phone the letters are a stack: the first in `order` is on top.
const order = ref(voices.map((voice) => voice.id))
const leaving = ref<string | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
function turn(step: 1 | -1) {
  if (leaving.value) return
  if (step === 1) {
    // The top letter slides out to the left, then goes under the others.
    leaving.value = order.value[0]!
    timer = setTimeout(() => {
      order.value = [...order.value.slice(1), order.value[0]!]
      leaving.value = null
    }, 320)
  } else {
    order.value = [order.value.at(-1)!, ...order.value.slice(0, -1)]
  }
}
onBeforeUnmount(() => clearTimeout(timer))
const depth = (id: string) => order.value.indexOf(id as (typeof order.value)[number])
const topName = computed(() => voices.find((voice) => voice.id === order.value[0])!.name)
const position = computed(() => voices.findIndex((voice) => voice.id === order.value[0]) + 1)

const ground = papers.butter.paper
</script>

<template>
  <Sheet :ground="ground">
    <div class="sq6">
      <div class="sq6-words">
        <Title class="sq6-title" :title="heading" :lede="lede" />
        <div class="sq6-act">
          <Action label="Create free account" />
        </div>
      </div>

      <!-- From a tablet up: three letters on the table. -->
      <div class="sq6-table">
        <Paper
          v-for="voice in voices"
          :key="voice.id"
          as="figure"
          color="chalk"
          :corner="lay[voice.id].corner"
          :fold="lay[voice.id].fold"
          lift
          tabindex="0"
          class="sq6-letter"
          :class="[`sq6-${voice.id}`, { 'sq6-front': front === voice.id, 'sq6-top': onTop === voice.id }]"
          :style="{
            left: `${lay[voice.id].x}%`,
            top: `${(lay[voice.id].y * 760) / 600}%`,
            width: `${lay[voice.id].w}%`,
            '--sq6-h': lay[voice.id].h,
            zIndex: z(voice.id),
          }"
          @pointerenter="front = voice.id"
          @pointerleave="front = null"
          @focus="front = voice.id"
          @blur="front = null"
        >
          <blockquote class="sq6-quote">
            <p>“{{ voice.quote }}”</p>
          </blockquote>
          <figcaption class="sq6-who">
            <img class="sq6-face" :src="voice.portrait" alt="" width="48" height="48" />
            <span class="sq6-person">
              <span class="sq6-name">{{ voice.name }}</span>
              <span class="sq6-school">{{ voice.school }}</span>
            </span>
          </figcaption>
        </Paper>
      </div>

      <!-- On a phone: the same letters as a stack to page through. -->
      <div class="sq6-stack-box">
        <div class="sq6-stack">
          <Paper
            v-for="voice in voices"
            :key="voice.id"
            as="figure"
            color="chalk"
            :corner="depth(voice.id) === 0 ? 'br' : 'none'"
            :fold="28"
            class="sq6-card"
            :class="{ 'sq6-card-leaving': leaving === voice.id }"
            :style="{ '--sq6-d': depth(voice.id), zIndex: 3 - depth(voice.id) }"
            :aria-hidden="depth(voice.id) === 0 ? undefined : 'true'"
          >
            <blockquote class="sq6-quote">
              <p>“{{ voice.quote }}”</p>
            </blockquote>
            <figcaption class="sq6-who">
              <img class="sq6-face" :src="voice.portrait" alt="" width="48" height="48" />
              <span class="sq6-person">
                <span class="sq6-name">{{ voice.name }}</span>
                <span class="sq6-school">{{ voice.school }}</span>
              </span>
            </figcaption>
          </Paper>
        </div>
        <div class="sq6-turn">
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-arrow-left"
            aria-label="Previous letter"
            class="sq6-arrow"
            @click="turn(-1)"
          />
          <span class="sq6-turn-note" aria-live="polite"
            ><span class="sq6-sr">{{ topName }}’s letter, </span>{{ position }} of {{ voices.length }}</span
          >
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-arrow-right"
            aria-label="Next letter"
            class="sq6-arrow"
            @click="turn(1)"
          />
        </div>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.sq6 {
  display: grid;
  gap: 40px;
}

/* On a phone: title, the stack of letters, then the action, so the section ends on the decision. */
.sq6-words {
  display: contents;
}

.sq6-act {
  display: grid;
  order: 3;
}

.sq6-act :deep(.k2-action) {
  display: grid;
  border-radius: 8px;
}

.sq6-title :deep(.k2-lede) {
  color: #4a4130;
}

@container kit-section (min-width: 1200px) {
  .sq6-title :deep(.k2-lede) {
    max-width: 360px;
    text-wrap: balance;
  }
}

/* The letters. The one on top is white card with one soft shadow; those under it are a warmer paper lying flat. */
.sq6-letter,
.sq6-card {
  display: grid;
  align-content: space-between;
  gap: 24px;
  margin: 0;
  background: #fdf5e3;
  box-shadow: 0 1px 2px #392a0c14;
}

.sq6-top,
.sq6-card {
  background: #fffefb;
  box-shadow:
    0 1px 2px #392a0c14,
    0 6px 16px #45310f17;
}

.sq6-letter :deep(.k2-turn),
.sq6-card :deep(.k2-turn) {
  background: #efe3c6;
}

.sq6-quote {
  margin: 0;
}

.sq6-quote p {
  margin: 0;
  color: var(--k2-ink);
  text-wrap: pretty;
}

.sq6-who {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sq6-face {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 1px #17181c1a;
}

.sq6-person {
  display: grid;
  gap: 1px;
  line-height: 1.3;
}

.sq6-name {
  color: var(--k2-ink);
  font-size: 15px;
  font-weight: 600;
}

.sq6-school {
  color: #6f6450;
  font-size: 14px;
}

/* The table is for wider sections; a phone gets the stack. */
.sq6-table {
  display: none;
}

.sq6-stack-box {
  display: grid;
  gap: 24px;
}

.sq6-stack {
  display: grid;
  padding: 0 0 20px;
}

.sq6-card {
  grid-area: 1 / 1;
  align-content: start;
  gap: 40px;
  min-height: 292px;
  padding: 24px 24px 28px;
  transform: translateY(calc(var(--sq6-d) * 10px)) scale(calc(1 - var(--sq6-d) * 0.04));
  transform-origin: center bottom;
  transition: transform 0.45s var(--k2-ease);
}

.sq6-card .sq6-quote p {
  font-family: var(--font-heading);
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.3;
}

.sq6-card-leaving {
  transform: translateX(-108%);
  transition-duration: 0.32s;
}

/* Previous, where you are, next: one short row in the middle, under the stack. */
.sq6-turn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  justify-self: center;
  width: 184px;
  margin-bottom: -8px;
}

.sq6-arrow {
  min-width: 44px;
  min-height: 44px;
  justify-content: center;
  border-radius: 8px;
  color: var(--k2-ink);
}

.sq6-turn-note {
  color: #4a4130;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.sq6-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@container kit-section (min-width: 640px) {
  .sq6-words {
    display: grid;
    align-content: start;
    gap: 32px;
  }

  .sq6-act {
    display: block;
  }

  .sq6-act :deep(.k2-action) {
    display: inline-flex;
  }

  .sq6-stack-box {
    display: none;
  }

  .sq6-table {
    position: relative;
    display: block;
    width: 100%;
    max-width: 780px;
    justify-self: end;
    container: sq6-table / inline-size;
    aspect-ratio: 760 / 600;
  }

  /* Every measure of a letter follows the table's width, so the arrangement keeps its shape at any size. */
  .sq6-letter {
    position: absolute;
    align-content: start;
    gap: calc(24 / 7.6 * 1cqw);
    min-height: calc(var(--sq6-h) / 7.6 * 1cqw);
    padding: calc(28 / 7.6 * 1cqw);
    outline: none;
    transition:
      transform 0.35s var(--k2-ease),
      box-shadow 0.35s var(--k2-ease),
      background-color 0.35s var(--k2-ease);
  }

  /* On the table only the letter on top casts a shadow; the ones under it lie flat. */
  .sq6-letter:not(.sq6-top) {
    box-shadow: none;
  }

  .sq6-top {
    box-shadow:
      0 1px 2px #392a0c14,
      0 6px 16px #45310f17;
  }

  /* Pointed at or focused, a letter slides forward to the front and its corner turns further. */
  .sq6-front {
    transform: translateY(-12px);
    box-shadow: 0 14px 30px #4b340c24;
  }

  .sq6-letter:focus-visible {
    outline: 2px solid var(--k2-ink);
    outline-offset: 4px;
  }

  .sq6-letter .sq6-quote p {
    font-size: max(16px, calc(18.6 / 7.6 * 1cqw));
    line-height: 1.45;
  }

  .sq6-faris {
    gap: calc(32 / 7.6 * 1cqw);
    padding: calc(32 / 7.6 * 1cqw);
  }

  /* Faris leads by size, not by weight. */
  .sq6-faris .sq6-quote p {
    font-family: var(--font-heading);
    font-size: max(19px, calc(24.9 / 7.6 * 1cqw));
    font-weight: 500;
    letter-spacing: -0.017em;
    line-height: 1.33;
  }

  .sq6-faris .sq6-face {
    width: 48px;
    height: 48px;
  }

  /* Deborah's and Bassam's words keep to the part of their letters Faris's can't reach, even when his is on top:
     every overlap falls on blank paper. */
  .sq6-deborah .sq6-quote,
  .sq6-deborah .sq6-who {
    max-width: 96%;
  }

  .sq6-bassam .sq6-quote {
    max-width: 90%;
  }

  /* Deborah's corner is folded at the top left, where nothing covers it. */
  .sq6-deborah {
    padding-top: calc(52 / 7.6 * 1cqw);
  }
}

/* Side by side only where the table keeps its full size; below that the words sit above it. */
@container kit-section (min-width: 1200px) {
  .sq6 {
    grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
    align-items: center;
    column-gap: 64px;
  }

  .sq6-words {
    gap: 40px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sq6-letter,
  .sq6-card {
    transition: none;
  }
}
</style>
