<!-- @studio-id 07nyjstt772qjtp8 -->
<!-- v09 with an opening before it: the logo from the Logo Explorations changes material in the middle of a white page, faster and faster, ends on Clay, then flies to the top bar and becomes the site's logo while a ring of squares cut from the same materials uncovers the grid hero. A click, a key or a scroll skips to the flight; reduced motion goes straight to the hero. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'
import { useSectionMotion } from '../_kit/motion'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'
import { useDials } from '../../../../../systems/endless-studios/runtime/dials'
import GridMenu from '../_hero/r3-GridMenu.vue'
import PlayStage from '../_hero/r3-PlayStage.vue'
import { paint } from '../_hero/r3-copy'
import { useGridMetrics } from '../_hero/r3-grid'
import ContributeStage from '../_hero/r4-ContributeStage.vue'
import GridField from '../_hero/r4-GridField.vue'
import LearnStage from '../_hero/r4-LearnStage.vue'
import PlayGame from '../_hero/r4-PlayGame.vue'
import TeachStage from '../_hero/r4-TeachStage.vue'
import WordSwap from '../_hero/r4-WordSwap.vue'
import { menuChoices } from '../_hero/r4-copy'
import { meddle } from '../_hero/r4-meddle'
import { teachLooks } from '../_hero/r4-teach'
import LogoIntro from '../_hero/r5-LogoIntro.vue'
import TopBar from '../_kit2/TopBar.vue'

const { choice, setChoice } = useHeroChoice()
const insidePage = useInsidePage()

// Alone in its view, the hero opens on the menu's first word.
if (!insidePage) setChoice(menuChoices[0]!.id)

const picked = computed({ get: () => choice.value, set: (id: HeroChoiceId) => setChoice(id) })
const current = computed(() => menuChoices.find((entry) => entry.id === choice.value)!)

const root = ref<HTMLElement>()
useHeroAnchor(root)
const motion = useSectionMotion(root)
const metrics = useGridMetrics(root)
const field = ref<InstanceType<typeof GridField>>()

const panelId = useId()
const tabPrefix = useId()

// Live controls, when the hero is alone in its view: how many squares the grid lights and how fast they come and
// go, which of Teach's three stories plays and how many teachers are in it, and how the opening plays. Inside the
// page the hero takes the same starting values.
const dials = insidePage
  ? null
  : useDials(
      'Grid hero with opening',
      {
        opening: {
          replay: { type: 'action', label: 'Replay' },
          materials: [16, 4, 16, 1],
          pace: [1, 0.5, 2, 0.05],
          clayHold: [380, 0, 1200, 20],
          logoWidth: [640, 320, 960, 10],
          ringTime: [1100, 600, 2000, 50],
          swatches: [0.4, 0, 0.9, 0.02],
        },
        squares: { howMany: [3, 0.25, 6, 0.25], howFast: [1.6, 0.25, 5, 0.05] },
        teach: {
          story: { type: 'select', options: teachLooks.map(({ id, label }) => ({ value: id, label })) },
          teachers: [3, 1, 5, 1],
        },
      },
      () => replay(),
    )
const squares = computed(() => dials?.value.squares ?? { howMany: 3, howFast: 1.6 })
const teachLook = computed(() => teachLooks.find((look) => look.id === dials?.value.teach.story)?.id ?? teachLooks[0]!.id)
const teachers = computed(() => dials?.value.teach.teachers ?? 3)

// The opening plays when the hero is alone in its view: `playing` while the logo changes materials, `opening` while
// the ring uncovers the hero, then `open`. The hero is laid out from the start and holds its entrance until the ring
// sets off, so nothing under the ring jumps.
type Stage = 'playing' | 'opening' | 'open'
const stage = ref<Stage>(insidePage || motion.reduced.value ? 'open' : 'playing')
const landed = ref(stage.value === 'open')
const introOn = ref(stage.value === 'playing')
const take = ref(0)
const bar = ref<InstanceType<typeof TopBar>>()
const opening = computed(() => dials?.value.opening)
const live = computed(() => motion.running.value && stage.value !== 'playing')
let settle = 0

