<script setup lang="ts">
import type { SkillDomain } from './types'
import { getDomainColor } from './utils'

const props = defineProps<{
  domains: SkillDomain[]
}>()

const getGradientStops = (direction: 'to bottom' | 'to right') => {
  const colors = props.domains
    .map((domain) => getDomainColor(domain))
    .filter((color): color is string => color !== undefined)

  if (colors.length === 0) return ''

  const colorStops = colors
    .map((color, index) => {
      const percentage =
        colors.length > 1 ? (index / (colors.length - 1)) * 100 : 50
      return `var(--color-${color}-300) ${percentage}%`
    })
    .join(', ')

  return `linear-gradient(${direction}, ${colorStops})`
}

const mobileGradient = computed(() => getGradientStops('to bottom'))
const desktopGradient = computed(() => getGradientStops('to right'))
</script>

<template>
  <UCard class="lg:hidden" :style="{ background: mobileGradient }">
    <div class="flex flex-col gap-6">
      <slot />
    </div>
  </UCard>
  <UCard class="hidden lg:block" :style="{ background: desktopGradient }">
    <div class="flex flex-row gap-6 [&>*]:w-1/3 justify-center">
      <slot />
    </div>
  </UCard>
</template>
