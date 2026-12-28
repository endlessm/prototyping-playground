<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import type { ViewportSizeOwner } from '../composables/useViewportSize'
import {
  matchPreset,
  VIEWPORT_PRESETS,
  type ViewportSize,
} from '../utils/viewportSize'

// Viewport size, in a view's top bar: at Fit to window an icon, with a size
// the size itself, its percentage when the view is shrunk, and an × back to
// Fit to window. The menu lists Fit to window and the presets, the current
// one marked; a turned preset still counts as that preset.
const props = defineProps<{ viewport: ViewportSizeOwner }>()
const { t } = useI18n()

const sizeLabel = ({ width, height }: ViewportSize) =>
  t('viewport.size', { width, height })
const label = computed(() => {
  const size = props.viewport.shown.value
  if (!size) return ''
  const scale = props.viewport.scale.value
  if (scale >= 1) return sizeLabel(size)
  // Never "100%" for a view that is shrunk, however slightly.
  const percent = Math.min(99, Math.round(scale * 100))
  return t('viewport.scaled', { size: sizeLabel(size), percent })
})

const items = computed<DropdownMenuItem[][]>(() => {
  const size = props.viewport.shown.value
  const current = matchPreset(size)
  return [
    [
      {
        label: t('viewport.fit'),
        type: 'checkbox',
        checked: !size,
        onSelect: () => props.viewport.set(null),
      },
    ],
    VIEWPORT_PRESETS.map((preset) => ({
      label: t(`viewport.sizes.${preset.id}`),
      description: sizeLabel(preset.size),
      type: 'checkbox',
      checked: preset.id === current?.id,
      onSelect: () => props.viewport.set(preset.size),
    })),
  ]
})
</script>

<template>
  <div class="flex shrink-0 items-center gap-0.5">
    <UDropdownMenu :items="items" :content="{ align: 'end' }">
      <UTooltip :text="t('viewport.label')" :disabled="!!label">
        <UButton
          size="xs"
          color="neutral"
          variant="ghost"
          :icon="label ? undefined : 'i-lucide-monitor-smartphone'"
          :label="label || undefined"
          :aria-label="
            label ? t('viewport.named', { size: label }) : t('viewport.label')
          "
          class="tabular-nums"
        />
      </UTooltip>
    </UDropdownMenu>
    <UTooltip v-if="label" :text="t('viewport.fit')">
      <UButton
        size="xs"
        color="neutral"
        variant="ghost"
        icon="i-lucide-x"
        :aria-label="t('viewport.fit')"
        @click="viewport.set(null)"
      />
    </UTooltip>
  </div>
</template>
