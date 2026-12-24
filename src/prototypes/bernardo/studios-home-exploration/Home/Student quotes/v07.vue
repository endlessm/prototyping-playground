<!-- @studio-id 18jvd029t8cn1b4y -->
<!-- Learners globe, from the Paper file's direction A: a large globe drawn in squares, orange land on a light blue sea, cut by the foot of the section. It turns very slowly by itself and by hand. A marker stands on each place learners come from, and each student's card shows in front while its place is in view, joined to it by a line. No counts per place, and no grid behind (Bernardo's notes). -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSectionMotion } from '../_kit/motion'
import { useInsidePage } from '../_kit/page'
import { brand } from '../_kit/tokens'
import { useDials } from '../../../../../systems/endless-studios/runtime/dials'
import { useGridMetrics } from '../_hero/r3-grid'
import PixelGlobe from '../_student-quotes/r3-PixelGlobe.vue'
import { highlight, lede, title } from '../_student-quotes/content'
import { places, voices, type GlobeCard, type GlobeGeometry } from '../_student-quotes/r3-places'

const insidePage = useInsidePage()
const root = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const cardEls = ref<HTMLElement[]>([])
const motion = useSectionMotion(root)
const metrics = useGridMetrics(root)

// Live controls, when the section is alone in its view: how fast the globe turns, and whether the places are named.
const dials = insidePage
  ? null
  : useDials('Learners globe v07', { globe: { turn: [1, 0, 12, 0.25], placeNames: true, lines: true } })
const globe = computed(() => dials?.value.globe ?? { turn: 1, placeNames: true, lines: true })

// Wide, the cards stand at the globe's sides; narrower, they stand in a row or a column over its foot.
const wide = computed(() => metrics.value.width >= 1280)
const radius = computed(() => {
  const { width, cell } = metrics.value
  return Math.round(Math.min(cell * 8, width * (wide.value ? 0.311 : 0.48)))
})

// The stage is the room the globe is given under the words; its top is the globe's top.
const stageTop = ref(0)
const rects = ref<GlobeCard[]>([])

// Wide, a card shows only while its place is in view: it comes and goes as the globe is turned. In a row or a column
// the cards are the page's own content and stay.
const seen = ref<string[]>([])
const showing = computed(() => voices.map((voice) => !wide.value || seen.value.includes(voice.place)))
const cards = computed(() => rects.value.map((rect, index) => ({ ...rect, hidden: !showing.value[index] })))
const geometry = computed<GlobeGeometry>(() => {
  const { width, height, cell, x0, menuX } = metrics.value
  const step = cell / 4
  return {
    width,
    height,
    cell,
    x0,
    cx: menuX + cell * 6.5,
    cy: Math.round((stageTop.value + radius.value) / step) * step,
    radius: radius.value,
  }
})

function measure() {
  const area = root.value
  if (!area || !stage.value) return
  const from = area.getBoundingClientRect()
  stageTop.value = Math.round(stage.value.getBoundingClientRect().top - from.top)
  rects.value = voices.flatMap((voice, index) => {
    const card = cardEls.value[index]
    if (!card) return []
    const box = card.getBoundingClientRect()
    return [
      {
        place: voice.place,
        left: box.left - from.left,
        top: box.top - from.top,
        right: box.right - from.left,
        bottom: box.bottom - from.top,
      },
    ]
  })
}

let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(measure)
  for (const element of [root.value, stage.value, ...cardEls.value]) if (element) observer.observe(element)
  measure()
  document.fonts.ready.then(measure)
})
onBeforeUnmount(() => observer?.disconnect())
// The cards hang on the globe's centre, so they move when it does.
watch([() => geometry.value.cy, radius], () => nextTick(measure))

// No card shows before the section is first seen.
const met = ref(false)
watch(motion.onScreen, (onScreen) => onScreen && (met.value = true), { immediate: true })

const named = computed(() => places.map((place) => place.name).join(', '))
</script>

