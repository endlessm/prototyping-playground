<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { heroChoices, type HeroChoiceId } from '../_kit/tokens'

// v05's compact "I want to" switch, with Contribute in the place of Make. Only the picked choice shows its icon, and
// it is painted in that choice's colours with a glow of the same colour under the pill. The paint starts from the
// choice's ink, so the white label passes WCAG AA. Arrow keys, Home and End move the choice, as in a radio group.
const model = defineModel<HeroChoiceId>({ required: true })
withDefaults(defineProps<{ align?: 'center' | 'start' }>(), { align: 'center' })

const picked = computed(() => heroChoices.find((choice) => choice.id === model.value)!)
const paint = computed(() => ({
  '--hs-from': picked.value.ink,
  '--hs-to': `color-mix(in oklab, ${picked.value.ink} 82%, ${picked.value.accent})`,
  '--hs-glow': picked.value.accent,
}))

const labelId = useId()
const group = ref<HTMLElement>()
const thumb = ref({ left: 0, width: 0, ready: false })
let observer: ResizeObserver | undefined

const checked = () => group.value?.querySelector<HTMLElement>('[aria-checked="true"]')

function measure() {
  const option = checked()
  if (!option) return
  thumb.value = { left: option.offsetLeft, width: option.offsetWidth, ready: true }
}

function go(index: number) {
  const count = heroChoices.length
  model.value = heroChoices[(index + count) % count]!.id
  nextTick(() => checked()?.focus())
}

const index = () => heroChoices.findIndex((choice) => choice.id === model.value)

onMounted(() => {
  measure()
  // The options change width when the web font arrives and when the picked one's icon comes or goes.
  observer = new ResizeObserver(measure)
  if (group.value) observer.observe(group.value)
  group.value?.querySelectorAll('[role="radio"]').forEach((option) => observer!.observe(option))
})
onBeforeUnmount(() => observer?.disconnect())
watch(model, () => nextTick(measure))
</script>

<template>
  <div class="hs-place" :class="`hs-align-${align}`">
    <div class="hs-switch" :style="paint">
      <span :id="labelId" class="hs-prompt">I want to</span>
      <div
        ref="group"
        class="hs-options"
        role="radiogroup"
        :aria-labelledby="labelId"
        @keydown.left.prevent="go(index() - 1)"
        @keydown.up.prevent="go(index() - 1)"
        @keydown.right.prevent="go(index() + 1)"
        @keydown.down.prevent="go(index() + 1)"
        @keydown.home.prevent="go(0)"
        @keydown.end.prevent="go(heroChoices.length - 1)"
      >
        <span
          class="hs-thumb"
          :class="{ 'hs-ready': thumb.ready }"
          :style="{ width: `${thumb.width}px`, transform: `translateX(${thumb.left}px)` }"
        />
        <button
          v-for="choice in heroChoices"
          :key="choice.id"
          type="button"
          role="radio"
          class="hs-option"
          :aria-checked="model === choice.id"
          :tabindex="model === choice.id ? 0 : -1"
          @click="model = choice.id"
        >
          <UIcon :name="choice.icon" class="hs-glyph" aria-hidden="true" />{{ choice.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The switch measures the room it is given, so it fits a centred hero and a narrow column alike. */
.hs-place {
  display: flex;
  container: hero-switch / inline-size;
  width: 100%;
}

.hs-align-center {
  justify-content: center;
}

@property --hs-from {
  syntax: '<color>';
  inherits: true;
  initial-value: #c2410c;
}

@property --hs-to {
  syntax: '<color>';
  inherits: true;
  initial-value: #c2410c;
}

@property --hs-glow {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff6900;
}

.hs-switch {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 2px;
  max-width: 100%;
  padding: 4px;
  border: 1px solid color-mix(in srgb, var(--hs-glow) 30%, #0f172914);
  border-radius: 999px;
  background: #fff;
  box-shadow:
    0 10px 28px color-mix(in srgb, var(--hs-glow) 26%, transparent),
    0 1px 3px #0f172a14;
  white-space: nowrap;
  transition:
    --hs-from 0.45s ease-out,
    --hs-to 0.45s ease-out,
    --hs-glow 0.45s ease-out;
}

.hs-prompt {
  padding: 0 6px 0 12px;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
}

.hs-options {
  position: relative;
  display: flex;
}

.hs-thumb {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  border-radius: 999px;
  background: linear-gradient(100deg, var(--hs-from), var(--hs-to));
  box-shadow: 0 3px 10px color-mix(in srgb, var(--hs-glow) 42%, transparent);
  opacity: 0;
  transition:
    transform 0.45s cubic-bezier(0.34, 1.3, 0.64, 1),
    width 0.45s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.hs-thumb.hs-ready {
  opacity: 1;
}

.hs-option {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 8px 14px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--ui-text-toned);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  cursor: pointer;
  transition: color 0.25s ease-out;
}

.hs-option:hover {
  color: var(--ui-text-highlighted);
}

.hs-option[aria-checked='true'] {
  color: #fff;
}

.hs-option:focus-visible {
  outline: 2px solid var(--hs-from);
  outline-offset: 3px;
}

/* Only the picked choice carries its icon, which opens beside the label as the thumb arrives. */
.hs-glyph {
  width: 0;
  height: 16px;
  margin-right: 0;
  opacity: 0;
  transition:
    width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    margin-right 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease-out;
}

.hs-option[aria-checked='true'] .hs-glyph {
  width: 16px;
  margin-right: 6px;
  opacity: 1;
}

/* Too narrow for the prompt inside the pill: it sits above, and the four choices keep one line. */
@container hero-switch (max-width: 419px) {
  .hs-switch {
    border-radius: 24px;
  }

  .hs-prompt {
    flex: 1 1 100%;
    padding: 4px 0 2px;
    text-align: center;
  }

  .hs-option {
    padding-inline: 11px;
  }
}

/* On a phone every choice is a full thumb's height. */
@container kit-section (max-width: 639px) {
  .hs-option {
    min-height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hs-switch,
  .hs-thumb,
  .hs-glyph {
    transition: none;
  }
}
</style>
