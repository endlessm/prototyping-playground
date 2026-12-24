<!-- @studio-id 5bja3ge73bfzq2qw -->
<!-- One dot, twenty learners: a field of 1,000 dots is the 20,000+ our programs reached, counted in as it arrives; at its foot three of the dots grow into the students who speak, the crowd leaning down towards each of them, each face standing over its own words. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { papers } from '../_kit2/tokens'
import DotField from '../_student-quotes/r2-DotField.vue'
import { heading, lede, voices } from '../_student-quotes/r2-voices'

// 20,000+ learners, one dot for every twenty: 1,000 dots, laid out to suit the width.
const root = ref<HTMLElement>()
const width = ref(0)
let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(([entry]) => (width.value = entry?.contentRect.width ?? 0))
  if (root.value) observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())

// `band` is the height the rows fill; the field is taller, and the room under the rows is where the crowd leans
// down to the faces. The field's heights are in the styles below and must stay above these.
const grid = computed(() =>
  width.value >= 900
    ? { cols: 50, rows: 20, dot: width.value >= 1100 ? 7 : 6, band: 260, swell: 0.6, pull: [2.6, 1.9] }
    : width.value >= 560
      ? { cols: 50, rows: 20, dot: 6, band: 240, swell: 0.4, pull: [2.4, 1.8] }
      : { cols: 40, rows: 25, dot: 4, band: 210, swell: 0.35, pull: [1.5, 1.5] },
)

// Each face stands at the foot of the crowd, over the left edge of its own words (columns 6fr 3fr 3fr: Deborah's
// start at half the width, Bassam's at three quarters plus half a gap). A face grows when the tally reaches it.
const spots = {
  faris: { left: '0%', at: 0 },
  deborah: { left: '50%', at: 0.5 },
  bassam: { left: 'calc(75% + var(--sq5-gap) / 2)', at: 0.77 },
} as const
const place = (id: keyof typeof spots) => {
  const { cols, rows } = grid.value
  const index = (rows - 1) * cols + Math.round(spots[id].at * cols)
  return { left: spots[id].left, '--sq5-wait': `${Math.round(index * 1.3)}ms` }
}

const met = ref(false)
const still = ref(false)
function arrive(reduced: boolean) {
  still.value = reduced
  met.value = true
}

const tone = papers.tangerine
</script>

<template>
  <Sheet>
    <div ref="root" class="sq5" :class="{ 'sq5-met': met, 'sq5-still': still }">
      <Title class="sq5-title" :title="heading">
        <div class="sq5-intro">
          <p class="sq5-lede">{{ lede }}</p>
          <p class="sq5-key"><span class="sq5-dot" aria-hidden="true" />Each dot is 20 learners.</p>
        </div>
      </Title>

      <div class="sq5-crowd">
        <DotField
          :key="`${grid.cols}x${grid.rows}`"
          class="sq5-field"
          :cols="grid.cols"
          :rows="grid.rows"
          :dot="grid.dot"
          :band="grid.band"
          :swell="grid.swell"
          :rest="tone.sheet"
          :lit="tone.ink"
          @arrive="arrive"
        >
          <img
            v-for="(voice, i) in voices"
            :key="voice.id"
            class="sq5-dot-face sq-field-clear"
            :class="[`sq5-dot-${voice.id}`, { 'sq5-dot-lead': i === 0 }]"
            :src="voice.portrait"
            alt=""
            :width="i === 0 ? 64 : 48"
            :height="i === 0 ? 64 : 48"
            :data-pull="grid.pull[i === 0 ? 0 : 1]"
            :style="place(voice.id)"
          />
        </DotField>
      </div>

      <ul class="sq5-voices">
        <li v-for="(voice, i) in voices" :key="voice.id" :class="i === 0 ? 'sq5-lead' : 'sq5-aside'">
          <figure class="sq5-voice" :style="{ '--sq5-wait': place(voice.id)['--sq5-wait'] }">
            <span class="sq5-face-col">
              <img
                class="sq5-face"
                :src="voice.portrait"
                alt=""
                :width="i === 0 ? 56 : 44"
                :height="i === 0 ? 56 : 44"
              />
            </span>
            <blockquote class="sq5-quote">
              <p>“{{ voice.quote }}”</p>
            </blockquote>
            <figcaption class="sq5-who">
              <span class="sq5-name">{{ voice.name }}</span>
              <span class="sq5-school">{{ voice.school }}</span>
            </figcaption>
          </figure>
        </li>
      </ul>

      <div class="sq5-act">
        <Action label="Create free account" />
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.sq5 {
  --sq5-dot: #f58a1f;
  --sq5-gap: 40px;
  display: grid;
}

.sq5-crowd {
  display: grid;
  margin-top: 16px;
}

/* Taller than the rows (210px): the room under them is where the crowd leans down to Faris. */
.sq5-field {
  height: 276px;
}

/* The key belongs to the introduction: under the sentence on a phone, right after it, on its line, on a wide section. */
.sq5-intro {
  display: grid;
  justify-self: stretch;
  gap: 12px;
}

.sq5-lede {
  max-width: 34em;
  margin: 0;
  color: var(--k2-text);
  font-size: 17px;
  line-height: 1.5;
  text-wrap: pretty;
}

.sq5-key {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--k2-text);
  font-size: 15px;
  line-height: 1.4;
}

@container kit-section (min-width: 640px) {
  .sq5-lede {
    font-size: 19px;
  }

  .sq5-key {
    font-size: 16px;
  }
}

