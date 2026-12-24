<!-- @studio-id gdrvznypmvpccpce -->
<!-- Center stage: v05's structure with the switch and copy centered, and each choice's content on a stage below. Contribute is one game scene with three pieces missing. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import TopBar from '../_kit2/TopBar.vue'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'
import ContributeScene from '../_hero/ContributeScene.vue'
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

const stages = { learn: LearnLesson, teach: TeachPrograms, play: PlayGames, contribute: ContributeScene }
</script>

<template>
  <TopBar v-if="!insidePage" />
  <KitSection ref="section" lines glow="hero" :tints="[current.accent]" :strength="0.55" space="tight">
    <div class="h1-head">
      <p class="h1-eyebrow">Welcome to the Workshop</p>
      <HeroSwitch v-model="picked" class="h1-switch" />
      <Transition name="h1-swap" mode="out-in">
        <HeroCopy :key="choice" :copy="copy" class="h1-copy" />
      </Transition>
    </div>
    <div class="h1-stage">
      <Transition name="h1-swap" mode="out-in">
        <component :is="stages[choice]" :key="choice" />
      </Transition>
    </div>
  </KitSection>
</template>

<style scoped>
.h1-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 12px;
}

.h1-eyebrow {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 14px;
  font-weight: 500;
}

.h1-switch {
  margin-top: 12px;
}

.h1-copy {
  width: 100%;
  margin-top: 28px;
}

.h1-stage {
  max-width: 1120px;
  margin: 40px auto 0;
}

.h1-swap-enter-active {
  transition: opacity 0.3s ease-out;
}

.h1-swap-leave-active {
  transition: opacity 0.14s ease-in;
}

.h1-swap-enter-from,
.h1-swap-leave-to {
  opacity: 0;
}

@container kit-section (min-width: 1024px) {
  .h1-head {
    padding-top: 24px;
  }

  .h1-copy {
    margin-top: 36px;
  }

  .h1-stage {
    margin-top: 56px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .h1-swap-enter-active,
  .h1-swap-leave-active {
    transition: none;
  }
}
</style>
