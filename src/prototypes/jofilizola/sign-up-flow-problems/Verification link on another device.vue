<!-- @studio-id cves465wg8zamter -->
<!-- @studio-state me0weye25kqqb85r 1 · The verification email -->
<!-- @studio-state 5rfr66r0w8pnseat 2 · The link, on the phone -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone signs up on a computer and opens the verification email on their phone.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · The verification email", props: { step: 'verifyEmail' } },
  { title: "2 · The link, on the phone", props: { step: 'phone' } },
]
</script>

<template>
  <Flow flow="otherDevice" :step="step" />
</template>
