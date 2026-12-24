<!-- @studio-id m217tfy2chryt10x -->
<!-- Story first: the story sentence is the display type and the character stands large beside it on the section's ground, which takes the work's paper colour and changes with each; a cast of all eight characters on one line chooses. -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { papers } from '../_kit2/tokens'
import { playNote, threadbareUrl, useDrag, useWorks, works } from '../_community-work/r2-works'

const { index, current, place, go, next, prev, onKey } = useWorks()

const stage = ref<HTMLElement>()
const cast = ref<HTMLElement>()
const { listeners, swallowClick } = useDrag(stage, { next, prev })

const paper = computed(() => papers[current.value.paper])

// The large character's size: a whole multiple of the art's pixels when it is small, otherwise no more than 2x,
// so the pixel art stays crisp. Two sizes: wide sections and phones.
function bigScale(height: number, target: number) {
  return height * 2 <= target ? Math.max(2, Math.floor(target / height)) : Math.min(2, target / height)
}
const sizes = works.map((work) => {
  const { width, height } = work.cut
  const wide = bigScale(height, 440)
  const narrow = bigScale(height, 200)
  const small = Math.min(2, 88 / height)
  const tiny = Math.min(2, 56 / height)
  return {
    '--w-wide': `${Math.round(width * wide)}px`,
    '--h-wide': `${Math.round(height * wide)}px`,
    '--w-narrow': `${Math.round(width * narrow)}px`,
    '--h-narrow': `${Math.round(height * narrow)}px`,
    '--w-small': `${Math.round(width * small)}px`,
    '--h-small': `${Math.round(height * small)}px`,
    '--w-tiny': `${Math.round(width * tiny)}px`,
    '--h-tiny': `${Math.round(height * tiny)}px`,
  }
})

const announce = ref('')
watch(index, async () => {
  announce.value = `${current.value.name}, ${place.value}, by ${current.value.credit}`
  await nextTick()
  cast.value
    ?.querySelector<HTMLElement>('[aria-pressed="true"]')
    ?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
})
</script>

<template>
  <Sheet class="cw6-sheet" :ground="paper.paper">
    <div class="cw6" :style="{ '--fold': paper.fold, '--paper-ink': paper.ink }">
      <Title class="cw6-head" title="Selected work from the community" size="md" />

      <!-- Every story, name and character is laid in its own single place, so the tallest sets the height and
           nothing moves when the work changes. -->
      <div class="cw6-stories">
        <p
          v-for="(work, i) in works"
          :key="work.id"
          class="cw6-story"
          :class="{ 'cw6-shown': i === index }"
          :aria-hidden="i === index ? undefined : 'true'"
        >
          {{ work.line }}
        </p>
      </div>

      <div
        ref="stage"
        class="cw6-stage"
        role="img"
        :aria-label="`${current.name}: its main character`"
        v-on="listeners"
        @click.capture="swallowClick"
      >
        <div
          v-for="(work, i) in works"
          :key="work.id"
          class="cw6-figure"
          :class="{ 'cw6-shown': i === index }"
          :style="sizes[i]"
        >
          <img :src="work.cut.src" alt="" :width="work.cut.width" :height="work.cut.height" draggable="false" />
          <span class="cw6-floor" />
        </div>
      </div>

      <div class="cw6-who">
        <div class="cw6-names">
          <div
            v-for="(work, i) in works"
            :key="work.id"
            class="cw6-name-block"
            :class="{ 'cw6-shown': i === index }"
            :aria-hidden="i === index ? undefined : 'true'"
          >
            <h3 class="cw6-name">
              <span :lang="work.lang">{{ work.name }}</span>
              <span class="cw6-kind"> · {{ work.id === 'threadbare' ? 'The game itself' : 'A Threadbare story' }}</span>
            </h3>
            <p class="cw6-by">By {{ work.credit }}</p>
          </div>
        </div>
        <div class="cw6-play">
          <Action label="Play Threadbare" :href="threadbareUrl" />
          <p class="cw6-note">{{ playNote }}</p>
        </div>
      </div>

      <div class="cw6-chooser">
        <UButton
          class="cw6-arrow"
          icon="i-lucide-arrow-left"
          color="neutral"
          variant="ghost"
          aria-label="Previous work"
          @click="prev"
        />
        <div ref="cast" class="cw6-cast" role="group" aria-label="Choose a work" @keydown="onKey">
        <button
          v-for="(work, i) in works"
          :key="work.id"
          type="button"
          class="cw6-member"
          :style="sizes[i]"
          :aria-label="work.name"
          :aria-pressed="i === index"
          @click="go(i)"
        >
          <img :src="work.cut.src" alt="" :width="work.cut.width" :height="work.cut.height" draggable="false" />
        </button>
        </div>
        <UButton
          class="cw6-arrow"
          icon="i-lucide-arrow-right"
          color="neutral"
          variant="ghost"
          aria-label="Next work"
          @click="next"
        />
        <p class="cw6-count" aria-hidden="true">{{ place }}</p>
      </div>

      <p class="sr-only" aria-live="polite">{{ announce }}</p>
    </div>
  </Sheet>
