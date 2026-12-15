<!-- @studio-id nfevc4k78afyga3n -->
<!-- @studio-state a5zqf79q4kzksc5b 1 · Log in -->
<!-- @studio-state n2133sgy6y0q2mnc 2 · Password reset -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone resets their password. The reset email and form aren’t shown; only the page at the end changed.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · Log in", props: { step: 'login' } },
  { title: "2 · Password reset", props: { step: 'reset' } },
]
</script>

<template>
  <Flow flow="reset" :step="step" />
</template>
