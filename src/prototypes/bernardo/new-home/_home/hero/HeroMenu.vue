<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import type { Choice, ChoiceId } from './content'

// The four choices as plain words. The picked one turns black, and an orange ball hops over to sit under it. The ball
// lives inside the picked word, so it stays under its middle whatever the page's width.
const model = defineModel<ChoiceId>({ required: true })
const props = defineProps<{ choices: Choice[]; panelId: string; tabPrefix: string }>()

const list = ref<HTMLElement>()
const HOP = 420

const picked = () => list.value?.querySelector<HTMLElement>('[aria-selected="true"]')
const ball = () => list.value?.querySelector<HTMLElement>('.menu-ball')

function go(step: number | 'first' | 'last') {
  const count = props.choices.length
  const now = props.choices.findIndex((choice) => choice.id === model.value)
  const next = step === 'first' ? 0 : step === 'last' ? count - 1 : (now + step + count) % count
  model.value = props.choices[next]!.id
  nextTick(() => picked()?.focus())
}

// The ball leaves from where it is, a hop still running included, and lands under the new word.
let from: number | undefined
watch(model, () => (from = ball()?.getBoundingClientRect().left), { flush: 'pre' })
watch(
  model,
  () => {
    const now = ball()
    if (!now || from === undefined || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const away = from - now.getBoundingClientRect().left
    now.animate([{ transform: `translateX(${away}px)` }, { transform: 'none' }], {
      duration: HOP,
      easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    })
    now.animate([{ translate: '0 0' }, { translate: '0 -14px' }, { translate: '0 0' }], {
      duration: HOP,
      easing: 'ease-in-out',
    })
  },
  { flush: 'post' },
)
</script>

<template>
  <div
    ref="list"
    class="relative flex justify-center gap-1 pb-3 sm:gap-4"
    role="tablist"
    aria-label="I want to"
    @keydown.left.prevent="go(-1)"
    @keydown.right.prevent="go(1)"
    @keydown.home.prevent="go('first')"
    @keydown.end.prevent="go('last')"
  >
    <button
      v-for="choice in choices"
      :id="`${tabPrefix}-${choice.id}`"
      :key="choice.id"
      type="button"
      role="tab"
      class="tab"
      :data-choice="choice.id"
      :data-label="choice.label"
      :aria-selected="model === choice.id"
      :aria-controls="panelId"
      :tabindex="model === choice.id ? 0 : -1"
      @click="model = choice.id"
    >
      <span class="word"
        >{{ choice.label }}<span v-if="model === choice.id" class="menu-ball" aria-hidden="true"
      /></span>
    </button>
  </div>
</template>

<style scoped>
.tab {
  display: grid;
  min-height: 44px;
  place-items: center;
  padding-inline: 12px;
  border-radius: 8px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-heading);
  font-size: clamp(18px, 2.2cqw, 24px);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 32px;
  transition: color 0.2s ease;
}

/* The word's bold width is held from the start, so picking it moves nothing. */
.word,
.tab::after {
  grid-area: 1 / 1;
}

.word {
  position: relative;
}

.tab::after {
  content: attr(data-label);
  font-weight: 700;
  visibility: hidden;
}

.tab[aria-selected='true'] {
  color: var(--ui-text-highlighted);
  font-weight: 700;
}

.tab:focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: -2px;
}

@media (hover: hover) {
  .tab:hover {
    color: var(--ui-text-highlighted);
  }
}

.menu-ball {
  position: absolute;
  top: calc(100% + 6px);
  left: calc(50% - 4px);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ui-primary);
}

@media (prefers-reduced-motion: reduce) {
  .tab {
    transition: none;
  }
}
</style>
