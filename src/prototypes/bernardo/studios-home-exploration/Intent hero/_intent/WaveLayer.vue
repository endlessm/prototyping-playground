<script setup lang="ts">
import { onMounted, ref } from 'vue'
import IntentGrid from './IntentGrid.vue'

const props = defineProps<{
  accent: string
  // Where the wave starts, in pixels of the layer. Without it the layer is simply there.
  origin: { x: number; y: number } | null
  calm?: boolean
  // The stage's size in design units, so the grid keeps square cells on a wider hero.
  width?: number
  height?: number
  // How long the wave takes to cover the hero, in ms, and its curve.
  duration?: number
  easing?: string
  // The ring that runs ahead of the wave.
  ring?: boolean
  // A soft mesh of cheerful colours in place of the grid and its single glow.
  mesh?: boolean
}>()
const emit = defineEmits<{ done: [] }>()

const layer = ref<HTMLElement>()
const edge = ref<HTMLElement>()

// The new world opens as a circle growing from the word that was picked, over the old one.
onMounted(() => {
  const element = layer.value
  if (!element || !props.origin || props.calm) return emit('done')
  const { x, y } = props.origin
  const reach = Math.hypot(
    Math.max(x, element.offsetWidth - x),
    Math.max(y, element.offsetHeight - y),
  )
  const timing = {
    duration: props.duration ?? 950,
    easing: props.easing ?? 'cubic-bezier(0.3, 0, 0.15, 1)',
  }
  element
    .animate(
      [
        { clipPath: `circle(0px at ${x}px ${y}px)` },
        { clipPath: `circle(${reach}px at ${x}px ${y}px)` },
      ],
      timing,
    )
    .finished.then(
      () => emit('done'),
      () => emit('done'),
    )
  edge.value?.animate(
    [
      { width: '0px', height: '0px', opacity: 0.9 },
      { width: `${reach * 2}px`, height: `${reach * 2}px`, opacity: 0 },
    ],
    timing,
  )
})
</script>

<template>
  <div
    ref="layer"
    class="layer"
    :class="{ mesh }"
    :style="{ '--accent': accent }"
  >
    <IntentGrid v-if="!mesh" :width="width" :height="height" />
    <slot />
    <span
      v-if="origin && ring !== false"
      ref="edge"
      class="edge"
      :style="{ left: `${origin.x}px`, top: `${origin.y}px` }"
    />
  </div>
</template>

<style scoped>
.layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  /* Its pieces carry z-indexes that must stay under the next wave. */
  isolation: isolate;
  background:
    radial-gradient(
      ellipse 46% 60% at 66% 46%,
      color-mix(in srgb, var(--accent) 13%, #fff),
      transparent
    ),
    color-mix(in srgb, var(--accent) 4%, #fff);
}

/* Light enough to read over, strong enough that the white cards stand off it. The choice's own colour is strongest. */
.layer.mesh {
  background:
    radial-gradient(
      ellipse 42% 55% at 70% 40%,
      color-mix(in srgb, var(--accent) 18%, transparent),
      transparent 70%
    ),
    radial-gradient(
      ellipse 38% 50% at 12% 18%,
      rgb(244 114 182 / 0.15),
      transparent 70%
    ),
    radial-gradient(
      ellipse 40% 45% at 92% 88%,
      rgb(56 189 248 / 0.16),
      transparent 70%
    ),
    radial-gradient(
      ellipse 36% 48% at 30% 92%,
      rgb(250 204 21 / 0.16),
      transparent 70%
    ),
    radial-gradient(
      ellipse 30% 40% at 50% 10%,
      rgb(52 211 153 / 0.13),
      transparent 70%
    ),
    #fff;
}

.edge {
  position: absolute;
  width: 0;
  height: 0;
  border: 2px solid var(--accent);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  translate: -50% -50%;
}
</style>