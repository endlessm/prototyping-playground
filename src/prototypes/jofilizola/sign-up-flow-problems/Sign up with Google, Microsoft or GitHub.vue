<!-- @studio-id r7ngbcadqfbtsdmr -->
<!-- @studio-state 1e00hxfxn0c2x7mz 1 · How to sign up -->
<!-- @studio-state 9anamfnvdsrsdckj 2 · Date of birth -->
<!-- @studio-state jgt4smwcj2w84ktk 3 · Confirm your age -->
<!-- @studio-state peg2ckhck1qe97fc 4 · Terms of Use -->
<!-- @studio-state 5295gz0ekh20jkxs 5 · Username and name -->
<!-- @studio-state 81fjvr4wh578wkjk 6 · Welcome email -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone signs up with Google, Microsoft or GitHub. The provider’s own page, between the Terms and the profile, isn’t shown.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · How to sign up", props: { step: 'options' } },
  { title: "2 · Date of birth", props: { step: 'dob' } },
  { title: "3 · Confirm your age", props: { step: 'confirmAge' } },
  { title: "4 · Terms of Use", props: { step: 'terms' } },
  { title: "5 · Username and name", props: { step: 'profile' } },
  { title: "6 · Welcome email", props: { step: 'welcome' } },
]
</script>

<template>
  <Flow flow="providerSignup" :step="step" />
</template>