<template>
  <section
    ref="root"
    class="sq7 home-type"
    :class="{ 'sq7-wide': wide }"
    aria-label="Student quotes"
    :style="{
      '--sq7-cell': `${metrics.cell}px`,
      '--sq7-r': `${geometry.radius}px`,
      '--sq7-cx': `${geometry.cx}px`,
      '--sq7-cy': `${geometry.cy}px`,
      '--sq7-mark': brand.highlight,
    }"
  >
    <div class="sq7-back" aria-hidden="true">
      <div class="sq7-glow" />
    </div>

    <PixelGlobe
      :geometry="geometry"
      :places="places"
      :cards="cards"
      :running="motion.running.value"
      :still="motion.reduced.value"
      :speed="globe.turn"
      :lines="wide && globe.lines"
      :names="globe.placeNames"
      @seen="seen = $event"
    />
    <div class="sq7-fade sq7-fade-low" aria-hidden="true" />

    <div class="sq7-copy">
      <h2 class="sq7-title">
        {{ title }} <span class="sq7-mark">{{ highlight }}</span>
      </h2>
      <p class="sq7-lede">{{ lede }}</p>
      <p class="sq7-said">Learners come from {{ named }}, among other places.</p>
    </div>

    <div ref="stage" class="sq7-stage" aria-hidden="true" />

    <ul class="sq7-cards">
      <li v-for="(voice, index) in voices" :key="voice.id" ref="cardEls" class="sq7-seat" :class="`sq7-seat-${voice.id}`">
        <figure class="sq7-card" :class="{ 'sq7-shown': met && showing[index] }" :style="{ '--sq7-wait': `${index * 80}ms` }">
          <p class="sq7-town"><span class="sq7-pin" aria-hidden="true" />{{ voice.town }}</p>
          <blockquote class="sq7-quote">
            <p>“{{ voice.quote }}”</p>
          </blockquote>
          <figcaption class="sq7-who">
            <img v-if="voice.portrait" class="sq7-face" :src="voice.portrait" alt="" width="40" height="40" />
            <span v-else class="sq7-face sq7-initial" aria-hidden="true">{{ voice.name.charAt(0) }}</span>
            <span class="sq7-names">
              <span class="sq7-name">{{ voice.name }}</span>
              <span class="sq7-school">{{ voice.school }}</span>
            </span>
          </figcaption>
        </figure>
      </li>
    </ul>
  </section>
</template>

<style scoped src="../_kit/type.css"></style>

<style scoped>
/* The hero's two glows, in Learn's colours, without its grid. The headline is set in Figtree, as the hero's is. */
.sq7 {
  position: relative;
  isolation: isolate;
  overflow: clip;
  container: sq7 / inline-size;
  padding: 64px 20px 56px;
  --sq7-display: var(--font-heading);
  --sq7-ease: cubic-bezier(0.23, 1, 0.32, 1);
  background: var(--ui-bg);
  font-family: var(--font-sans);
}

.sq7-back {
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
}

