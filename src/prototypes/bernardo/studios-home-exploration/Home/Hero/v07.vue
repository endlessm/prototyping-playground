<!-- @studio-id 75pe7kqnfh7r7g8r -->
<!-- Grid hero, from the Paper file: a grid behind everything whose cells softly light up in the choice's colour, the four choices as large words snapped to the grid's cells, and a pulse through the grid when the choice changes. -->
<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { useSectionMotion } from '../_kit/motion'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'
import GridField from '../_hero/r3-GridField.vue'
import GridMenu from '../_hero/r3-GridMenu.vue'
import TopBar from '../_kit2/TopBar.vue'
import { gridChoices, paint } from '../_hero/r3-copy'
import { useGridMetrics } from '../_hero/r3-grid'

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
</script>

<template>
  <TopBar v-if="!insidePage" />
  <section
    ref="root"
    class="g7 home-type"
    :class="{ 'g7-alone': !insidePage }"
    :style="{
      '--g7-cell': `${metrics.cell}px`,
      '--g7-x0': `${metrics.x0}px`,
      '--g7-rows': metrics.menuRows,
      '--g7-accent': current.from,
    }"
  >
    <div class="g7-back" aria-hidden="true">
      <div class="g7-glow" />
      <div class="g7-lines" />
      <GridField
        ref="field"
        :metrics="metrics"
        :color="current.from"
        :running="motion.running.value"
        :still="motion.reduced.value"
      />
      <div class="g7-fade g7-fade-start" />
      <div class="g7-fade g7-fade-end" />
      <div class="g7-fade g7-fade-low" />
    </div>
    <div class="g7-clear" aria-hidden="true" />

    <GridMenu v-model="picked" :choices="gridChoices" :metrics="metrics" :panel-id="panelId" :tab-prefix="tabPrefix" />

    <div :id="panelId" class="g7-words" role="tabpanel" :aria-labelledby="`${tabPrefix}-${choice}`">
      <Transition name="g7-swap" mode="out-in">
        <div :key="choice" class="g7-copy" :style="paint(current)">
          <h1 class="g7-title">
            <span class="g7-first">{{ current.title }}</span>
            <span class="g7-second">{{ current.highlight }}</span>
          </h1>
          <p class="g7-lede">{{ current.line }}</p>
          <div class="g7-actions">
            <span class="g7-main">
              <UButton color="primary" size="xl" :label="current.primary" />
            </span>
            <UButton v-if="current.secondary" color="neutral" variant="ghost" size="xl" :label="current.secondary" />
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped src="../_kit/type.css"></style>

<style scoped>
/* The choice's colour behind the grid. Registered as a colour, so the glows cross-fade when the choice changes. */
@property --g7-accent {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff6900;
}

/* Everything hangs on the grid: the menu sits in its second row and the words start under it. The headline and the
   menu are set in Figtree, as in the Paper file; the system's own heading face is the body's. */
.g7 {
  position: relative;
  isolation: isolate;
  overflow: clip;
  container: g7 / inline-size;
  min-height: calc(var(--g7-cell) * 15);
  padding: calc(var(--g7-cell) * (1 + var(--g7-rows)) + 26px) 20px calc(var(--g7-cell) * 2);
  --g7-display: var(--font-heading);
  background: var(--ui-bg);
  font-family: var(--font-sans);
  transition: --g7-accent 0.7s ease;
}

.g7-alone {
  min-height: max(calc(var(--g7-cell) * 15), calc(100dvh - 72px));
}

.g7-back {
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
}

.g7-glow,
.g7-lines {
  position: absolute;
  inset: 0;
}

.g7-glow {
  background:
    radial-gradient(
      circle max(260px, 31cqw) at 21.5% 514px in oklab,
      color-mix(in oklab, var(--g7-accent) 18%, transparent),
      transparent
    ),
    radial-gradient(
      circle max(240px, 27.5cqw) at 80.5% 644px in oklab,
      color-mix(in oklab, var(--g7-accent) 12%, transparent),
      transparent
    );
}

.g7-lines {
  --g7-line: color-mix(in srgb, var(--color-slate-400) 24%, transparent);
  background-image:
    linear-gradient(to right, var(--g7-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--g7-line) 1px, transparent 1px);
  background-position: var(--g7-x0) 0;
  background-size: var(--g7-cell) var(--g7-cell);
}

/* The grid fades into the page at the sides and at the bottom. */
.g7-fade {
  position: absolute;
}

.g7-fade-start,
.g7-fade-end {
  inset-block: 0;
  width: min(96px, 8cqw);
}

.g7-fade-start {
  left: 0;
  background: linear-gradient(to right, var(--ui-bg), transparent);
}

.g7-fade-end {
  right: 0;
  background: linear-gradient(to left, var(--ui-bg), transparent);
}

.g7-fade-low {
  inset-inline: 0;
  bottom: 0;
  height: 112px;
  background: linear-gradient(to top, var(--ui-bg), transparent);
}

/* A soft white behind the words, so no lit cell sits under a letter. */
.g7-clear {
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

.g7-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.g7-title {
  max-width: 100%;
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--g7-display);
  font-size: clamp(34px, 5.21cqw, 75px);
  font-weight: 800;
}

/* Each line is as wide as its words, so the second line's gradient runs from its first letter to its last. */
.g7-first,
.g7-second {
  display: block;
  width: fit-content;
  max-width: 100%;
  margin-inline: auto;
  text-wrap: balance;
}

.g7-first {
  line-height: 1.28;
  letter-spacing: -0.03em;
}

.g7-second {
  margin-top: -0.133em;
  background: linear-gradient(100deg in oklab, var(--g7-from), var(--g7-to));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  line-height: 1.147;
  letter-spacing: -0.02em;
}

.g7-lede {
  max-width: 720px;
  min-height: 60px;
  margin: 20px 0 0;
  color: var(--ui-text-toned);
  font-size: 20px;
  line-height: 30px;
  text-wrap: balance;
}

.g7-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 31px;
}

/* The main action's own colour, blurred under it. */
.g7-main {
  position: relative;
  display: inline-flex;
  isolation: isolate;
}

.g7-main::before {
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

/* The old words leave fast, as the pulse passes them; the new ones rise in line by line. */
.g7-swap-leave-active {
  transition: opacity 0.12s ease-out;
}

.g7-swap-leave-to {
  opacity: 0;
}

.g7-first,
.g7-second,
.g7-lede,
.g7-actions {
  animation: g7-rise 0.42s cubic-bezier(0.23, 1, 0.32, 1) both;
}

.g7-second {
  animation-delay: 50ms;
}

.g7-lede {
  animation-delay: 100ms;
}

.g7-actions {
  animation-delay: 150ms;
}

@keyframes g7-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@keyframes g7-fade {
  from {
    opacity: 0;
  }
}

@container g7 (max-width: 639px) {
  .g7-lede {
    font-size: 17px;
    line-height: 26px;
  }
}

/* Reduced motion keeps the fade, which says the words changed, and drops the movement. */
@media (prefers-reduced-motion: reduce) {
  .g7 {
    transition: none;
  }

  .g7-first,
  .g7-second,
  .g7-lede,
  .g7-actions {
    animation-name: g7-fade;
    animation-delay: 0s;
  }
}
</style>
