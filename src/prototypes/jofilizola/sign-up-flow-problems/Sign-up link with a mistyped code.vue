<!-- @studio-id ahpgzj5z882ka62q -->
<!-- @studio-state y56ryy3egp344kr9 1 · How to sign up, with a warning -->
<!-- @studio-state gtrkq651ejjzj3sh 2 · Date of birth -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone opens a sign-up link whose access code is mistyped (TB7K24 instead of TB7K42).
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · How to sign up, with a warning", props: { step: 'options' } },
  { title: "2 · Date of birth", props: { step: 'dob' } },
]
</script>

<template>
  <Flow flow="badCodeLink" :step="step" />
</template>
