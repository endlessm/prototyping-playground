<script setup lang="ts">
import { useHeroChoice } from '../_kit/page'
import type { HeroChoiceId } from '../_kit/tokens'

// One of the four ways in, doing what the top bar's word does: it sets the hero's choice, scrolls up to the hero and
// moves focus there. Styled like the footer's links around it; on a phone it is at least 44px tall.
const props = defineProps<{ id: HeroChoiceId; label: string }>()
const { choice, goTo } = useHeroChoice()
</script>

<template>
  <button type="button" class="ft-choice" :aria-pressed="choice === props.id" @click="goTo(props.id)">
    {{ label }}
  </button>
</template>

<style scoped>
.ft-choice {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-underline-offset: 4px;
  transition: color 150ms ease;
}

.ft-choice:hover {
  text-decoration: underline;
}

.ft-choice:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

@container kit-section (max-width: 639px) {
  .ft-choice {
    min-height: 44px;
  }
}
</style>
