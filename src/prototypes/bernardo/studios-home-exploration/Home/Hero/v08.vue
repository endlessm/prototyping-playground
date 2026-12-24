<!-- @studio-id 20wqehsteeptqs7a -->
<!-- v07's grid hero with the Paper file's comments: each choice gets something happening on the grid. Play has a small game and game cards, Learn a word that keeps being retyped, origami cards and the lesson window, Teach a person who builds classrooms, Contribute a word lowered on a thread, cursors changing things and three floating cards. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { useSectionMotion } from '../_kit/motion'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'
import ContributeStage from '../_hero/r3-ContributeStage.vue'
import GridField from '../_hero/r3-GridField.vue'
import GridMenu from '../_hero/r3-GridMenu.vue'
import LearnStage from '../_hero/r3-LearnStage.vue'
import PlayStage from '../_hero/r3-PlayStage.vue'
import TeachStage from '../_hero/r3-TeachStage.vue'
import TopBar from '../_kit2/TopBar.vue'
import WordSwap from '../_hero/r3-WordSwap.vue'
import { gridChoices, paint } from '../_hero/r3-copy'
import { useGridMetrics } from '../_hero/r3-grid'
import { meddle } from '../_hero/r3-meddle'

const { choice, setChoice } = useHeroChoice()
const insidePage = useInsidePage()

// Alone in its view, the hero opens on the menu's first word.
if (!insidePage) setChoice(gridChoices[0]!.id)

const picked = computed({ get: () => choice.value, set: (id: HeroChoiceId) => setChoice(id) })
const current = computed(() => gridChoices.find((entry) => entry.id === choice.value)!)

const root = ref<HTMLElement>()
useHeroAnchor(root)
const motion = useSectionMotion(root)
const metrics = useGridMetrics(root)
const field = ref<InstanceType<typeof GridField>>()

const panelId = useId()
const tabPrefix = useId()

const stages = { play: PlayStage, learn: LearnStage, teach: TeachStage, contribute: ContributeStage }

// Whatever changed the choice (the menu, a key, the page's top bar), the pulse starts from the chosen word. It runs
// before the new colour reaches the grid, so the cells ahead of the ring keep the old one.
watch(choice, (id) => {
  const area = root.value
  const word = area?.querySelector<HTMLElement>(`[data-choice="${id}"]`)
  if (!area || !word) return
  const from = area.getBoundingClientRect()
  const at = word.getBoundingClientRect()
  field.value?.pulse(at.left - from.left + at.width / 2, at.top - from.top + at.height / 2)
})

// A stage's own small ring on the grid, such as the game's when a square is caught.
function ripple(x: number, y: number, cells?: number) {
  field.value?.ripple(x, y, cells)
}

// Learn's second line around the word that keeps changing.
const around = computed(() => {
  const { highlight, swap } = current.value
  if (!swap) return null
  const at = highlight.indexOf(swap.word)
  return { before: highlight.slice(0, at), after: highlight.slice(at + swap.word.length) }
})

// Contribute's first line in the three parts its cursors handle: the first word, the rest and the full stop.
const parts = computed(() => {
  const { title } = current.value
  const space = title.indexOf(' ')
  return { word: title.slice(0, space), rest: title.slice(space, -1), stop: title.slice(-1) }
})
</script>

