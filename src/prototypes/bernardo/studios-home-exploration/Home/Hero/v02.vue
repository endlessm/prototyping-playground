<!-- @studio-id jzywtv25b66yvg89 -->
<!-- Side by side: the switch and the words on the left, each choice's content large on the right, running off the page's edge. Contribute is three plain sentences, one per kind. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import TopBar from '../_kit2/TopBar.vue'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'
import ContributeSentences from '../_hero/ContributeSentences.vue'
import HeroCopy from '../_hero/HeroCopy.vue'
import HeroSwitch from '../_hero/HeroSwitch.vue'
import LearnLesson from '../_hero/LearnLesson.vue'
import PlayGames from '../_hero/PlayGames.vue'
import TeachPrograms from '../_hero/TeachPrograms.vue'
import { choiceCopy } from '../_hero/choices'

const { choice, current, setChoice } = useHeroChoice()
const insidePage = useInsidePage()

const picked = computed({
  get: () => choice.value,
  set: (id: HeroChoiceId) => setChoice(id),
})
const copy = computed(() => choiceCopy[choice.value])

// The top bar scrolls to this section and moves focus to it.
const section = ref<InstanceType<typeof KitSection>>()
const root = computed(() => section.value?.$el as HTMLElement | undefined)
useHeroAnchor(root)

const stages = { learn: LearnLesson, teach: TeachPrograms, play: PlayGames, contribute: ContributeSentences }
</script>

<template>
  <TopBar v-if="!insidePage" />
  <KitSection ref="section" lines glow="left" :tints="[current.accent]" :strength="0.5" space="tight" bleed>
    <div class="h2-layout">
      <div class="h2-words">
        <p class="h2-eyebrow">Welcome to the Workshop</p>
        <HeroSwitch v-model="picked" align="start" class="h2-switch" />
        <Transition name="h2-swap" mode="out-in">
          <HeroCopy :key="choice" :copy="copy" align="start" size="lg" class="h2-copy" />
        </Transition>
      </div>
      <div
        class="h2-stage"
        :class="{ 'h2-runs': choice === 'contribute' }"
        :style="{ '--h2-soft': current.soft, '--h2-accent': current.accent }"
      >
        <div class="h2-panel" aria-hidden="true" />
        <Transition name="h2-slide" mode="out-in">
          <component :is="stages[choice]" :key="choice" class="h2-content" />
        </Transition>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
/* The words line up with the page's column on the left; the stage takes everything to the right edge and past it. */
.h2-layout {
  --h2-inset: max(var(--kit-gutter), calc((100cqw - 1216px) / 2));
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 36px;
  padding-top: 8px;
}

.h2-words {
  min-width: 0;
  padding-inline: var(--h2-inset) var(--kit-gutter);
}

.h2-eyebrow {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 14px;
  font-weight: 500;
}

.h2-switch {
  margin-top: 12px;
}

.h2-copy {
  margin-top: 24px;
}

/* The stage: a soft panel of the choice's colour that runs off the right edge, the content on it. Windows and cards
   fit whole inside it; only Contribute's strips, which are bands, run clearly past the edge (--hero-bleed), with
   their words inside. */
.h2-stage {
  --hero-bleed: 0px;
  position: relative;
  min-width: 0;
  margin-left: var(--kit-gutter);
  padding: 16px var(--kit-gutter) 16px 16px;
}

.h2-panel {
  position: absolute;
  inset: 0 -48px 0 0;
  border-radius: var(--kit-radius-xl) 0 0 var(--kit-radius-xl);
  background:
    linear-gradient(90deg, color-mix(in srgb, var(--h2-accent) 16%, #fff), var(--h2-soft) 55%, #fff0),
    var(--h2-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--h2-accent) 18%, transparent);
  transition: background-color 0.45s ease-out;
}

.h2-content {
  position: relative;
}

.h2-swap-enter-active {
  transition: opacity 0.3s ease-out;
}

.h2-swap-leave-active {
  transition: opacity 0.14s ease-in;
}

.h2-swap-enter-from,
.h2-swap-leave-to {
  opacity: 0;
}

/* A new choice's content slides in from the edge it runs off. */
.h2-slide-enter-active {
  transition:
    opacity 0.35s ease-out,
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.h2-slide-leave-active {
  transition:
    opacity 0.16s ease-in,
    transform 0.16s ease-in;
}

.h2-slide-enter-from {
  opacity: 0;
  transform: translateX(48px);
}

.h2-slide-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}

@container kit-section (min-width: 640px) {
  .h2-stage {
    padding: 24px var(--kit-gutter) 24px 24px;
  }

  .h2-stage.h2-runs {
    --hero-bleed: 160px;
    --hero-bleed-radius: 0px;
    padding-right: 0;
  }
}

/* Side by side: the words in a column on the left, wide enough for the switch on one line; the stage from there to
   the edge. */
@container kit-section (min-width: 1024px) {
  .h2-layout {
    grid-template-columns: calc(var(--h2-inset) + 440px) minmax(0, 1fr);
    gap: 40px;
    align-items: center;
    padding-block: 24px 16px;
  }

  .h2-words {
    /* Held near the top, not centered on the stage: the stages differ in height, and the switch must stay put. */
    align-self: start;
    margin-top: 72px;
    padding-inline: var(--h2-inset) 0;
  }

  .h2-stage {
    display: flex;
    align-items: center;
    min-height: 680px;
    margin-left: 0;
    padding: 32px var(--h2-inset) 32px 24px;
  }

  .h2-content {
    flex: 1;
    min-width: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .h2-swap-enter-active,
  .h2-swap-leave-active,
  .h2-slide-enter-active,
  .h2-slide-leave-active,
  .h2-panel {
    transition: none;
  }
}
</style>