// Where the flying logo lands: on the bar's round mark, in the share of it the drawing takes.
function landing() {
  const box = (bar.value?.$el as HTMLElement | undefined)?.querySelector('.k2-wordmark-mark')?.getBoundingClientRect()
  if (!box) return null
  const width = box.width * 0.8
  return { x: box.left + (box.width - width) / 2, y: box.top, width, height: box.height }
}

function onOpen() {
  stage.value = 'opening'
  // The words' first entrance waits for the logo to leave the middle. Later ones, on a new choice, don't.
  settle = window.setTimeout(() => (stage.value = 'open'), 2000)
}

function replay() {
  if (motion.reduced.value) return
  clearTimeout(settle)
  scrollTo({ top: 0 })
  take.value++
  stage.value = 'playing'
  landed.value = false
  introOn.value = true
}

onBeforeUnmount(() => clearTimeout(settle))

// Whatever changed the choice (the menu, a key, the page's top bar), the pulse starts from the chosen word. It runs
// before the new colour reaches the grid, so the cells ahead of the ring keep the old one.
watch(choice, (id) => {
  if (stage.value === 'opening') stage.value = 'open'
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
  <LogoIntro
    v-if="introOn && opening"
    :key="take"
    :metrics="metrics"
    :area="root"
    :landing="landing"
    :from="current.from"
    :to="current.to"
    :materials="opening.materials"
    :pace="opening.pace"
    :hold="opening.clayHold"
    :logo-width="opening.logoWidth"
    :opening="opening.ringTime"
    :scatter="opening.swatches"
    @open="onOpen"
    @land="landed = true"
    @done="introOn = false"
  />
  <TopBar v-if="!insidePage" ref="bar" lively class="g9-bar" :class="{ 'g9-bar-waiting': !landed }" />
  <section
    ref="root"
    class="g9 home-type"
    :class="{ 'g9-alone': !insidePage, 'g9-waiting': stage === 'playing', 'g9-first-time': stage !== 'open' }"
    :style="{
      '--g7-cell': `${metrics.cell}px`,
      '--g7-x0': `${metrics.x0}px`,
      '--g7-rows': metrics.menuRows,
      '--g9-accent': current.from,
      '--g9-accent-far': current.to,
    }"
  >
    <div class="g9-back" aria-hidden="true">
      <div class="g9-glow" />
      <div class="g9-lines" />
      <GridField
        ref="field"
        :metrics="metrics"
        :from="current.from"
        :to="current.to"
        :running="live"
        :still="motion.reduced.value"
        :amount="squares.howMany"
        :speed="squares.howFast"
      />
      <div class="g9-fade g9-fade-start" />
      <div class="g9-fade g9-fade-end" />
      <div class="g9-fade g9-fade-low" />
    </div>
    <div class="g9-clear" aria-hidden="true" />

    <GridMenu v-model="picked" :choices="menuChoices" :metrics="metrics" :panel-id="panelId" :tab-prefix="tabPrefix" />

    <div :id="panelId" class="g9-words" role="tabpanel" :aria-labelledby="`${tabPrefix}-${choice}`">
      <Transition name="g9-swap" mode="out-in">
        <div :key="`${choice}-${take}`" class="g9-copy" :style="paint(current)">
          <div class="g9-head">
            <h1 class="g9-title">
              <span class="g9-said">{{ current.title }} {{ current.highlight }}</span>
              <span class="g9-first" aria-hidden="true" data-solid>
                <template v-if="current.id === 'contribute'">
                  <span class="g9-drop" data-part="word">
                    <span
                      class="g9-word"
                      :class="{ 'g9-held': meddle.wordHeld }"
                      :style="{ rotate: `${meddle.tilt}deg`, '--g9-holder': meddle.wordHeld || undefined }"
                    >
                      {{ parts.word }}
                      <template v-if="meddle.wordHeld"><i v-for="grip in 4" :key="grip" class="g9-grip" /></template>
                    </span> </span
                  >{{ parts.rest
                  }}<span
                    class="g9-stop"
                    :class="{ 'g9-held': meddle.stopHeld }"
                    :style="{ '--g9-holder': meddle.stopHeld || undefined }"
                    :data-state="meddle.stop"
                    data-part="stop"
                    >{{ parts.stop }}</span
                  >
                </template>
                <template v-else>{{ current.title }}</template>
              </span>
              <span
                class="g9-second"
                :class="{ 'g9-held': current.id === 'contribute' && meddle.lineHeld }"
                :style="
                  current.id === 'contribute'
                    ? {
                        '--g9-ink': meddle.paint?.from,
                        '--g9-ink-far': meddle.paint?.to,
                        '--g9-holder': meddle.lineHeld || undefined,
                      }
                    : undefined
                "
                aria-hidden="true"
                data-part="line"
                data-solid
              >
                <template v-if="current.swap && around">
                  {{ around.before
                  }}<WordSwap
                    :words="current.swap.words"
                    :running="live"
                    :still="motion.reduced.value"
                    :ripple="ripple"
                  />{{ around.after }}
                </template>
                <template v-else>{{ current.highlight }}</template>
              </span>
            </h1>
            <p class="g9-lede" data-solid>{{ current.line }}</p>
            <div class="g9-actions">
              <span
                class="g9-main"
                :class="{ 'g9-held': current.id === 'contribute' && meddle.edgeHeld }"
                :style="
                  current.id === 'contribute'
                    ? { '--g9-wide': `${meddle.wide}px`, '--g9-holder': meddle.edgeHeld || undefined }
                    : undefined
                "
                data-part="main"
                data-solid
              >
                <UButton color="primary" size="xl">
                  <span class="g9-label">{{ current.primary }}</span>
                </UButton>
                <i v-if="current.id === 'contribute' && meddle.edgeHeld" class="g9-grip g9-grip-edge" />
              </span>
              <span v-if="current.secondary" data-solid>
                <UButton color="neutral" variant="ghost" size="xl" :label="current.secondary" />
              </span>
            </div>
          </div>
          <PlayStage
            v-if="current.id === 'play'"
            class="g9-stage"
            :metrics="metrics"
            :running="live"
            :still="motion.reduced.value"
            :ripple="ripple"
          >
            <PlayGame :metrics="metrics" :running="live" :still="motion.reduced.value" :ripple="ripple" />
          </PlayStage>
          <LearnStage
            v-else-if="current.id === 'learn'"
            class="g9-stage"
            :metrics="metrics"
            :running="live"
            :still="motion.reduced.value"
            :ripple="ripple"
            :swap="current.swap?.words"
          />
          <TeachStage
            v-else-if="current.id === 'teach'"
            class="g9-stage"
            :look="teachLook"
            :teachers="teachers"
            :metrics="metrics"
            :running="live"
            :still="motion.reduced.value"
            :ripple="ripple"
          />
          <ContributeStage
            v-else
            class="g9-stage"
            :metrics="metrics"
            :running="live"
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
/* The two ends of the choice's gradient behind the grid, and the two the second line is painted with. Registered
   as colours, so the glows cross-fade when the choice changes and the line does when someone repaints it. */
@property --g9-accent {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff6900;
}

@property --g9-accent-far {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff6900;
}

@property --g9-ink {
  syntax: '<color>';
  inherits: false;
  initial-value: #ff6900;
}

@property --g9-ink-far {
  syntax: '<color>';
  inherits: false;
  initial-value: #ff6900;
}

/* Everything hangs on the grid: the menu sits in its second row, the words start under it and each choice's stage
   starts on the grid's eleventh line. The headline and the menu are set in Figtree, as in the Paper file; the
   system's own heading face is the body's. */
.g9 {
  position: relative;
  isolation: isolate;
  overflow: clip;
  /* Two names: the parts kept from v08 ask for the first, this version's own for the second. */
  container: g8 g9 / inline-size;
  min-height: calc(var(--g7-cell) * 15);
  padding: calc(var(--g7-cell) * (1 + var(--g7-rows)) + 26px) 20px calc(var(--g7-cell) * 2);
  --g7-display: var(--font-heading);
  background: var(--ui-bg);
  font-family: var(--font-sans);
  transition:
    --g9-accent 0.7s ease,
    --g9-accent-far 0.7s ease;
}

/* The flying logo becomes the bar's mark, a disc that grows from behind it; the name and the account actions come
   in beside it. */
.g9-bar :deep(.k2-wordmark-words),
.g9-bar :deep(.k2-bar-end) {
  transition:
    opacity 0.4s ease-out,
    transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
}

.g9-bar :deep(.k2-wordmark-mark) {
  transition:
    opacity 0.12s ease-out,
    transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}

.g9-bar-waiting :deep(.k2-wordmark-mark),
.g9-bar-waiting :deep(.k2-wordmark-words),
.g9-bar-waiting :deep(.k2-bar-end) {
  opacity: 0;
}

.g9-bar-waiting :deep(.k2-wordmark-mark) {
  transform: scale(0.5);
}

.g9-bar-waiting :deep(.k2-wordmark-words) {
  transform: translateX(-10px);
}

@media (prefers-reduced-motion: reduce) {
  .g9-bar :deep(.k2-wordmark-mark),
  .g9-bar :deep(.k2-wordmark-words),
  .g9-bar :deep(.k2-bar-end) {
    transition: none;
  }
}

.g9-alone {
  min-height: max(calc(var(--g7-cell) * 15), calc(100dvh - 72px));
}

.g9-back {
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
}

.g9-glow,
.g9-lines {
  position: absolute;
  inset: 0;
}

.g9-glow {
  background:
    radial-gradient(
      circle max(260px, 31cqw) at 21.5% 514px in oklab,
      color-mix(in oklab, var(--g9-accent) 18%, transparent),
      transparent
    ),
    radial-gradient(
      circle max(240px, 27.5cqw) at 80.5% 644px in oklab,
      color-mix(in oklab, var(--g9-accent-far) 16%, transparent),
      transparent
    );
}

.g9-lines {
  --g9-line: color-mix(in srgb, var(--color-slate-400) 24%, transparent);
  background-image:
    linear-gradient(to right, var(--g9-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--g9-line) 1px, transparent 1px);
  background-position: var(--g7-x0) 0;
  background-size: var(--g7-cell) var(--g7-cell);
}

/* The grid fades into the page at the sides and at the bottom. */
.g9-fade {
  position: absolute;
}

.g9-fade-start,
.g9-fade-end {
  inset-block: 0;
  width: min(96px, 8cqw);
}

.g9-fade-start {
  left: 0;
  background: linear-gradient(to right, var(--ui-bg), transparent);
}

.g9-fade-end {
  right: 0;
  background: linear-gradient(to left, var(--ui-bg), transparent);
}

.g9-fade-low {
  inset-inline: 0;
  bottom: 0;
  height: 112px;
  background: linear-gradient(to top, var(--ui-bg), transparent);
}

/* A soft white behind the words, so no lit cell sits under a letter. */
.g9-clear {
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
.g9-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.g9-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 100%;
  text-align: center;
}

.g9-title {
  max-width: 100%;
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--g7-display);
  font-size: clamp(34px, 5.21cqw, 75px);
  font-weight: 800;
}