</template>

<style scoped>
/* The section's ground follows the chosen work's paper. */
.cw6-sheet {
  transition: background-color 0.45s var(--k2-ease);
}

.cw6 {
  display: grid;
  grid-template-areas:
    'head'
    'story'
    'stage'
    'who'
    'cast';
  gap: 24px;
}

.cw6-head {
  grid-area: head;
  margin-bottom: 0;
}

/* The arrows stand at both ends of the cast; the cast between them may scroll sideways on a phone, where a quiet
   count under it says there are more than the four in view. */
.cw6-chooser {
  display: flex;
  flex-wrap: wrap;
  grid-area: cast;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.cw6-count {
  flex-basis: 100%;
  margin: 0;
  color: var(--k2-text);
  font-size: 14px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

/* On a phone the heading steps back so the story is clearly the larger voice. */
@container kit-section (max-width: 639.98px) {
  .cw6-head :deep(.k2-title) {
    font-size: 23px;
    line-height: 26px;
  }
}

.cw6-arrow {
  flex: none;
  width: 44px;
  height: 44px;
  justify-content: center;
  border-radius: 8px;
}

.cw6-arrow :deep([class*='i-lucide']) {
  width: 20px;
  height: 20px;
}

.cw6-stories,
.cw6-stage,
.cw6-names {
  display: grid;
}

.cw6-stories {
  grid-area: story;
  align-items: start;
}

.cw6-stories > *,
.cw6-stage > *,
.cw6-names > * {
  grid-area: 1 / 1;
}

/* Hidden siblings keep their room but never show or take a click. */
.cw6-story,
.cw6-name-block {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.2s var(--k2-ease),
    visibility 0s linear 0.2s;
}

.cw6-story.cw6-shown,
.cw6-name-block.cw6-shown {
  opacity: 1;
  visibility: visible;
  transition:
    opacity 0.4s var(--k2-ease) 0.12s,
    visibility 0s;
}

.cw6-story {
  max-width: 14em;
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.03;
  text-wrap: balance;
}

.cw6-stage {
  grid-area: stage;
  height: 220px;
  margin-top: 4px;
  align-items: end;
  justify-items: center;
  touch-action: pan-y;
  user-select: none;
}

.cw6-figure {
  position: relative;
  display: grid;
  justify-items: center;
  padding-bottom: 12px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(24px);
  transition:
    opacity 0.22s var(--k2-ease),
    transform 0.22s var(--k2-ease),
    visibility 0s linear 0.22s;
}

.cw6-figure.cw6-shown {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 0.5s var(--k2-ease) 0.1s,
    transform 0.6s var(--k2-ease) 0.1s,
    visibility 0s;
}

.cw6-figure img {
  position: relative;
  z-index: 1;
  width: var(--w-narrow);
  height: var(--h-narrow);
  image-rendering: pixelated;
  pointer-events: none;
}

/* A flat patch of the paper's fold under the feet: where the character stands. */
.cw6-floor {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: calc(var(--w-narrow) * 0.9 + 48px);
  height: 24px;
  border-radius: 50%;
  background: var(--fold);
  transform: translateX(-50%);
}

.cw6-who {
  display: grid;
  grid-area: who;
  gap: 24px;
}

.cw6-name {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
}

.cw6-by {
  margin: 4px 0 0;
  color: var(--k2-text);
  font-size: 15px;
  line-height: 21px;
}

.cw6-play {
  display: grid;
  justify-items: start;
  gap: 10px;
}

.cw6-play :deep(.k2-action) {
  border-radius: 8px;
}

.cw6-note {
  margin: 0;
  color: var(--k2-text);
  font-size: 14px;
  line-height: 1.4;
}

/* The cast stands on one line; the chosen one steps forward onto its own small floor. On a phone four stand in
   view at a time in even 58px places, and the rest scroll sideways between the arrows. */
.cw6-cast {
  display: flex;
  flex: 1;
  align-items: flex-end;
  gap: 7px;
  min-width: 0;
  padding: 12px 0 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.cw6-member {
  position: relative;
  display: grid;
  flex: 0 0 58px;
  min-width: 44px;
  min-height: 72px;
  align-items: end;
  justify-items: center;
  padding: 4px 2px 0;
  border-radius: 8px;
  cursor: pointer;
  scroll-snap-align: start;
  transition: transform 0.3s var(--k2-ease);
}

.cw6-member img {
  position: relative;
  z-index: 1;
  width: var(--w-tiny);
  max-width: 54px;
  height: var(--h-tiny);
  object-fit: contain;
  object-position: bottom;
  image-rendering: pixelated;
  pointer-events: none;
  opacity: 0.85;
  transition: opacity 0.3s var(--k2-ease);
}

.cw6-kind {
  color: var(--k2-text);
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0;
}

/* The chosen one is the only one at full strength, lifted, with an ink mark under its feet. */
.cw6-member[aria-pressed='true'] img {
  opacity: 1;
}

.cw6-member::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  width: 32px;
  height: 3px;
  border-radius: 2px;
  background: var(--k2-ink);
  opacity: 0;
  transform: translateX(-50%) scaleX(0.4);
  transition:
    opacity 0.3s var(--k2-ease),
    transform 0.3s var(--k2-ease);
}

.cw6-member[aria-pressed='true'] {
  transform: translateY(-8px);
}

.cw6-member[aria-pressed='true']::after {
  opacity: 1;
  transform: translateX(-50%);
}

@media (hover: hover) {
  .cw6-member:hover {
    transform: translateY(-6px);
  }

  .cw6-member:hover img {
    opacity: 1;
  }
}

.cw6-member:focus-visible {
  outline: 3px solid var(--k2-ink);
  outline-offset: 4px;
}

@container kit-section (min-width: 640px) {
  .cw6-story {
    font-size: 48px;
  }

  .cw6-stage {
    height: 340px;
  }

  .cw6-who {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    column-gap: 40px;
  }

  .cw6-cast {
    justify-content: center;
  }

  .cw6-member {
    flex: none;
  }

  .cw6-member img {
    max-width: none;
  }
}

/* Wide: the story leads on the left with who made it under it, the character stands close beside it, the cast
   runs along the bottom between its arrows. */
@container kit-section (min-width: 1024px) {
  .cw6 {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: auto auto 1fr auto;
    grid-template-areas:
      'head head'
      'story stage'
      'who stage'
      'cast cast';
    column-gap: 48px;
    row-gap: 0;
  }

  .cw6-head {
    margin-bottom: 56px;
  }

  .cw6-stories {
    position: relative;
    align-self: start;
  }

  /* Wide: only the shown story takes room, so who made it follows it closely; the others fade out on top of it.
     The stage on the right is taller than any story, so the section keeps its height. */
  .cw6-story:not(.cw6-shown) {
    position: absolute;
    top: 0;
    left: 0;
  }

  .cw6-story {
    max-width: 12.5em;
    font-size: clamp(48px, 4.6cqw, 62px);
    line-height: 1.02;
  }

  /* Who made it and the action follow the story closely. The cast and its arrows below keep one place for every
     work; the action moves by a line when a story is a line longer. */
  .cw6-who {
    grid-template-columns: minmax(0, 1fr);
    align-self: start;
    margin-top: 36px;
  }

  .cw6-stage {
    height: 452px;
    align-items: start;
  }

  .cw6-figure img {
    width: var(--w-wide);
    height: var(--h-wide);
  }

  .cw6-floor {
    width: calc(var(--w-wide) * 0.9 + 64px);
    height: 32px;
  }

  .cw6-chooser {
    margin-top: 48px;
    padding-top: 16px;
    border-top: 1px solid var(--k2-rule);
  }

  .cw6-count {
    display: none;
  }

  .cw6-cast {
    gap: 44px;
  }

  .cw6-member img {
    width: var(--w-small);
    height: var(--h-small);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cw6-sheet,
  .cw6-story,
  .cw6-name-block,
  .cw6-figure,
  .cw6-member,
  .cw6-member::after,
  .cw6-member img {
    transition: none;
  }
}
</style>
