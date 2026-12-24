<!-- @studio-id h08w47vp7ry2s80r -->
<!-- The opening gallery: one row of eight tall slices of the covers; the chosen slice opens wide with its character large and its story in large type beside it, while the others close to slivers that still show their character. -->
<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { centreOf } from '../_community-work/games'
import { playNoteFor, threadbareUrl, useDrag, useWorks, works } from '../_community-work/r2-works'

const { index, current, place, go, next, prev, onKey } = useWorks()

const row = ref<HTMLElement>()
const { listeners, swallowClick } = useDrag(row, { next, prev })

// The sliver being pointed at opens a little, to invite a look.
const peek = ref<number | null>(null)

// A closed slice shows the work's main character, cut out of its cover (`r2-art/`) and standing on the cover's own
// flat ground, about 140px tall, its body on a common centre line. A phone's frame centres on the face instead.
// Face point (share of the cut's width and height) and size set by eye per character.
const faces: Record<string, { x: number; y: number; scale: number }> = {
  lino: { x: 0.55, y: 0.3, scale: 0.75 },
  renya: { x: 0.52, y: 0.42, scale: 0.625 },
  abrigo: { x: 0.5, y: 0.45, scale: 2 },
  tremor: { x: 0.5, y: 0.2, scale: 0.5 },
  nora: { x: 0.55, y: 0.25, scale: 2 },
  suenos: { x: 0.5, y: 0.17, scale: 0.5 },
  eldrune: { x: 0.55, y: 0.14, scale: 0.56 },
  threadbare: { x: 0.42, y: 0.42, scale: 0.75 },
}
function cutStyle(work: (typeof works)[number], frame: 'slice' | 'chip') {
  const face = faces[work.id]!
  const scale = frame === 'chip' ? Math.min(face.scale, 1) * (work.id === 'nora' || work.id === 'abrigo' ? 1.5 : 0.8) : face.scale
  return {
    width: `${Math.round(work.cut.width * scale)}px`,
    height: `${Math.round(work.cut.height * scale)}px`,
    '--fx': face.x,
    '--fy': frame === 'chip' ? face.y : 0.5,
    // Pixel art stays crisp when enlarged; made smaller it is smoothed rather than losing whole pixels.
    imageRendering: scale >= 1 ? ('pixelated' as const) : ('auto' as const),
  }
}

// "@Nox871 and team, Universidad Tecnológica del Perú" breaks before the university.
const creditLines = (credit: string) => credit.replace(', ', ',\n')

const announce = ref('')
watch(index, () => {
  announce.value = `${current.value.name}, ${place.value}, by ${current.value.credit}`
})

// Choosing a sliver opens it, so its words get the focus that the sliver's button had.
async function choose(i: number) {
  go(i)
  await nextTick()
  row.value?.querySelector<HTMLElement>('.cw5-open .cw5-name')?.focus({ preventScroll: true })
}

// Arrow keys open the next or previous slice. The sliver that had focus may just have opened (and lost its
// button), so focus then rests on the row itself, which outlines the open slice.
async function key(event: KeyboardEvent) {
  if (!onKey(event)) return
  await nextTick()
  if (!row.value?.contains(document.activeElement)) row.value?.focus()
}
</script>

