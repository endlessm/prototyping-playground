<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import rocket from './art/clay-optimization.webp'
import magnifier from './art/clay-qa.webp'
import PixelHero from './PixelHero.vue'
import { palettes, steps, type PaletteId } from './sprite'
import { useCardVariant } from '../cards'

// A lesson at work: the creature draws itself once, step by step. The arrows and the paints take over from there.
// Soft Curves uses only the clay illustrations (Subdomain Illustrations, Clay Morphism, the picked ones), never origami.
const props = defineProps<{ running: boolean; still: boolean }>()

const step = ref(props.still ? steps.length : 1)
const palette = ref<PaletteId>('tangerine')
const taken = ref(props.still)
let timer: ReturnType<typeof setInterval> | undefined

function stop() {
  clearInterval(timer)
  timer = undefined
}

watch(
  () => props.running && !taken.value,
  (drawing) => {
    stop()
    if (!drawing) return
    timer = setInterval(() => {
      if (step.value < steps.length) step.value++
      else taken.value = true
    }, 420)
  },
  { immediate: true },
)
onBeforeUnmount(stop)

function take(to: number) {
  taken.value = true
  step.value = Math.min(steps.length, Math.max(1, to))
}

const cards = useCardVariant()
</script>

<template>
  <div class="lesson">
    <figure class="skill skill-start">
      <img :src="rocket" alt="" />
      <figcaption class="text-sm text-muted">Performance</figcaption>
    </figure>

    <UCard :variant="cards" :ui="{ body: 'p-3 sm:p-3' }">
      <div class="canvas">
        <PixelHero
          class="creature"
          :step="step"
          :palette="palette"
          :live="running"
          :label="`A small round creature, ${steps[step - 1]!.toLowerCase()} done`"
        />
        <div class="absolute start-1 top-4 flex flex-col" role="group" aria-label="Color">
          <button
            v-for="paint in palettes"
            :key="paint.id"
            type="button"
            class="paint"
            :aria-pressed="palette === paint.id"
            :aria-label="paint.name"
            @click="palette = paint.id"
          >
            <span :style="{ background: paint.body }" />
          </button>
        </div>
      </div>
      <div class="flex items-center gap-2 pt-3">
        <div class="min-w-0 flex-1 ps-1">
          <p class="mb-2 flex items-baseline gap-2 text-sm">
            <span class="truncate font-semibold text-highlighted">{{ steps[step - 1] }}</span>
            <span class="shrink-0 text-muted tabular-nums">{{ step }} of {{ steps.length }}</span>
          </p>
          <UProgress :model-value="step" :max="steps.length" size="xs" />
        </div>
        <UButton
          icon="i-lucide-chevron-left"
          color="neutral"
          variant="ghost"
          size="lg"
          aria-label="Previous step"
          :disabled="step === 1"
          @click="take(step - 1)"
        />
        <UButton
          icon="i-lucide-chevron-right"
          color="neutral"
          variant="ghost"
          size="lg"
          aria-label="Next step"
          :disabled="step === steps.length"
          @click="take(step + 1)"
        />
      </div>
    </UCard>

    <figure class="skill skill-end">
      <img :src="magnifier" alt="" />
      <figcaption class="text-sm text-muted">Quality Assurance</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.lesson {
  display: grid;
  max-width: 560px;
  margin-inline: auto;
}

.canvas {
  position: relative;
  display: flex;
  height: 208px;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  border-radius: 10px;
  background: linear-gradient(to top, var(--ui-bg-accented) 36px, var(--ui-bg-elevated) 36px);
}

.creature {
  width: 176px;
  height: 176px;
  margin-bottom: 14px;
}

.paint {
  display: grid;
  width: 40px;
  height: 44px;
  place-items: center;
}

.paint span {
  width: 18px;
  height: 18px;
  border-radius: 50%;
}

.paint[aria-pressed='true'] span {
  box-shadow:
    0 0 0 2px var(--ui-bg-elevated),
    0 0 0 4px var(--ui-text-highlighted);
}

.paint:focus-visible {
  border-radius: 8px;
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: -4px;
}

.skill {
  display: none;
  text-align: center;
}

.skill img {
  width: 148px;
  height: 148px;
  object-fit: contain;
  animation: float 7s ease-in-out infinite alternate;
}

.skill-end img {
  animation-duration: 8.5s;
  animation-direction: alternate-reverse;
}

.skill figcaption {
  margin-top: 16px;
}

@keyframes float {
  from {
    transform: translateY(4px) rotate(-3deg);
  }

  to {
    transform: translateY(-6px) rotate(3deg);
  }
}

@container hero (min-width: 900px) {
  .lesson {
    max-width: none;
    grid-template-columns: 1fr minmax(0, 600px) 1fr;
    align-items: center;
  }

  .skill {
    display: grid;
    justify-items: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skill img {
    animation: none;
  }
}
</style>
