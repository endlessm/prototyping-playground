<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// v05's background: thin orthogonal lines on a 56px grid with a small plus at every other crossing, soft glows of
// colour behind them, and edges that fade out. Drawn at the real size of the box it fills, so the grid keeps its
// pitch at any width instead of stretching.
const props = withDefaults(
  defineProps<{
    // One or two colours for the glows. The first is the main one.
    tints?: string[]
    // Where the colour sits: v05's two glows ('hero'), one side, both sides, or none.
    glow?: 'hero' | 'left' | 'right' | 'sides' | 'top' | 'none'
    // How strong the colour is, 0 to 1. v05 is about 0.5.
    strength?: number
    pitch?: number
    marks?: boolean
    // Fade the lines out toward the edges, as v05 does.
    fade?: boolean
  }>(),
  {
    tints: () => ['#ff6900'],
    glow: 'hero',
    strength: 0.5,
    pitch: 56,
    marks: true,
    fade: true,
  },
)

const root = ref<HTMLElement>()
const size = ref({ width: 0, height: 0 })
let observer: ResizeObserver | undefined

onMounted(() => {
  if (!root.value) return
  observer = new ResizeObserver(([entry]) => {
    const box = entry!.contentRect
    size.value = { width: Math.round(box.width), height: Math.round(box.height) }
  })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())

// The grid is centred, so both edges end the same way.
const paths = computed(() => {
  const { width, height } = size.value
  const pitch = props.pitch
  if (!width || !height) return { lines: '', marks: '' }
  const startX = (width % pitch) / 2 || pitch / 2
  const startY = (height % pitch) / 2 || pitch / 2
  let lines = ''
  let marks = ''
  for (let x = startX; x <= width; x += pitch) lines += `M${x} 0V${height}`
  for (let y = startY; y <= height; y += pitch) lines += `M0 ${y}H${width}`
  if (props.marks)
    for (let x = startX + pitch; x < width; x += pitch * 2)
      for (let y = startY + pitch; y < height; y += pitch * 2)
        marks += `M${x - 3} ${y}H${x + 3}M${x} ${y - 3}V${y + 3}`
  return { lines, marks }
})

// The same two soft glows as v05's stage, or one per side.
const places: Record<
  string,
  { left: string; top: string; width: string; height: string; tint: number; alpha: number }[]
> = {
  hero: [
    { left: '6%', top: '4%', width: '56%', height: '72%', tint: 0, alpha: 1 },
    { left: '44%', top: '22%', width: '50%', height: '66%', tint: 1, alpha: 0.7 },
  ],
  left: [{ left: '-12%', top: '-10%', width: '60%', height: '120%', tint: 0, alpha: 1 }],
  right: [{ left: '52%', top: '-10%', width: '60%', height: '120%', tint: 0, alpha: 1 }],
  sides: [
    { left: '-14%', top: '-10%', width: '54%', height: '120%', tint: 0, alpha: 1 },
    { left: '60%', top: '-10%', width: '54%', height: '120%', tint: 1, alpha: 1 },
  ],
  top: [{ left: '15%', top: '-40%', width: '70%', height: '100%', tint: 0, alpha: 1 }],
  none: [],
}

const glows = computed(() =>
  places[props.glow]!.map((place) => {
    const tint = props.tints[place.tint] ?? props.tints[0]!
    const amount = Math.round(props.strength * place.alpha * 40)
    return {
      left: place.left,
      top: place.top,
      width: place.width,
      height: place.height,
      background: `radial-gradient(closest-side, color-mix(in srgb, ${tint} ${amount}%, transparent), transparent)`,
    }
  }),
)
</script>

<template>
  <div ref="root" class="kit-lines" aria-hidden="true">
    <div class="kit-glows">
      <div v-for="(style, index) in glows" :key="index" class="kit-glow" :style="style" />
    </div>
    <div class="kit-grid" :class="{ 'kit-fade': fade }">
      <svg
        v-if="size.width"
        class="kit-grid-svg"
        :width="size.width"
        :height="size.height"
        :viewBox="`0 0 ${size.width} ${size.height}`"
        fill="none"
      >
        <path :d="paths.lines" stroke="#94A3B8" stroke-opacity=".16" />
        <path :d="paths.marks" stroke="#94A3B8" stroke-opacity=".4" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.kit-lines {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

/* The color fades to nothing before the section's top and bottom edges, as the lines do, so two sections never
   meet on a straight line of color. */
.kit-glows {
  position: absolute;
  inset: 0;
  mask-image: linear-gradient(transparent, #000 min(160px, 22%), #000 calc(100% - min(160px, 22%)), transparent);
}

.kit-glow {
  position: absolute;
  border-radius: 50%;
  transition: background 0.8s ease-out;
}

.kit-grid {
  position: absolute;
  inset: 0;
}

/* v05's veils, as masks: the lines fade into whatever sits behind them, white or tinted. */
.kit-fade {
  mask-image:
    linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent),
    linear-gradient(transparent, #000 12%, #000 86%, transparent);
  mask-composite: intersect;
}

.kit-grid-svg {
  display: block;
}

@media (prefers-reduced-motion: reduce) {
  .kit-glow {
    transition: none;
  }
}
</style>