.sq7-glow {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      circle max(240px, 30cqw) at 17% 67% in oklab,
      color-mix(in oklab, var(--color-orange-500, #ff6900) 15%, transparent),
      transparent
    ),
    radial-gradient(
      circle max(220px, 28cqw) at 82% 62% in oklab,
      color-mix(in oklab, var(--color-yellow-400, #fdc700) 16%, transparent),
      transparent
    );
}

.sq7-fade {
  position: absolute;
  pointer-events: none;
}

/* The globe sinks into the page at the section's foot. */
.sq7-fade-low {
  inset-inline: 0;
  bottom: 0;
  height: 88px;
  background: linear-gradient(to top, var(--ui-bg), transparent);
}

.sq7-copy {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.sq7-title {
  max-width: 100%;
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--sq7-display);
  font-size: clamp(34px, 4.45cqw, 64px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.25;
  text-wrap: balance;
}

.sq7-mark {
  background: var(--sq7-mark);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.sq7-lede {
  max-width: 720px;
  margin: 12px 0 0;
  color: var(--ui-text-toned);
  font-size: 17px;
  line-height: 26px;
  text-wrap: balance;
}

/* The places as plain words, for a screen reader: the globe itself is a drawing. */
.sq7-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.sq7-stage {
  height: calc(var(--sq7-r) * 1.25);
  margin-top: 40px;
}

/* Narrow: the cards stand in a column over the globe's foot. */
.sq7-cards {
  position: relative;
  display: grid;
  gap: 16px;
  max-width: 420px;
  margin: calc(var(--sq7-r) * -0.32) auto 0;
  padding: 0;
  list-style: none;
}

.sq7-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 20px;
  border: 1px solid var(--ui-border);
  border-radius: 12px;
  background: var(--ui-bg);
  box-shadow:
    0 1px 2px rgb(15 23 43 / 0.06),
    0 16px 40px -12px rgb(15 23 43 / 0.22);
  opacity: 0;
  transform: translateY(10px);
  transition:
    opacity 0.45s ease-out var(--sq7-wait),
    transform 0.45s var(--sq7-ease) var(--sq7-wait);
}

.sq7-card.sq7-shown {
  opacity: 1;
  transform: none;
}

.sq7-town {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--ui-text-toned);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.sq7-pin {
  flex: none;
  width: 8px;
  height: 8px;
  background: var(--color-orange-500, #ff6900);
}

.sq7-quote {
  margin: 0;
}

.sq7-quote p {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 16px;
  line-height: 24px;
  text-wrap: pretty;
}

.sq7-who {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sq7-face {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.sq7-initial {
  display: grid;
  place-items: center;
  background: var(--color-orange-100, #ffedd4);
  color: var(--color-orange-700, #ca3500);
  font-size: 16px;
  font-weight: 600;
}

.sq7-names {
  display: grid;
  min-width: 0;
}

.sq7-name {
  color: var(--ui-text-highlighted);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}

.sq7-school {
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 18px;
}

@container sq7 (min-width: 640px) {
  .sq7-lede {
    font-size: 20px;
    line-height: 30px;
  }

  /* Two by two over the globe's foot. */
  .sq7-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    max-width: 760px;
    margin-top: calc(var(--sq7-r) * -0.36);
  }
}

/* Wide: the section is sixteen cells high, the globe is cut by its foot, and each card hangs on the globe's centre,
   two at each edge: Deborah's and Alexandra's at the western one, where New York and Lima come into view, and the two
   from the Emirates at the eastern one, the Gulf passing between them. The script decides what is wide, since it also
   sizes the globe. */
.sq7-wide {
  min-height: calc(var(--sq7-cell) * 16);
  padding-bottom: 0;
}

.sq7-wide .sq7-stage {
  height: calc(var(--sq7-r) * 1.42);
  margin-top: 74px;
}

.sq7-wide .sq7-cards {
  position: static;
  display: block;
  max-width: none;
  margin: 0;
}

.sq7-wide .sq7-seat {
  position: absolute;
  width: max(232px, var(--sq7-r) * 0.625);
}

.sq7-wide .sq7-seat-deborah,
.sq7-wide .sq7-seat-alexandra {
  right: calc(100% - var(--sq7-cx) + var(--sq7-r) * 0.911);
}

.sq7-wide .sq7-seat-faris,
.sq7-wide .sq7-seat-bassam {
  left: calc(var(--sq7-cx) + var(--sq7-r) * 0.911);
}

.sq7-wide .sq7-seat-deborah,
.sq7-wide .sq7-seat-faris {
  top: calc(var(--sq7-cy) - var(--sq7-r) * 1.031);
}

.sq7-wide .sq7-seat-alexandra,
.sq7-wide .sq7-seat-bassam {
  bottom: 92px;
}

@media (prefers-reduced-motion: reduce) {
  .sq7-card {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
