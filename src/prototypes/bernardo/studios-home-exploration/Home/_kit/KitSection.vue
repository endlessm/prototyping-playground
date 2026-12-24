<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import LineField from './LineField.vue'
import { provideSectionMotion, useSectionMotion } from './motion'
import { provideHeading } from './heading'
import { useInsidePage } from './page'

// Every section's shell: a full-width band that answers to its own width (it is a size container named
// kit-section), its background, the spacing above and below, and the centred content column.
const props = withDefaults(
  defineProps<{
    // Names the section for screen readers when it has no SectionHeading.
    label?: string
    // The band behind the content: white, a soft tint of `tints[0]`, or nothing (the section paints its own).
    tone?: 'white' | 'tint' | 'none'
    // v05's orthogonal lines and soft colour behind the content.
    lines?: boolean
    tints?: string[]
    glow?: 'hero' | 'left' | 'right' | 'sides' | 'top' | 'none'
    strength?: number
    // Space above and below: the page's rhythm, half of it, or none (a section that bleeds to its edges).
    space?: 'normal' | 'tight' | 'none'
    // Let the default slot run the full width. Wrap contained parts in KitContainer yourself.
    bleed?: boolean
    // The landmark the band is: a section, or the page's footer (contentinfo).
    as?: 'section' | 'footer'
  }>(),
  {
    label: undefined,
    tone: 'white',
    lines: false,
    tints: () => ['#ff6900'],
    glow: 'hero',
    strength: 0.5,
    space: 'normal',
    bleed: false,
    as: 'section',
  },
)

const root = ref<HTMLElement>()
const motion = useSectionMotion(root)
provideSectionMotion(motion)

const headingId = useId()
const hasHeading = provideHeading(headingId)

// A tint fades in from white over the section's first 160px and out over its last, as the glows do, so two sections
// never meet on a straight line of color. A footer is the page's end, so its tint runs to the bottom.
const background = computed(() => {
  if (props.tone !== 'tint') return props.tone === 'white' ? '#fff' : 'transparent'
  const tint = `color-mix(in srgb, ${props.tints[0]} 6%, #fff)`
  const end = props.as === 'footer' ? tint : '#fff'
  return `linear-gradient(#fff, ${tint} min(160px, 22%), ${tint} calc(100% - min(160px, 22%)), ${end})`
})

// Alone in its view, a section shorter than the window would end on the system's grey page: the page is white.
if (!useInsidePage()) {
  let before = ''
  onMounted(() => {
    before = document.documentElement.style.background
    document.documentElement.style.background = '#fff'
  })
  onBeforeUnmount(() => (document.documentElement.style.background = before))
}
</script>

<template>
  <component
    :is="as"
    ref="root"
    class="kit-section home-type"
    :class="`kit-space-${space}`"
    :aria-label="hasHeading ? undefined : label"
    :aria-labelledby="hasHeading ? headingId : undefined"
    :data-motion="motion.reduced.value ? 'still' : motion.running.value ? 'running' : 'paused'"
    :style="{ background, '--kit-play': motion.running.value ? 'running' : 'paused' }"
  >
    <LineField v-if="lines" :tints="tints" :glow="glow" :strength="strength" />
    <slot name="back" />
    <div class="kit-body">
      <!-- The section's state, for a version file's own markup (inject only reaches the section's children). -->
      <slot v-if="bleed" :running="motion.running.value" :reduced="motion.reduced.value" :on-screen="motion.onScreen.value" />
      <div v-else class="kit-container">
        <slot :running="motion.running.value" :reduced="motion.reduced.value" :on-screen="motion.onScreen.value" />
      </div>
    </div>
  </component>
</template>

<style scoped src="./type.css"></style>

<style scoped>
.kit-section {
  position: relative;
  overflow: clip;
  container: kit-section / inline-size;
  isolation: isolate;
}

/* The kit's variables. They sit on the body, inside the container, so they can follow the section's width. */
.kit-body {
  --kit-gutter: 20px;
  --kit-space: 64px;
  --kit-gap: 24px;
  --kit-radius-sm: 6px;
  --kit-radius-md: 12px;
  --kit-radius-lg: 20px;
  --kit-radius-xl: 28px;
  --kit-ink: var(--ui-text-highlighted);
  --kit-text: var(--ui-text);
  --kit-muted: var(--ui-text-muted);
  --kit-line: #94a3b829;
  --kit-line-strong: #94a3b866;
  --kit-action: #d03d0b;
  position: relative;
  padding-block: var(--kit-space);
  color: var(--kit-text);
  font-family: var(--font-sans);
}

.kit-space-tight > .kit-body {
  padding-block: calc(var(--kit-space) / 2);
}

.kit-space-none > .kit-body {
  padding-block: 0;
}

.kit-container {
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter);
}

@container kit-section (min-width: 640px) {
  .kit-body {
    --kit-gutter: 28px;
    --kit-space: 88px;
    --kit-gap: 28px;
  }
}

@container kit-section (min-width: 1024px) {
  .kit-body {
    --kit-gutter: 32px;
    --kit-space: 112px;
    --kit-gap: 32px;
  }
}
</style>
