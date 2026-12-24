<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useSection } from '../_kit/motion'
import { steps } from './r2-sprite'

// The steps of drawing the creature as one quiet horizontal track: a 2px line with 12 stops, the progress running
// along it, and the current step named above. On first view it plays from the first step to `rest` while the
// drawing follows; pointing at it or taking focus holds it, and pressing a stop hands it over. On a phone the stops
// become Previous and Next, so every target stays 44px.
const step = defineModel<number>('step', { required: true })
const played = defineModel<boolean>('played', { required: true })
const props = withDefaults(defineProps<{ rest?: number; name?: string; center?: boolean }>(), {
  rest: steps.length,
  name: 'Draw your hero',
  center: false,
})

const { running, reduced } = useSection()
const held = ref(false)
const said = ref('')
let timer: ReturnType<typeof setInterval> | undefined

function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}

watch(
  [running, reduced, held],
  () => {
    if (reduced.value && !played.value) {
      step.value = props.rest
      played.value = true
    }
    if (running.value && !held.value && !played.value && !timer)
      timer = setInterval(() => {
        if (step.value >= props.rest) {
          stop()
          played.value = true
        } else step.value += 1
      }, 220)
    else if (!running.value || held.value || played.value) stop()
  },
  { immediate: true },
)
onBeforeUnmount(stop)

function take(to: number) {
  played.value = true
  stop()
  step.value = Math.min(steps.length, Math.max(1, to))
  said.value = `Step ${step.value} of ${steps.length}: ${steps[step.value - 1]}`
}

const done = computed(() => (step.value - 1) / (steps.length - 1))
</script>

<template>
  <div
    class="r2k"
    :class="{ 'r2k-center': center }"
    @pointerenter="held = true"
    @pointerleave="held = false"
    @focusin="held = true"
    @focusout="held = false"
  >
    <p class="r2k-now">
      <span class="r2k-count">{{ name }} · {{ step }} of {{ steps.length }}</span>
      <span class="r2k-line">
        <Transition name="r2k-fade">
          <span :key="step" class="r2k-label">{{ steps[step - 1] }}</span>
        </Transition>
      </span>
    </p>
    <ol class="r2k-stops" :style="{ '--r2k-done': done }">
      <li v-for="(label, i) in steps" :key="label">
        <button
          type="button"
          class="r2k-stop"
          :class="{ 'r2k-past': i + 1 < step, 'r2k-here': i + 1 === step }"
          :aria-label="`Step ${i + 1}: ${label}`"
          :aria-current="i + 1 === step ? 'step' : undefined"
          @click="take(i + 1)"
        >
          <span class="r2k-dot" aria-hidden="true" />
        </button>
      </li>
    </ol>
    <div class="r2k-pager">
      <UButton
        icon="i-lucide-chevron-left"
        color="neutral"
        variant="ghost"
        size="lg"
        aria-label="Previous step"
        class="r2k-arrow"
        :disabled="step <= 1"
        @click="take(step - 1)"
      />
      <div class="r2k-bar" aria-hidden="true">
        <span v-for="i in steps.length" :key="i" :class="{ 'r2k-on': i <= step }" />
      </div>
      <UButton
        icon="i-lucide-chevron-right"
        color="neutral"
        variant="ghost"
        size="lg"
        aria-label="Next step"
        class="r2k-arrow"
        :disabled="step >= steps.length"
        @click="take(step + 1)"
      />
    </div>
    <p class="r2k-said" aria-live="polite">{{ said }}</p>
  </div>
</template>

<style scoped>
.r2k {
  --r2k-ink: #17181c;
  --r2k-fill: #17181c;
  display: grid;
  gap: 6px;
  width: 100%;
}

.r2k-now {
  display: grid;
  gap: 1px;
  margin: 0;
}

.r2k-count {
  color: color-mix(in srgb, currentColor 80%, transparent);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* The current step's name, always whole: one line, the next one crossfading in its place. */
.r2k-line {
  display: grid;
  height: 26px;
}

.r2k-label {
  grid-area: 1 / 1;
  align-self: center;
  color: var(--r2k-ink);
  font-size: 17px;
  font-weight: 600;
  line-height: 26px;
  white-space: nowrap;
}

.r2k-center .r2k-now,
.r2k-center .r2k-line {
  justify-items: center;
  text-align: center;
}

.r2k-fade-enter-active,
.r2k-fade-leave-active {
  transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.r2k-fade-enter-from,
.r2k-fade-leave-to {
  opacity: 0;
}

.r2k-stops {
  display: none;
}

.r2k-pager {
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  gap: 4px;
}

.r2k-arrow {
  justify-content: center;
  width: 44px;
  height: 44px;
  color: var(--r2k-ink);
}

.r2k-bar {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 3px;
}

.r2k-bar span {
  height: 4px;
  border-radius: 2px;
  background: #17181c1f;
  transition: background-color 0.26s linear;
}

.r2k-bar .r2k-on {
  background: var(--r2k-fill);
}

.r2k-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@container kit-section (min-width: 640px) {
  .r2k {
    gap: 10px;
  }

  .r2k-line {
    height: 28px;
  }

  .r2k-label {
    font-size: 20px;
    letter-spacing: -0.01em;
    line-height: 28px;
  }

  .r2k-pager {
    display: none;
  }

  .r2k-stops {
    position: relative;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    margin: 0 -8px;
    padding: 0;
    list-style: none;
  }

  /* The line runs between the first and last stop's centres; the progress fills it from the left. */
  .r2k-stops::before,
  .r2k-stops::after {
    position: absolute;
    top: 50%;
    right: calc(100% / 24);
    left: calc(100% / 24);
    height: 2px;
    margin-top: -1px;
    border-radius: 1px;
    content: '';
  }

  .r2k-stops::before {
    background: #17181c1f;
  }

  .r2k-stops::after {
    background: var(--r2k-fill);
    transform: scaleX(var(--r2k-done));
    transform-origin: left;
    transition: transform 0.26s linear;
  }

  .r2k-stop {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 100%;
    height: 32px;
    border-radius: 6px;
    cursor: pointer;
  }

  .r2k-stop:focus-visible {
    outline: 2px solid #17181c;
    outline-offset: -2px;
  }

  .r2k-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #fff;
    box-shadow: inset 0 0 0 2px #17181c33;
    transition:
      transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
      background-color 0.26s linear,
      box-shadow 0.26s linear;
  }

  .r2k-past .r2k-dot {
    background: var(--r2k-fill);
    box-shadow: none;
  }

  .r2k-here .r2k-dot {
    background: #fff;
    box-shadow: inset 0 0 0 3px var(--r2k-fill);
    transform: scale(1.75);
  }

  @media (hover: hover) {
    .r2k-stop:hover .r2k-dot {
      transform: scale(1.4);
    }

    .r2k-stop.r2k-here:hover .r2k-dot {
      transform: scale(1.75);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .r2k *,
  .r2k-stops::after {
    transition: none !important;
  }
}
</style>
