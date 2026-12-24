<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  watch,
} from 'vue'
import { intentList, type IntentId } from './offers'

const model = defineModel<IntentId>({ required: true })
const props = defineProps<{
  // A smaller pill that still stands out: only the picked choice shows its icon, and it is painted in that
  // choice's own colours, with a glow of the same colour under the pill.
  compact?: boolean
}>()

// Where each choice's colour runs to, as on the words of the Left Aligned hero. The fill stops well short of it,
// so the white label stays readable.
const runsTo: Record<IntentId, string> = {
  play: '#fb923c',
  learn: '#facc15',
  teach: '#a855f7',
  make: '#06b6d4',
}
const paint = computed(() => {
  if (!props.compact) return undefined
  const picked = intentList.find((intent) => intent.id === model.value)!
  return {
    '--switch-from': picked.accent,
    '--switch-to': `color-mix(in oklab, ${picked.accent} 58%, ${runsTo[picked.id]})`,
  }
})

const labelId = useId()
const group = ref<HTMLElement>()
const thumb = ref({ left: 0, width: 0, ready: false })
let observer: ResizeObserver | undefined

const checked = () =>
  group.value?.querySelector<HTMLElement>('[aria-checked="true"]')

function measure() {
  const option = checked()
  if (!option) return
  thumb.value = {
    left: option.offsetLeft,
    width: option.offsetWidth,
    ready: true,
  }
}

function step(by: number) {
  const index = intentList.findIndex((intent) => intent.id === model.value)
  model.value =
    intentList[(index + by + intentList.length) % intentList.length]!.id
  nextTick(() => checked()?.focus())
}

onMounted(() => {
  measure()
  // The options change width when the web font arrives, and the compact pill's when their icon comes or goes.
  observer = new ResizeObserver(measure)
  if (group.value) observer.observe(group.value)
  group.value
    ?.querySelectorAll('[role="radio"]')
    .forEach((option) => observer!.observe(option))
})
onBeforeUnmount(() => observer?.disconnect())
watch(model, () => nextTick(measure))
</script>

<template>
  <div class="switch" :class="{ 'compact-switch': compact }" :style="paint">
    <span :id="labelId" class="prompt">I want to</span>
    <div
      ref="group"
      class="options"
      role="radiogroup"
      :aria-labelledby="labelId"
      @keydown.left.prevent="step(-1)"
      @keydown.up.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
      @keydown.down.prevent="step(1)"
    >
      <span
        class="thumb"
        :class="{ ready: thumb.ready }"
        :style="{
          width: `${thumb.width}px`,
          transform: `translateX(${thumb.left}px)`,
        }"
      />
      <button
        v-for="intent in intentList"
        :key="intent.id"
        type="button"
        role="radio"
        class="option"
        :aria-checked="model === intent.id"
        :tabindex="model === intent.id ? 0 : -1"
        @click="model = intent.id"
      >
        <UIcon :name="intent.icon" class="glyph" />{{ intent.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.switch {
  position: absolute;
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 6);
  padding: calc(var(--u) * 6);
  border: 1px solid #0f172914;
  border-radius: 999px;
  background: #ffffffe6;
  box-shadow: 0 calc(var(--u) * 8) calc(var(--u) * 24) #0f172a0f;
  backdrop-filter: blur(8px);
  white-space: nowrap;
}

.prompt {
  padding: 0 calc(var(--u) * 8) 0 calc(var(--u) * 16);
  color: var(--ui-text-highlighted);
  font-size: calc(var(--u) * 18);
  font-weight: 500;
}

.options {
  position: relative;
  display: flex;
  gap: calc(var(--u) * 2);
}

.thumb {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  border-radius: 999px;
  background: var(--ui-primary);
  opacity: 0;
  transition:
    transform 0.45s cubic-bezier(0.34, 1.3, 0.64, 1),
    width 0.45s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.thumb.ready {
  opacity: 1;
}

.option {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: calc(var(--u) * 8);
  padding: calc(var(--u) * 10) calc(var(--u) * 18);
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 18);
  font-weight: 500;
  line-height: calc(var(--u) * 24);
  cursor: pointer;
  transition: color 0.25s ease-out;
}

.option:hover {
  color: var(--ui-text-highlighted);
}

.option[aria-checked='true'] {
  color: #fff;
}

.option:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}

.glyph {
  width: calc(var(--u) * 20);
  height: calc(var(--u) * 20);
}

/* Compact. The class sits on the root itself, so a hero's own element of another name never triggers it. */
@property --switch-from {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff6900;
}

@property --switch-to {
  syntax: '<color>';
  inherits: true;
  initial-value: #ff6900;
}

.switch.compact-switch {
  gap: calc(var(--u) * 2);
  padding: calc(var(--u) * 4);
  border-color: color-mix(in srgb, var(--switch-from) 30%, #0f172914);
  background: #fff;
  box-shadow:
    0 calc(var(--u) * 10) calc(var(--u) * 28)
      color-mix(in srgb, var(--switch-from) 26%, transparent),
    0 calc(var(--u) * 1) calc(var(--u) * 3) #0f172a14;
  transition:
    --switch-from 0.45s ease-out,
    --switch-to 0.45s ease-out;
}

.switch.compact-switch .prompt {
  padding: 0 calc(var(--u) * 6) 0 calc(var(--u) * 12);
  font-size: calc(var(--u) * 14);
  font-weight: 600;
}

.switch.compact-switch .options {
  gap: 0;
}

.switch.compact-switch .thumb {
  background: linear-gradient(100deg, var(--switch-from), var(--switch-to));
  box-shadow: 0 calc(var(--u) * 3) calc(var(--u) * 10)
    color-mix(in srgb, var(--switch-from) 42%, transparent);
}

.switch.compact-switch .option {
  gap: 0;
  padding: calc(var(--u) * 7) calc(var(--u) * 13);
  color: var(--ui-text-toned);
  font-size: calc(var(--u) * 14);
  font-weight: 600;
  line-height: calc(var(--u) * 20);
}

.switch.compact-switch .option:hover {
  color: var(--ui-text-highlighted);
}

.switch.compact-switch .option[aria-checked='true'] {
  color: #fff;
}

/* Only the picked choice carries its icon, which opens beside the label as the thumb arrives. */
.switch.compact-switch .glyph {
  width: 0;
  height: calc(var(--u) * 16);
  margin-right: 0;
  opacity: 0;
  transition:
    width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    margin-right 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease-out;
}

.switch.compact-switch .option[aria-checked='true'] .glyph {
  width: calc(var(--u) * 16);
  margin-right: calc(var(--u) * 6);
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .thumb,
  .switch.compact-switch,
  .switch.compact-switch .glyph {
    transition: none;
  }
}
</style>
