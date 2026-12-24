<script setup lang="ts">
const props = defineProps<{ mark: 'new' | 'edited' }>()
const label = props.mark === 'new' ? 'New' : 'Edited'
</script>

<template>
  <UTooltip :text="label">
    <UChip
      standalone
      inset
      size="3xs"
      :color="mark === 'new' ? 'success' : 'warning'"
      role="img"
      :aria-label="label"
      class="ms-auto"
    />
  </UTooltip>
</template>