<template>
  <TopBar v-if="!insidePage" />
  <section
    ref="root"
    class="g8 home-type"
    :class="{ 'g8-alone': !insidePage }"
    :style="{
      '--g7-cell': `${metrics.cell}px`,
      '--g7-x0': `${metrics.x0}px`,
      '--g7-rows': metrics.menuRows,
      '--g8-accent': current.from,
    }"
  >
    <div class="g8-back" aria-hidden="true">
      <div class="g8-glow" />
      <div class="g8-lines" />
      <GridField
        ref="field"
        :metrics="metrics"
        :color="current.from"
        :running="motion.running.value"
        :still="motion.reduced.value"
      />
      <div class="g8-fade g8-fade-start" />
      <div class="g8-fade g8-fade-end" />
      <div class="g8-fade g8-fade-low" />
    </div>
    <div class="g8-clear" aria-hidden="true" />

    <GridMenu v-model="picked" :choices="gridChoices" :metrics="metrics" :panel-id="panelId" :tab-prefix="tabPrefix" />

    <div :id="panelId" class="g8-words" role="tabpanel" :aria-labelledby="`${tabPrefix}-${choice}`">
      <Transition name="g8-swap" mode="out-in">
        <div :key="choice" class="g8-copy" :style="paint(current)">
          <div class="g8-head">
            <h1 class="g8-title">
              <span class="g8-said">{{ current.title }} {{ current.highlight }}</span>
              <span class="g8-first" aria-hidden="true" data-solid>
                <template v-if="current.id === 'contribute'">
                  <span class="g8-drop" data-part="word">
                    <span
                      class="g8-word"
                      :class="{ 'g8-held': meddle.wordHeld }"
                      :style="{ rotate: `${meddle.tilt}deg`, '--g8-holder': meddle.wordHeld || undefined }"
                    >
                      {{ parts.word }}
                      <template v-if="meddle.wordHeld"><i v-for="grip in 4" :key="grip" class="g8-grip" /></template>
                    </span> </span
                  >{{ parts.rest
                  }}<span
                    class="g8-stop"
                    :class="{ 'g8-held': meddle.stopHeld }"
                    :style="{ '--g8-holder': meddle.stopHeld || undefined }"
                    :data-state="meddle.stop"
                    data-part="stop"
                    >{{ parts.stop }}</span
                  >
                </template>
                <template v-else>{{ current.title }}</template>
              </span>
              <span class="g8-second" aria-hidden="true" data-solid>
                <template v-if="current.swap && around">
                  {{ around.before
                  }}<WordSwap
                    :words="current.swap.words"
                    :running="motion.running.value"
                    :still="motion.reduced.value"
                  />{{ around.after }}
                </template>
                <template v-else>{{ current.highlight }}</template>
              </span>
            </h1>
            <p class="g8-lede" data-solid>{{ current.line }}</p>
            <div class="g8-actions">
              <span
                class="g8-main"
                :class="{ 'g8-held': current.id === 'contribute' && meddle.edgeHeld }"
                :style="
                  current.id === 'contribute'
                    ? { '--g8-wide': `${meddle.wide}px`, '--g8-holder': meddle.edgeHeld || undefined }
                    : undefined
                "
                data-part="main"
                data-solid
              >
                <UButton color="primary" size="xl">
                  <span class="g8-label">{{ current.primary }}</span>
                </UButton>
                <i v-if="current.id === 'contribute' && meddle.edgeHeld" class="g8-grip g8-grip-edge" />
              </span>
              <span v-if="current.secondary" data-solid>
                <UButton color="neutral" variant="ghost" size="xl" :label="current.secondary" />
              </span>
            </div>
          </div>
          <component
            :is="stages[current.id]"
            class="g8-stage"
            :metrics="metrics"
            :running="motion.running.value"
            :still="motion.reduced.value"
            :ripple="ripple"
          />
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped src="../_kit/type.css"></style>

<style scoped>
/* The choice's colour behind the grid. Registered as a colour, so the glows cross-fade when the choice changes. */
@property --g8-accent {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff6900;
}

/* Everything hangs on the grid: the menu sits in its second row, the words start under it and each choice's stage
   starts on the grid's eleventh line. The headline and the menu are set in Figtree, as in the Paper file; the
   system's own heading face is the body's. */
.g8 {
  position: relative;
  isolation: isolate;
  overflow: clip;
  container: g8 / inline-size;
  min-height: calc(var(--g7-cell) * 15);
  padding: calc(var(--g7-cell) * (1 + var(--g7-rows)) + 26px) 20px calc(var(--g7-cell) * 2);
  --g7-display: var(--font-heading);
  background: var(--ui-bg);
  font-family: var(--font-sans);
  transition: --g8-accent 0.7s ease;
}

.g8-alone {
  min-height: max(calc(var(--g7-cell) * 15), calc(100dvh - 72px));
}

.g8-back {
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
}

.g8-glow,
.g8-lines {
  position: absolute;
  inset: 0;
}

