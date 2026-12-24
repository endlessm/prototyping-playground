<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'

// A section in the second look: white and quiet, or one flat colour from edge to edge. It keeps the first kit's
// container (kit-section), motion state and landmark, so the Site builder treats both looks alike.
withDefaults(
  defineProps<{
    label?: string
    // The flat colour behind the section. White when left out.
    ground?: string
    space?: 'normal' | 'tight' | 'none'
    bleed?: boolean
    as?: 'section' | 'footer'
    // The orthogonal lines, for the hero only.
    lines?: boolean
    tints?: string[]
    strength?: number
  }>(),
  {
    label: undefined,
    ground: '#ffffff',
    space: 'normal',
    bleed: false,
    as: 'section',
    lines: false,
    tints: () => ['#f58a1f', '#d3205f'],
    strength: 0.5,
  },
)
</script>

<template>
  <KitSection
    class="k2-sheet"
    tone="none"
    :label="label"
    :space="space"
    :bleed="bleed"
    :as="as"
    :lines="lines"
    :tints="tints"
    :strength="strength"
    :style="{ background: ground }"
  >
    <template #back><slot name="back" /></template>
    <template #default="state"><slot v-bind="state" /></template>
  </KitSection>
</template>

<style scoped>
.k2-sheet {
  --k2-ink: #17181c;
  --k2-text: #434754;
  --k2-muted: #626777;
  --k2-rule: #17181c1f;
  --k2-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --k2-radius: 8px;
}

/* More air than the first look: 72, 104 and 136px above and below. */
.k2-sheet :deep(> .kit-body) {
  --kit-space: 72px;
  --kit-ink: #17181c;
  --kit-text: #434754;
  --kit-muted: #626777;
}

@container kit-section (min-width: 640px) {
  .k2-sheet :deep(> .kit-body) {
    --kit-space: 104px;
  }
}

@container kit-section (min-width: 1024px) {
  .k2-sheet :deep(> .kit-body) {
    --kit-space: 136px;
  }
}
</style>
