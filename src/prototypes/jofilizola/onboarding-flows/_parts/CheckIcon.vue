<script setup lang="ts">
// A checklist item's mark: done, the first win still to come, or a plain step still to do.
defineProps<{ done: boolean; win?: boolean }>()
</script>

<template>
  <UIcon :name="done ? 'i-lucide-circle-check' : win ? 'i-lucide-star' : 'i-lucide-circle'" class="size-6 flex-none" :class="done || win ? 'text-primary' : 'text-dimmed'" aria-hidden="true" />
</template>
