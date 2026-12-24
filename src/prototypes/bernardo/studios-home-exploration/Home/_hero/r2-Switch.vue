<script setup lang="ts">
import { nextTick, ref, useId } from 'vue'
import { choicePaper } from '../_kit2/tokens'
import { heroChoices, type HeroChoiceId } from '../_kit/tokens'

// The hero's one switch in the second look: four words on a pale sheet; the chosen one lies on its own paper.
// No glow, no icon, nothing moves sideways. Arrow keys, Home and End move the choice, as in a radio group.
const model = defineModel<HeroChoiceId>({ required: true })
withDefaults(defineProps<{ align?: 'center' | 'start'; plain?: boolean }>(), { align: 'center', plain: false })

const labelId = useId()
const group = ref<HTMLElement>()

function go(index: number) {
  const count = heroChoices.length
  model.value = heroChoices[(index + count) % count]!.id
  nextTick(() => group.value?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus())
}

const index = () => heroChoices.findIndex((choice) => choice.id === model.value)
</script>

<template>
  <div class="r2s-place" :class="`r2s-${align}`">
    <span :id="labelId" class="r2s-hidden">I want to</span>
    <div
      ref="group"
      class="r2s"
      :class="{ 'r2s-plain': plain }"
      role="radiogroup"
      :aria-labelledby="labelId"
      @keydown.left.prevent="go(index() - 1)"
      @keydown.up.prevent="go(index() - 1)"
      @keydown.right.prevent="go(index() + 1)"
      @keydown.down.prevent="go(index() + 1)"
      @keydown.home.prevent="go(0)"
      @keydown.end.prevent="go(heroChoices.length - 1)"
    >
      <button
        v-for="choice in heroChoices"
        :key="choice.id"
        type="button"
        role="radio"
        class="r2s-option"
        :aria-checked="model === choice.id"
        :tabindex="model === choice.id ? 0 : -1"
        :style="{ '--r2s-paper': choicePaper[choice.id].paper, '--r2s-ink': choicePaper[choice.id].ink }"
        @click="model = choice.id"
      >
        {{ choice.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.r2s-place {
  display: flex;
}

.r2s-center {
  justify-content: center;
}

.r2s-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.r2s {
  display: inline-flex;
  gap: 2px;
  max-width: 100%;
  padding: 4px;
  border-radius: 12px;
  background: #f5f5f3;
}

.r2s-option {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 44px;
  padding: 0 12px;
  border-radius: 8px;
  color: #434754;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.005em;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .r2s-option:hover {
    background: #17181c0d;
    color: #17181c;
  }
}

.r2s-option[aria-checked='true'] {
  background: var(--r2s-paper);
  color: var(--r2s-ink);
}

.r2s-option:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 2px;
}

@container kit-section (min-width: 640px) {
  .r2s {
    display: inline-grid;
    grid-auto-columns: 1fr;
    grid-auto-flow: column;
  }

  .r2s-option {
    padding: 0 20px;
  }

  /* Plain: no tray, the words sit on the page and only the chosen one lies on its paper. */
  .r2s-plain {
    display: inline-flex;
    gap: 8px;
  }

  .r2s-plain .r2s-option {
    padding: 0 16px;
  }
}

.r2s-plain {
  padding: 0;
  background: none;
}

@media (prefers-reduced-motion: reduce) {
  .r2s-option {
    transition: none;
  }
}
</style>