<template>
  <Sheet>
    <div class="cw5">
      <div class="cw5-head">
        <Title title="Selected work from the community" lede="Seven games made by learners, alongside Threadbare." />
      </div>

      <!-- Wide: the row is the gallery. Each slice holds its art and, when open, its words. -->
      <div
        ref="row"
        class="cw5-row"
        role="group"
        aria-label="Works"
        tabindex="-1"
        v-on="listeners"
        @click.capture="swallowClick"
        @keydown="key"
      >
        <div
          v-for="(work, i) in works"
          :key="work.id"
          class="cw5-slice"
          :class="{ 'cw5-open': i === index, 'cw5-peek': peek === i && i !== index }"
          :style="{ '--ground': work.ground, '--co': centreOf(work) }"
        >
          <div
            class="cw5-panel"
            :role="i === index ? 'img' : undefined"
            :aria-label="i === index ? `Cover of ${work.name}` : undefined"
          >
            <img class="cw5-cover" :src="work.art" alt="" :width="work.width" :height="work.height" draggable="false" />
            <img
              class="cw5-cut"
              :src="work.cut.src"
              alt=""
              :width="work.cut.width"
              :height="work.cut.height"
              :style="cutStyle(work, 'slice')"
              draggable="false"
            />
          </div>
          <div class="cw5-words" :aria-hidden="i === index ? undefined : 'true'">
            <h3 class="cw5-name" tabindex="-1" :lang="work.lang">{{ work.name }}</h3>
            <p class="cw5-story">{{ work.line }}</p>
            <p class="cw5-by">By {{ creditLines(work.credit) }}</p>
            <div class="cw5-play">
              <Action label="Play Threadbare" :href="threadbareUrl" :tabindex="i === index ? undefined : -1" />
              <p class="cw5-note">{{ playNoteFor(work) }}</p>
            </div>
          </div>
          <button
            v-if="i !== index"
            type="button"
            class="cw5-pick"
            :aria-label="`Show ${work.name}`"
            @click="choose(i)"
            @pointerenter="peek = i"
            @pointerleave="peek = null"
            @focus="peek = i"
            @blur="peek = null"
          />
        </div>
      </div>
      <div class="cw5-nav">
        <span class="cw5-count" aria-hidden="true">{{ place }}</span>
        <UButton
          class="cw5-arrow"
          icon="i-lucide-arrow-left"
          color="neutral"
          variant="ghost"
          aria-label="Previous work"
          @click="prev"
        />
        <UButton
          class="cw5-arrow"
          icon="i-lucide-arrow-right"
          color="neutral"
          variant="ghost"
          aria-label="Next work"
          @click="next"
        />
      </div>

      <!-- Narrow: the chosen work on top, the same eight slices as a strip of chips to choose from, then its words. -->
      <div class="cw5-compact">
        <div
          class="cw5-show"
          :style="{ background: current.ground }"
          role="img"
          :aria-label="`Cover of ${current.name}`"
        >
          <Transition name="cw5-fade">
            <img
              :key="current.id"
              :src="current.art"
              alt=""
              :width="current.width"
              :height="current.height"
              :style="{ objectPosition: `${centreOf(current) * 100}% 50%` }"
            />
          </Transition>
        </div>
        <div class="cw5-strip" role="group" aria-label="Works" @keydown="onKey">
          <button
            v-for="(work, i) in works"
            :key="work.id"
            type="button"
            class="cw5-chip"
            :class="{ 'cw5-chip-open': i === index }"
            :style="{ '--ground': work.ground }"
            :aria-label="work.name"
            :aria-pressed="i === index"
            @click="go(i)"
          >
            <span class="cw5-chip-art">
              <img
                :src="work.cut.src"
                alt=""
                :width="work.cut.width"
                :height="work.cut.height"
                :style="cutStyle(work, 'chip')"
                draggable="false"
              />
            </span>
          </button>
        </div>
        <div class="cw5-compact-words">
          <h3 class="cw5-name" :lang="current.lang">{{ current.name }}</h3>
          <p class="cw5-story">{{ current.line }}</p>
          <p class="cw5-by">By {{ creditLines(current.credit) }}</p>
          <div class="cw5-play">
            <Action label="Play Threadbare" :href="threadbareUrl" />
            <p class="cw5-note">{{ playNoteFor(current) }}</p>
          </div>
        </div>
      </div>

      <p class="sr-only" aria-live="polite">{{ announce }}</p>
    </div>
  </Sheet>
</template>

<style scoped>
.cw5 {
  display: grid;
  gap: 32px;
}

.cw5-head {
  display: grid;
  gap: 16px;
}

.cw5-name {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  outline: none;
}

.cw5-by {
  margin: 0;
  color: var(--k2-text);
  font-size: 16px;
  line-height: 22px;
  white-space: pre-line;
}

/* Two lines always, so the section keeps its height when a shorter credit shows. */
.cw5-compact-words .cw5-by {
  min-height: 2lh;
}

.cw5-story {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.22;
  text-wrap: pretty;
}

.cw5-play {
  display: grid;
  justify-items: start;
  gap: 10px;
}

.cw5-play :deep(.k2-action) {
  border-radius: 8px;
}

.cw5-note {
  margin: 0;
  color: var(--k2-muted);
  font-size: 14px;
  line-height: 1.4;
}

/* ---- Narrow: show, strip, words ---- */
.cw5-row,
.cw5-nav {
  display: none;
}

.cw5-compact {
  display: grid;
  gap: 16px;
}

.cw5-show {
  position: relative;
  height: 200px;
  overflow: hidden;
  border-radius: 8px;
}

.cw5-show img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
}

.cw5-fade-enter-active,
.cw5-fade-leave-active {
  transition: opacity 0.3s var(--k2-ease);
}

.cw5-fade-enter-from,
.cw5-fade-leave-to {
  opacity: 0;
}

/* All eight fit the phone's column as one filmstrip: even frames (about 44px to touch) split by 3px of white,
   rounded only at the two ends. The chosen frame is underlined in ink. */
.cw5-strip {
  display: flex;
  gap: 3px;
  overflow: hidden;
  border-radius: 8px;
}

.cw5-chip {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: 76px;
  cursor: pointer;
}

.cw5-chip-art {
  position: relative;
  display: block;
  height: 100%;
  overflow: hidden;
  background: var(--ground);
}

.cw5-chip img {
  position: absolute;
  top: 50%;
  left: 50%;
  max-width: none;
  transform: translate(calc(var(--fx) * -100%), calc(var(--fy) * -100%));
  pointer-events: none;
}

.cw5-chip:focus-visible {
  outline: none;
}

.cw5-chip:focus-visible .cw5-chip-art {
  box-shadow: inset 0 0 0 3px var(--k2-ink);
}

.cw5-chip-open .cw5-chip-art::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 3px;
  background: var(--k2-ink);
}

