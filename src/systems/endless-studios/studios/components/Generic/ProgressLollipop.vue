<script setup lang="ts">
const {
  modelValue,
  max = 100,
  lollipopTitle = undefined,
} = defineProps<{
  modelValue: number
  max?: number
  lollipopTitle?: string
}>()
</script>

<template>
  <div class="flex flex-row items-center relative">
    <div
      class="relative overflow-hidden rounded-full flex-1 h-2"
      :class="`bg-(--ui-color-primary-100)`"
    >
      <div
        class="absolute top-0 left-0 h-full rounded-full"
        :class="`bg-(--ui-color-primary-600)`"
        :style="{
          width: `${Math.min((modelValue / max) * 100, 100)}%`,
        }"
      />
    </div>

    <div
      class="rounded-full flex justify-center items-center z-10 flex-shrink-0 w-6 h-6 -ml-3"
      :class="`bg-[var(--ui-color-primary-100)]`"
    >
      <UTooltip :text="lollipopTitle">
        <slot name="icon" />
      </UTooltip>
    </div>
  </div>
</template>