/* The headline as plain words, for a screen reader: the lines people see have parts that move. */
.g9-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Each line is as wide as its words, so the second line's gradient runs from its first letter to its last. */
.g9-first,
.g9-second {
  display: block;
  width: fit-content;
  max-width: 100%;
  margin-inline: auto;
  text-wrap: balance;
}

.g9-first {
  line-height: 1.28;
  letter-spacing: -0.03em;
}

.g9-second {
  position: relative;
  margin-top: -0.133em;
  --g9-ink: var(--g7-from);
  --g9-ink-far: var(--g7-to);
  background: linear-gradient(100deg in oklab, var(--g9-ink), var(--g9-ink-far));
  transition:
    --g9-ink 0.5s ease,
    --g9-ink-far 0.5s ease;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  line-height: 1.147;
  letter-spacing: -0.02em;
}

.g9-lede {
  max-width: 720px;
  min-height: 60px;
  margin: 20px 0 0;
  color: var(--ui-text-toned);
  font-size: 20px;
  line-height: 30px;
  text-wrap: balance;
}

.g9-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 31px;
}

/* The main action's own colour, blurred under it. Contribute's cursors drag its right edge out: the label gains
   the room and the whole action shifts by half of it, so its left edge stays where it was. */
.g9-main {
  position: relative;
  display: inline-flex;
  isolation: isolate;
  transition: translate 0.5s cubic-bezier(0.77, 0, 0.175, 1);
  translate: calc(var(--g9-wide, 0px) / 2) 0;
}