.cw5-compact-words {
  display: grid;
  gap: 8px;
  padding-top: 8px;
}

.cw5-compact-words .cw5-story {
  margin-top: 4px;
  font-size: 21px;
}

.cw5-compact-words .cw5-play {
  margin-top: 16px;
}

@container kit-section (min-width: 640px) {
  .cw5-show {
    height: 340px;
  }

  .cw5-compact-words {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 40px;
  }

  .cw5-compact-words .cw5-play {
    grid-column: 2;
    grid-row: 1 / span 3;
    align-self: end;
  }

  .cw5-chip {
    height: 88px;
  }
}

/* ---- Wide: the row ---- */
@container kit-section (min-width: 1024px) {
  .cw5 {
    --row-h: 350px;
    --art-s: 1.25;
    --panel: 300px;
    --words: 260px;
    gap: 48px;
  }

  .cw5-compact {
    display: none;
  }

  .cw5-row {
    display: flex;
    gap: 8px;
    height: var(--row-h);
    touch-action: pan-y;
    user-select: none;
  }

  .cw5-nav {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    margin-top: -32px;
  }

  .cw5-count {
    margin-right: 8px;
    color: var(--k2-muted);
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }

  .cw5-arrow {
    width: 44px;
    height: 44px;
    justify-content: center;
    border-radius: 8px;
  }

  .cw5-slice {
    position: relative;
    flex: 1 1 0px;
    min-width: 0;
    overflow: hidden;
    border-radius: 8px;
    background: color-mix(in srgb, var(--ground) 34%, #fff);
    transition:
      flex-grow 0.56s var(--k2-ease),
      flex-basis 0.56s var(--k2-ease);
  }

  .cw5-peek {
    flex-grow: 1.9;
  }

  /* Open, the slice is one pale sheet of the cover's own colour: the cover on the left, the words on the right. */
  .cw5-open {
    flex: 0 0 calc(var(--panel) + var(--words) + 64px);
  }

  /* The ground fills a closed slice; open, the cover keeps to its panel. */
  .cw5-panel {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    overflow: hidden;
    border-radius: 8px;
    background: var(--ground);
    transition: width 0.56s var(--k2-ease);
  }

  .cw5-open .cw5-panel {
    width: var(--panel);
  }

  .cw5-cover {
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(480px * var(--art-s));
    max-width: none;
    height: auto;
    transform: translate(calc(var(--co) * -100%), -50%);
    image-rendering: pixelated;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s var(--k2-ease);
  }

  /* A closed slice shows its character standing on the flat ground, face at the slice's middle. */
  .cw5-cut {
    position: absolute;
    top: 52%;
    left: 50%;
    max-width: none;
    transform: translate(calc(var(--fx) * -100%), calc(var(--fy) * -100%));
    pointer-events: none;
    transition: opacity 0.3s var(--k2-ease) 0.2s;
  }

  .cw5-open .cw5-cover {
    opacity: 1;
    transition: opacity 0.4s var(--k2-ease) 0.16s;
  }

  .cw5-open .cw5-cut {
    opacity: 0;
    transition: opacity 0.16s var(--k2-ease);
  }

  .cw5-words {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--panel) + 32px);
    display: flex;
    width: var(--words);
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    padding-block: 32px;
    opacity: 0;
    visibility: hidden;
    transform: translateX(16px);
    transition:
      opacity 0.18s var(--k2-ease),
      transform 0.18s var(--k2-ease),
      visibility 0s linear 0.18s;
  }

  .cw5-open .cw5-words {
    opacity: 1;
    visibility: visible;
    transform: none;
    transition:
      opacity 0.36s var(--k2-ease) 0.3s,
      transform 0.36s var(--k2-ease) 0.3s,
      visibility 0s;
  }

  .cw5-words .cw5-story {
    margin-block: 8px 4px;
    font-size: 24px;
  }

  .cw5-words .cw5-play {
    margin-top: 28px;
  }

  .cw5-pick {
    position: absolute;
    inset: 0;
    z-index: 2;
    border-radius: 8px;
    cursor: pointer;
  }

  .cw5-row:focus {
    outline: none;
  }

  .cw5-row:focus-visible .cw5-open {
    outline: 3px solid var(--k2-ink);
    outline-offset: 4px;
  }

  .cw5-pick:focus-visible {
    outline: 3px solid var(--k2-ink);
    outline-offset: -3px;
  }
}

@container kit-section (min-width: 1200px) {
  .cw5 {
    --row-h: 420px;
    --art-s: 1.5;
    --panel: 360px;
    --words: 302px;
  }

  .cw5-words .cw5-story {
    font-size: 27px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cw5-slice,
  .cw5-panel,
  .cw5-cover,
  .cw5-cut,
  .cw5-open .cw5-cover,
  .cw5-open .cw5-cut,
  .cw5-words,
  .cw5-open .cw5-words,
  .cw5-chip,
  .cw5-fade-enter-active,
  .cw5-fade-leave-active {
    transition: none;
  }
}
</style>