.g8-glow {
  background:
    radial-gradient(
      circle max(260px, 31cqw) at 21.5% 514px in oklab,
      color-mix(in oklab, var(--g8-accent) 18%, transparent),
      transparent
    ),
    radial-gradient(
      circle max(240px, 27.5cqw) at 80.5% 644px in oklab,
      color-mix(in oklab, var(--g8-accent) 12%, transparent),
      transparent
    );
}

.g8-lines {
  --g8-line: color-mix(in srgb, var(--color-slate-400) 24%, transparent);
  background-image:
    linear-gradient(to right, var(--g8-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--g8-line) 1px, transparent 1px);
  background-position: var(--g7-x0) 0;
  background-size: var(--g7-cell) var(--g7-cell);
}

/* The grid fades into the page at the sides and at the bottom. */
.g8-fade {
  position: absolute;
}

.g8-fade-start,
.g8-fade-end {
  inset-block: 0;
  width: min(96px, 8cqw);
}

.g8-fade-start {
  left: 0;
  background: linear-gradient(to right, var(--ui-bg), transparent);
}

.g8-fade-end {
  right: 0;
  background: linear-gradient(to left, var(--ui-bg), transparent);
}

.g8-fade-low {
  inset-inline: 0;
  bottom: 0;
  height: 112px;
  background: linear-gradient(to top, var(--ui-bg), transparent);
}

/* A soft white behind the words, so no lit cell sits under a letter. */
.g8-clear {
  position: absolute;
  top: calc(var(--g7-cell) * (1 + var(--g7-rows)) + 1px);
  left: 50%;
  z-index: -1;
  width: min(1176px, 100%);
  height: 389px;
  background: radial-gradient(ellipse 50% 50% at 50% 50%, var(--ui-bg), transparent);
  pointer-events: none;
  translate: -50%;
}

/* Nothing here is positioned or moved as a whole, so a stage's own layers can cover the hero. */
.g8-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.g8-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 100%;
  text-align: center;
}

.g8-title {
  max-width: 100%;
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--g7-display);
  font-size: clamp(34px, 5.21cqw, 75px);
  font-weight: 800;
}

/* The headline as plain words, for a screen reader: the lines people see have parts that move. */
.g8-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Each line is as wide as its words, so the second line's gradient runs from its first letter to its last. */
.g8-first,
.g8-second {
  display: block;
  width: fit-content;
  max-width: 100%;
  margin-inline: auto;
  text-wrap: balance;
}

.g8-first {
  line-height: 1.28;
  letter-spacing: -0.03em;
}

.g8-second {
  margin-top: -0.133em;
  background: linear-gradient(100deg in oklab, var(--g7-from), var(--g7-to));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  line-height: 1.147;
  letter-spacing: -0.02em;
}

.g8-lede {
  max-width: 720px;
  min-height: 60px;
  margin: 20px 0 0;
  color: var(--ui-text-toned);
  font-size: 20px;
  line-height: 30px;
  text-wrap: balance;
}

.g8-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 31px;
}

/* The main action's own colour, blurred under it. Contribute's cursors drag its right edge out: the label gains
   the room and the whole action shifts by half of it, so its left edge stays where it was. */
.g8-main {
  position: relative;
  display: inline-flex;
  isolation: isolate;
  transition: translate 0.5s cubic-bezier(0.77, 0, 0.175, 1);
  translate: calc(var(--g8-wide, 0px) / 2) 0;
}

.g8-main::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: 6px;
  background: var(--ui-primary);
  content: '';
  filter: blur(20px);
  opacity: 0.5;
  translate: 0 16px;
}

.g8-label {
  padding-inline: calc(var(--g8-wide, 0px) / 2);
  transition: padding 0.5s cubic-bezier(0.77, 0, 0.175, 1);
}

.g8-stage {
  align-self: stretch;
}

/* Contribute: "Help" comes down on a thread and swings to rest. The pivot is far above the word, so a small turn
   is a wide sway. */
.g8-drop {
  position: relative;
  display: inline-block;
  transform-origin: 50% -320px;
  animation: g8-lower 1.6s ease-in-out both;
}

.g8-drop::before {
  position: absolute;
  bottom: calc(100% - 0.26em);
  left: 50%;
  width: 2px;
  height: 640px;
  background: var(--color-slate-400);
  content: '';
  animation: g8-thread 2s ease-out both;
}

