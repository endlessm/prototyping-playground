<script setup lang="ts">
// A part of the screen that Selector and Alternates can pick: while picking, hovering outlines it
// and names it, and a click anywhere on it picks it. `hover` draws the hover for a still view.
defineProps<{ label: string; pick?: boolean; hover?: boolean; selected?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <div class="group/part relative">
    <div
      class="rounded-lg outline-offset-8"
      :class="
        selected
          ? 'outline-2 outline-secondary'
          : hover
            ? 'outline-2 outline-secondary/60'
            : pick && 'group-hover/part:outline-2 group-hover/part:outline-secondary/60'
      "
    >
      <slot />
    </div>
    <span
      v-if="pick || selected"
      class="pointer-events-none absolute start-0 -top-[31px] z-10 rounded-md bg-secondary px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-white"
      :class="!selected && !hover && 'hidden group-hover/part:block'"
    >
      {{ label }}
    </span>
    <button
      v-if="pick"
      type="button"
      class="absolute -inset-2 z-10 cursor-crosshair rounded-lg focus-visible:outline-2 focus-visible:outline-secondary"
      :aria-label="`Pick ${label}`"
      @click="$emit('select')"
    />
    <slot name="extra" />
  </div>
</template>
