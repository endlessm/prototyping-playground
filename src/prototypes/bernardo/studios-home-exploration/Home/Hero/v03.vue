<!-- @studio-id nqh4gpqc8527cv2a -->
<!-- One world: the four choices are four places on one wide scene, joined by roads along the orthogonal lines. Choosing one travels there. Contribute is a board where the requests are pinned. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import TopBar from '../_kit2/TopBar.vue'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'
import HeroMap from '../_hero/HeroMap.vue'
import HeroWorld from '../_hero/HeroWorld.vue'
import { choiceCopy, whoLine } from '../_hero/choices'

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
</script>

<template>
  <TopBar v-if="!insidePage" />
  <KitSection ref="section" lines glow="top" :tints="[current.accent]" :strength="0.45" space="tight" bleed>
    <!-- The choice comes first, as in the other heroes: on a phone it sits above the words; from 640px wide it stands
         between the words and the world it moves through. -->
    <div class="h3-stack">
      <div class="h3-compass">
        <HeroMap v-model="picked" />
      </div>
      <KitContainer class="h3-heads">
        <!-- Every choice's words, hidden, hold the tallest one's room: what comes after them never moves. -->
        <div class="h3-ghosts" aria-hidden="true" inert>
          <div v-for="(words, id) in choiceCopy" :key="id" class="h3-head h3-ghost">
            <div class="h3-title">
              <p class="h3-eyebrow">Welcome to the Workshop</p>
              <SectionHeading ghost :level="1" size="xl" :title="words.title" :highlight="words.highlight" break-highlight />
            </div>
            <div class="h3-side">
              <p class="h3-line">{{ words.line }}</p>
              <SectionActions class="h3-actions" :actions="words.actions" size="lg" />
              <p class="h3-meta">{{ words.meta }}</p>
              <p class="h3-meta">{{ whoLine }}</p>
            </div>
          </div>
        </div>
        <Transition name="h3-swap" mode="out-in">
          <div :key="choice" class="h3-head">
            <div class="h3-title">
              <p class="h3-eyebrow">Welcome to the Workshop</p>
              <SectionHeading :level="1" size="xl" :title="copy.title" :highlight="copy.highlight" break-highlight />
            </div>
            <div class="h3-side">
              <p class="h3-line">{{ copy.line }}</p>
              <SectionActions class="h3-actions" :actions="copy.actions" size="lg" />
              <p class="h3-meta">{{ copy.meta }}</p>
              <p class="h3-meta">{{ whoLine }}</p>
            </div>
          </div>
        </Transition>
      </KitContainer>
    </div>
    <HeroWorld class="h3-world" :choice="choice" @go="setChoice" />
  </KitSection>
</template>

<style scoped>
.h3-stack {
  display: flex;
  flex-direction: column;
}

/* The words sit in one wide row above the world: the title on the left, the line and actions on the right. */
.h3-heads {
  display: grid;
}

.h3-heads > *,
.h3-ghost {
  grid-area: 1 / 1;
}

.h3-ghosts {
  display: grid;
  visibility: hidden;
}

.h3-head {
  display: grid;
  align-self: start;
  gap: 20px;
  padding-top: 8px;
}

.h3-eyebrow {
  margin: 0 0 12px;
  color: var(--ui-text-muted);
  font-size: 14px;
  font-weight: 500;
}

.h3-line {
  margin: 0;
  color: var(--ui-text-toned);
  font-size: 17px;
  line-height: 1.55;
}

.h3-actions {
  margin-top: 20px;
}

.h3-meta {
  margin: 12px 0 0;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 20px;
}

.h3-meta + .h3-meta {
  margin-top: 4px;
}

/* The map of the world's four places is the hero's switch; it stands on the world's top edge. */
.h3-compass {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  margin-top: 32px;
  padding-inline: var(--kit-gutter);
}

.h3-world {
  margin-top: 4px;
}

.h3-swap-enter-active {
  transition: opacity 0.3s ease-out;
}

.h3-swap-leave-active {
  transition: opacity 0.14s ease-in;
}

.h3-swap-enter-from,
.h3-swap-leave-to {
  opacity: 0;
}

@container kit-section (max-width: 639px) {
  .h3-compass {
    margin-top: 8px;
    padding-inline: 8px;
  }

  .h3-heads {
    margin-top: 16px;
  }
}

/* From 640px the words come first on screen and the map stands on the world's top edge. */
@container kit-section (min-width: 640px) {
  .h3-compass {
    order: 1;
  }
}

@container kit-section (min-width: 1024px) {
  .h3-head {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 56px;
    align-items: end;
    padding-top: 24px;
  }

  .h3-line {
    font-size: 18px;
  }

  .h3-compass {
    margin-top: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .h3-swap-enter-active,
  .h3-swap-leave-active {
    transition: none;
  }
}
</style>
