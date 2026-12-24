<!-- @studio-id xjcwf17zv4q4vqjv -->
<!-- The lesson draws itself: one quiet window under a centred headline, where a small creature of our own is drawn step by step and the visitor can take over. -->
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
import Play from '../_hero/r2-Play.vue'
import Requests from '../_hero/r2-Requests.vue'
import Switch from '../_hero/r2-Switch.vue'
import Teach from '../_hero/r2-Teach.vue'
import Learn from '../_hero/r2-v04-Learn.vue'
import { heroCopy } from '../_hero/r2-copy'
import type { PaletteId } from '../_hero/r2-sprite'

const { choice, setChoice } = useHeroChoice()
const insidePage = useInsidePage()
const picked = computed({ get: () => choice.value, set: (id: HeroChoiceId) => setChoice(id) })
const copy = computed(() => heroCopy[choice.value])

const section = ref<InstanceType<typeof Sheet>>()
useHeroAnchor(computed(() => section.value?.$el as HTMLElement | undefined))

// What the visitor did in the window stays while they look at another choice.
const step = ref(1)
const palette = ref<PaletteId>('tangerine')
const played = ref(false)
const book = ref(playbookPages[0]!.id)

const windowName: Record<HeroChoiceId, string> = {
  learn: 'Pixel Stitch',
  teach: 'Playbooks',
  play: 'Games',
  contribute: 'Requests',
}
</script>

<template>
  <TopBar v-if="!insidePage" />
  <Sheet ref="section" lines :tints="[choicePaper[choice].sheet]" :strength="0.3" space="tight" class="he4-root">
    <div class="he4">
      <div class="he4-head">
        <Switch v-model="picked" />
        <Transition name="he4-swap" mode="out-in">
          <Title :key="choice" :title="copy.title" :lede="copy.line" :level="1" size="display" align="center" class="he4-title">
            <div class="he4-actions">
              <Action label="Create free account" />
              <Action :label="copy.second.label" :href="copy.second.href" kind="ghost" />
            </div>
          </Title>
        </Transition>
      </div>

      <div class="he4-window">
        <div class="he4-bar">
          <Transition name="he4-swap" mode="out-in">
            <span :key="choice" class="he4-bar-name">{{ windowName[choice] }}</span>
          </Transition>
        </div>
        <div class="he4-body">
          <div class="he4-stage">
            <Transition name="he4-swap" mode="out-in">
              <Learn
                v-if="choice === 'learn'"
                v-model:step="step"
                v-model:palette="palette"
                v-model:played="played"
                class="he4-fill"
              />
              <Teach v-else-if="choice === 'teach'" v-model="book" />
              <Play v-else-if="choice === 'play'" class="he4-fill" />
              <Requests v-else class="he4-fill" />
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
/* Bernardo's lines stay; the plus marks at their crossings go (DIRECTION, Never 2). */
.he4-root :deep(.kit-grid-svg path + path) {
  display: none;
}

.he4-head {
  display: grid;
  justify-items: center;
  gap: 28px;
  padding-top: 8px;
}

.he4-title {
  width: 100%;
}

.he4-title :deep(.k2-lede) {
  max-width: 30em;
}

.he4-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
}

/* The page's corners are 8px; the kit's Action is rounder. */
.he4-actions :deep(.k2-action) {
  border-radius: 8px;
}

/* The window: a quiet frame and a low bar with the tool's name. */
.he4-window {
  max-width: 1152px;
  margin: 40px auto 0;
  overflow: hidden;
  border: 1px solid #17181c1f;
  border-radius: 8px;
  background: #fff;
}

.he4-bar {
  display: none;
  align-items: center;
  height: 36px;
  padding-inline: 16px;
  border-bottom: 1px solid #17181c0f;
}

.he4-bar-name {
  color: #626777;
  font-size: 13px;
  font-weight: 600;
}

.he4-body {
  display: flex;
}

.he4-stage {
  flex: 1;
  min-width: 0;
  padding: 16px;
}

.he4-swap-enter-active {
  transition: opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.he4-swap-leave-active {
  transition: opacity 0.12s ease-in;
}

.he4-swap-enter-from,
.he4-swap-leave-to {
  opacity: 0;
}

@container kit-section (min-width: 640px) {
  .he4-head {
    gap: 28px;
    padding-top: 0;
  }

  .he4-window {
    margin-top: 40px;
  }

  .he4-bar {
    display: flex;
  }

  .he4-stage {
    padding: 24px;
  }
}

@container kit-section (min-width: 1024px) {
  /* One height for every choice: the head keeps its place at the top and the window takes the rest, so a two-line
     headline makes the window shorter instead of the section taller. */
  .he4 {
    display: flex;
    flex-direction: column;
    height: 930px;
  }

  .he4-head {
    margin-top: -28px;
  }

  .he4-window {
    display: flex;
    flex: 1;
    flex-direction: column;
    width: 100%;
    min-height: 0;
    margin-top: 32px;
  }

  .he4-body {
    flex: 1;
    min-height: 0;
  }

  .he4-stage {
    display: grid;
    grid-template-rows: minmax(0, 1fr);
    align-items: center;
    padding: 20px 32px 20px 20px;
  }

  .he4-fill {
    align-self: stretch;
  }
}

@media (prefers-reduced-motion: reduce) {
  .he4-swap-enter-active,
  .he4-swap-leave-active {
    transition: none;
  }
}
</style>
