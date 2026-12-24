<!-- @studio-id z114xqngsgpkabk2 -->
<!-- Side by side, big object: the words on the left, and on the right one large object you can handle on a flat paper that runs off the page: the creature you paint, an open playbook, a hand of game covers, a pile of requests. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import Action from '../_kit2/Action.vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import TopBar from '../_kit2/TopBar.vue'
import { choicePaper } from '../_kit2/tokens'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'
import { playbookPages } from '../_hero/content'
import Switch from '../_hero/r2-Switch.vue'
import Book from '../_hero/r2-v06-Book.vue'
import Fan from '../_hero/r2-v06-Fan.vue'
import Paint from '../_hero/r2-v06-Paint.vue'
import Stack from '../_hero/r2-v06-Stack.vue'
import { heroCopy } from '../_hero/r2-copy'
import type { PaletteId } from '../_hero/r2-sprite'

const { choice, setChoice } = useHeroChoice()
const insidePage = useInsidePage()
const picked = computed({ get: () => choice.value, set: (id: HeroChoiceId) => setChoice(id) })
const copy = computed(() => heroCopy[choice.value])

const section = ref<InstanceType<typeof Sheet>>()
useHeroAnchor(computed(() => section.value?.$el as HTMLElement | undefined))

// What the visitor did with each object stays while they look at another choice. Cobalt stands out on tangerine.
const palette = ref<PaletteId>('cobalt')
const step = ref(1)
const played = ref(false)
const book = ref(playbookPages[2]!.id)
</script>

<template>
  <TopBar v-if="!insidePage" />
  <Sheet ref="section" lines :tints="[choicePaper[choice].sheet]" :strength="0.15" space="tight" class="he6-root">
    <div class="he6">
      <div class="he6-words">
        <Switch v-model="picked" align="start" plain />
        <Transition name="he6-swap" mode="out-in">
          <Title :key="choice" :title="copy.title" :lede="copy.line" :level="1" size="display" class="he6-title">
            <div class="he6-actions">
              <Action label="Create free account" />
              <Action :label="copy.second.label" :href="copy.second.href" kind="ghost" />
            </div>
          </Title>
        </Transition>
      </div>

      <div class="he6-stage" :style="{ backgroundColor: choicePaper[choice].paper }">
        <Transition name="he6-swap" mode="out-in">
          <Paint
            v-if="choice === 'learn'"
            v-model:palette="palette"
            v-model:step="step"
            v-model:played="played"
          />
          <Book v-else-if="choice === 'teach'" v-model="book" />
          <Fan v-else-if="choice === 'play'" />
          <Stack v-else />
        </Transition>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
/* Bernardo's lines stay; the plus marks at their crossings go (DIRECTION, Never 2). */
.he6-root :deep(.kit-grid-svg path + path) {
  display: none;
}

.he6 {
  display: grid;
  gap: 40px;
}

.he6-words {
  display: grid;
  justify-items: start;
  gap: 28px;
}

.he6-title :deep(.k2-lede) {
  max-width: 26em;
}

.he6-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

/* The page's corners are 8px; the kit's Action is rounder. */
.he6-actions :deep(.k2-action) {
  border-radius: 8px;
}

/* The stage runs to the screen's edges on a phone, and off the right edge from a wide tablet on. */
.he6-stage {
  height: 420px;
  margin-inline: calc(-1 * var(--kit-gutter));
  overflow: hidden;
  transition: background-color 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.he6-swap-enter-active {
  transition:
    opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.he6-swap-leave-active {
  transition: opacity 0.12s ease-in;
}

.he6-swap-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.he6-swap-leave-to {
  opacity: 0;
}

@container kit-section (min-width: 1024px) {
  /* The words hang from a fixed line beside the stage, so the switch and the headline keep their place whatever the
     headline's length; the stage keeps its height, so the section does too. */
  .he6 {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: start;
    gap: 56px;
    margin-top: -12px;
  }

  .he6-words {
    gap: 36px;
    padding-top: 80px;
  }

  .he6-title :deep(.k2-title) {
    font-size: 80px;
    line-height: 0.96;
  }

  .he6-title :deep(.k2-lede) {
    font-size: 19px;
  }

  .he6-stage {
    height: 640px;
    margin-inline: 0 calc(-1 * (var(--kit-gutter) + max(0px, (100cqw - 1216px - 2 * var(--kit-gutter)) / 2)));
    border-radius: 8px 0 0 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .he6-stage,
  .he6-swap-enter-active,
  .he6-swap-leave-active {
    transition: none;
  }
}
</style>
