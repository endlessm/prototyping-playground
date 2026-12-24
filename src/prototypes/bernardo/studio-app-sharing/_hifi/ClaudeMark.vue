<script setup lang="ts">
// Claude's avatar: the sparkles on a primary tint, wherever Claude speaks.
defineProps<{ small?: boolean }>()
</script>

<template>
  <UAvatar
    icon="i-lucide-sparkles"
    alt="Claude"
    :size="small ? '2xs' : 'xs'"
    :ui="{ root: 'bg-primary-50', icon: 'text-primary-600' }"
  />
</template>