@keyframes g8-lower {
  0% {
    transform: translateY(-280px) rotate(3.6deg);
    animation-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
  }

  50% {
    transform: translateY(6px) rotate(-1.8deg);
  }

  68% {
    transform: translateY(-3px) rotate(0.9deg);
  }

  84% {
    transform: translateY(1px) rotate(-0.3deg);
  }

  100% {
    transform: none;
  }
}

@keyframes g8-thread {
  0%,
  78% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

/* What a cursor holds shows its selection in that cursor's colour: a tinted box with square grips. */
.g8-word,
.g8-stop {
  position: relative;
  display: inline-block;
}

.g8-word {
  transition: rotate 0.45s cubic-bezier(0.23, 1, 0.32, 1);
}

.g8-word.g8-held::after,
.g8-stop.g8-held::after,
.g8-main.g8-held::after {
  position: absolute;
  inset: 0.16em -0.07em 0.12em;
  border: 1.5px solid var(--g8-holder);
  background: color-mix(in oklab, var(--g8-holder) 12%, transparent);
  content: '';
  pointer-events: none;
}

.g8-main.g8-held::after {
  inset: -5px;
}

.g8-grip {
  position: absolute;
  z-index: 1;
  width: 9px;
  height: 9px;
  border: 1.5px solid var(--g8-holder);
  background: var(--ui-bg);
}

.g8-grip:nth-of-type(1) {
  top: calc(0.16em - 4px);
  left: calc(-0.07em - 4px);
}

.g8-grip:nth-of-type(2) {
  top: calc(0.16em - 4px);
  right: calc(-0.07em - 4px);
}

.g8-grip:nth-of-type(3) {
  bottom: calc(0.12em - 4px);
  left: calc(-0.07em - 4px);
}

.g8-grip:nth-of-type(4) {
  right: calc(-0.07em - 4px);
  bottom: calc(0.12em - 4px);
}

.g8-grip.g8-grip-edge {
  top: calc(50% - 4.5px);
  right: -9.5px;
  left: auto;
}

.g8-stop {
  transition:
    translate 0.6s cubic-bezier(0.77, 0, 0.175, 1),
    opacity 0.2s ease,
    scale 0.2s ease;
}

.g8-stop[data-state='gone'] {
  opacity: 0;
  scale: 0.4;
}

.g8-stop[data-state='carried'] {
  transition: opacity 0.2s ease;
  translate: 70px -46px;
}

/* The old words leave fast, as the pulse passes them; the new ones rise in line by line, and the stage fades in. */
.g8-swap-leave-active {
  transition: opacity 0.12s ease-out;
}

.g8-swap-leave-to {
  opacity: 0;
}

.g8-first,
.g8-second,
.g8-lede,
.g8-actions {
  animation: g8-rise 0.42s cubic-bezier(0.23, 1, 0.32, 1) both;
}

.g8-second {
  animation-delay: 50ms;
}

.g8-lede {
  animation-delay: 100ms;
}

.g8-actions {
  animation-delay: 150ms;
}

.g8-stage {
  animation: g8-show 0.4s ease-out 0.2s both;
}

@keyframes g8-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@keyframes g8-show {
  from {
    opacity: 0;
  }
}

@container g8 (max-width: 639px) {
  .g8-lede {
    font-size: 17px;
    line-height: 26px;
  }

  .g8-stage {
    margin-top: 40px;
  }
}

/* From a tablet up, the words keep one height, so every stage starts on the same grid line. */
@container g8 (min-width: 640px) {
  .g8-head {
    min-height: calc(var(--g7-cell) * (9 - var(--g7-rows)) - 26px);
  }
}

/* Reduced motion keeps the fade, which says the words changed, and drops the movement. */
@media (prefers-reduced-motion: reduce) {
  .g8,
  .g8-main,
  .g8-label,
  .g8-word,
  .g8-stop {
    transition: none;
  }

  .g8-first,
  .g8-second,
  .g8-lede,
  .g8-actions {
    animation-name: g8-show;
    animation-delay: 0s;
  }

  .g8-drop,
  .g8-drop::before {
    animation: none;
  }

  .g8-drop::before {
    display: none;
  }
}
</style>