.g9-main::before {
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

.g9-label {
  padding-inline: calc(var(--g9-wide, 0px) / 2);
  transition: padding 0.5s cubic-bezier(0.77, 0, 0.175, 1);
}

.g9-stage {
  align-self: stretch;
}

/* Contribute: "Help" comes down on a thread and swings to rest. The pivot is far above the word, so a small turn
   is a wide sway. */
.g9-drop {
  position: relative;
  display: inline-block;
  transform-origin: 50% -320px;
  animation: g9-lower 2.5s ease-in-out both;
}

.g9-drop::before {
  position: absolute;
  bottom: calc(100% - 0.26em);
  left: 50%;
  width: 2px;
  height: 640px;
  background: var(--color-slate-400);
  content: '';
  animation: g9-thread 3s ease-out both;
}

@keyframes g9-lower {
  0% {
    transform: translateY(-280px) rotate(3.6deg);
    animation-timing-function: cubic-bezier(0.33, 1, 0.68, 1);
  }

  56% {
    transform: translateY(6px) rotate(-1.8deg);
  }

  72% {
    transform: translateY(-3px) rotate(0.9deg);
  }

  86% {
    transform: translateY(1px) rotate(-0.3deg);
  }

  100% {
    transform: none;
  }
}

@keyframes g9-thread {
  0%,
  78% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

/* What a cursor holds shows its selection in that cursor's colour: a tinted box with square grips. */
.g9-word,
.g9-stop {
  position: relative;
  display: inline-block;
}

.g9-word {
  transition: rotate 0.45s cubic-bezier(0.23, 1, 0.32, 1);
}

.g9-word.g9-held::after,
.g9-stop.g9-held::after,
.g9-second.g9-held::after,
.g9-main.g9-held::after {
  position: absolute;
  inset: 0.16em -0.07em 0.12em;
  border: 1.5px solid var(--g9-holder);
  background: color-mix(in oklab, var(--g9-holder) 12%, transparent);
  content: '';
  pointer-events: none;
}

.g9-main.g9-held::after {
  inset: -5px;
}

.g9-grip {
  position: absolute;
  z-index: 1;
  width: 9px;
  height: 9px;
  border: 1.5px solid var(--g9-holder);
  background: var(--ui-bg);
}

.g9-grip:nth-of-type(1) {
  top: calc(0.16em - 4px);
  left: calc(-0.07em - 4px);
}

.g9-grip:nth-of-type(2) {
  top: calc(0.16em - 4px);
  right: calc(-0.07em - 4px);
}

.g9-grip:nth-of-type(3) {
  bottom: calc(0.12em - 4px);
  left: calc(-0.07em - 4px);
}

.g9-grip:nth-of-type(4) {
  right: calc(-0.07em - 4px);
  bottom: calc(0.12em - 4px);
}

.g9-grip.g9-grip-edge {
  top: calc(50% - 4.5px);
  right: -9.5px;
  left: auto;
}

.g9-stop {
  transition:
    translate 0.6s cubic-bezier(0.77, 0, 0.175, 1),
    opacity 0.2s ease,
    scale 0.2s ease;
}

.g9-stop[data-state='gone'] {
  opacity: 0;
  scale: 0.4;
}

.g9-stop[data-state='carried'] {
  transition: opacity 0.2s ease;
  translate: 70px -46px;
}

/* The old words leave fast, as the pulse passes them; the new ones rise in line by line, and the stage fades in. */
.g9-swap-leave-active {
  transition: opacity 0.12s ease-out;
}

.g9-swap-leave-to {
  opacity: 0;
}

.g9-first,
.g9-second,
.g9-lede,
.g9-actions {
  animation: g9-rise 0.42s cubic-bezier(0.23, 1, 0.32, 1) both;
}

.g9-second {
  animation-delay: 50ms;
}

.g9-lede {
  animation-delay: 100ms;
}

.g9-actions {
  animation-delay: 150ms;
}

.g9-stage {
  animation: g9-show 0.4s ease-out 0.2s both;
}

@keyframes g9-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@keyframes g9-show {
  from {
    opacity: 0;
  }
}

/* The first time, everything holds at its entrance's first frame until the ring sets off, then follows the logo out
   of the middle: the headline first, the cards last. */
.g9-first-time .g9-first {
  animation-delay: 420ms;
}

.g9-first-time .g9-second {
  animation-delay: 500ms;
}

.g9-first-time .g9-lede {
  animation-delay: 620ms;
}

.g9-first-time .g9-actions {
  animation-delay: 700ms;
}

.g9-first-time .g9-first,
.g9-first-time .g9-second {
  animation-duration: 0.7s;
}

.g9-first-time .g9-stage {
  animation-delay: 760ms;
}

.g9-first-time :deep(.ps-game) {
  animation-delay: 780ms;
}

.g9-first-time :deep(.ps-game:nth-child(2)) {
  animation-delay: 860ms;
}

.g9-first-time :deep(.ps-game:nth-child(3)) {
  animation-delay: 930ms;
}

.g9-first-time :deep(.ps-game:nth-child(4)) {
  animation-delay: 990ms;
}

.g9-waiting .g9-first,
.g9-waiting .g9-second,
.g9-waiting .g9-lede,
.g9-waiting .g9-actions,
.g9-waiting .g9-stage,
.g9-waiting :deep(.ps-game) {
  animation-play-state: paused;
}

@container g9 (max-width: 639px) {
  .g9-lede {
    font-size: 17px;
    line-height: 26px;
  }

  .g9-stage {
    margin-top: 40px;
  }
}

/* From a tablet up, the words keep one height, so every stage starts on the same grid line. */
@container g9 (min-width: 640px) {
  .g9-head {
    min-height: calc(var(--g7-cell) * (9 - var(--g7-rows)) - 26px);
  }
}

/* Reduced motion keeps the fade, which says the words changed, and drops the movement. */
@media (prefers-reduced-motion: reduce) {
  .g9,
  .g9-second,
  .g9-main,
  .g9-label,
  .g9-word,
  .g9-stop {
    transition: none;
  }

  .g9-first,
  .g9-second,
  .g9-lede,
  .g9-actions {
    animation-name: g9-show;
    animation-delay: 0s;
  }

  .g9-drop,
  .g9-drop::before {
    animation: none;
  }

  .g9-drop::before {
    display: none;
  }
}
</style>