@container kit-section (min-width: 1024px) {
  .sq5-intro {
    display: flex;
    align-items: baseline;
    justify-content: flex-start;
    gap: 24px;
  }

  .sq5-lede {
    font-size: 20px;
  }
}

.sq5-dot {
  flex: none;
  align-self: center;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--sq5-dot);
}

/* The faces stand at the foot of the crowd, half in it; on a phone Faris's sits a little lower, beside his words. */
.sq5-dot-face {
  position: absolute;
  bottom: -40px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  transform: scale(0.1);
  transform-origin: center;
  transition: transform 0.6s var(--k2-ease) var(--sq5-wait);
}

.sq5-dot-lead {
  width: 56px;
  height: 56px;
}

.sq5-met .sq5-dot-face {
  transform: none;
}

/* On a phone only Faris stands in the crowd; the others keep their faces beside their words. */
.sq5-dot-deborah,
.sq5-dot-bassam {
  display: none;
}

.sq5-voices {
  display: grid;
  gap: 32px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}

.sq5-voice {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  grid-template-areas:
    'face quote'
    'face who';
  align-items: start;
  column-gap: 16px;
  row-gap: 12px;
  margin: 0;
}

.sq5-face-col {
  display: grid;
  grid-area: face;
  justify-items: center;
}

.sq5-face {
  border-radius: 50%;
  object-fit: cover;
}

.sq5-lead .sq5-face {
  width: 56px;
  height: 56px;
  /* Faris's face is the one up in the crowd. */
  visibility: hidden;
}

.sq5-aside .sq5-face {
  width: 44px;
  height: 44px;
}

/* Faris's words begin level with the lower half of his face. */
.sq5-lead .sq5-quote {
  padding-top: 4px;
}

.sq5-quote {
  grid-area: quote;
  margin: 0;
}

.sq5-quote p {
  margin: 0;
  text-wrap: pretty;
}

.sq5-lead .sq5-quote p {
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.27;
}

.sq5-aside .sq5-quote p {
  color: var(--k2-text);
  font-size: 17px;
  line-height: 1.5;
}

.sq5-who {
  display: grid;
  grid-area: who;
  gap: 1px;
  line-height: 1.35;
}

.sq5-name {
  color: var(--k2-ink);
  font-size: 15px;
  font-weight: 600;
}

.sq5-school {
  color: var(--k2-muted);
  font-size: 14px;
}

.sq5-act {
  display: grid;
  margin-top: 40px;
}

.sq5-act :deep(.k2-action) {
  display: grid;
  border-radius: 8px;
}

@container kit-section (min-width: 640px) {
  /* Every face's top on one line, so the crowd reaches each to the same depth. */
  .sq5-dot-face {
    bottom: 8px;
  }

  .sq5-dot-lead {
    bottom: 0;
  }

  .sq5-field {
    height: 360px;
  }

  .sq5-act {
    display: block;
  }

  .sq5-act :deep(.k2-action) {
    display: inline-flex;
  }

  /* From a tablet up all three stand in the crowd, each over the left edge of their own words. */
  .sq5-dot-deborah,
  .sq5-dot-bassam {
    display: block;
  }

  .sq5-voices {
    grid-template-columns: 6fr 3fr 3fr;
    column-gap: var(--sq5-gap);
    margin-top: 20px;
  }

  .sq5-voice {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'quote'
      'who';
    row-gap: 16px;
  }

  .sq5-face-col {
    display: none;
  }

  .sq5-lead .sq5-quote {
    padding-top: 0;
  }

  /* Each voice opens once its face has grown in the crowd. */
  .sq5-voice {
    opacity: 0;
    transform: translateY(8px);
    transition:
      opacity 0.5s var(--k2-ease) calc(var(--sq5-wait) + 350ms),
      transform 0.5s var(--k2-ease) calc(var(--sq5-wait) + 350ms);
  }

  .sq5-met .sq5-voice {
    opacity: 1;
    transform: none;
  }

  .sq5-lead .sq5-quote p {
    font-size: clamp(24px, 2.1cqw, 30px);
    font-weight: 500;
    max-width: 560px;
    letter-spacing: -0.025em;
    line-height: 1.27;
  }

  .sq5-aside .sq5-quote p {
    font-size: 18px;
  }
}

@container kit-section (min-width: 1024px) {
  .sq5 {
    --sq5-gap: 48px;
    grid-template-columns: minmax(0, 1fr) auto;
  }

  /* The action stands at the top right, level with the title; the key sits under it at the end of the line. */
  .sq5 > * {
    grid-column: 1 / -1;
  }

  .sq5 > .sq5-title {
    grid-row: 1;
  }

  .sq5 > .sq5-act {
    grid-row: 1;
    grid-column: 2;
    align-self: start;
    margin-top: 6px;
  }

  .sq5-title :deep(.k2-title) {
    max-width: calc(100% - 240px);
  }

  .sq5-field {
    height: 390px;
  }

  .sq5-dot-face {
    width: 48px;
    height: 48px;
    bottom: 16px;
  }

  .sq5-dot-lead {
    width: 64px;
    height: 64px;
    bottom: 0;
  }

  .sq5-crowd {
    margin-top: 32px;
  }

  .sq5-aside .sq5-quote p {
    font-size: clamp(18px, 1.4cqw, 20px);
    line-height: 1.45;
  }
}

.sq5-still .sq5-dot-face,
.sq5-still .sq5-voice {
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .sq5-dot-face,
  .sq5-voice {
    transition: none !important;
  }
}
</style>
