<!-- @studio-id xr6vtea9e1v6jx5w -->
<!-- @studio-state kn2s0485q335v1hr 1 · How to sign up -->
<!-- @studio-state qdcmx7783gt9v9q1 2 · Date of birth -->
<!-- @studio-state 19fzg4s67q7f5rme 3 · Confirm your age -->
<!-- @studio-state 6nwm6y86257c7czd 4 · Terms of Use -->
<!-- @studio-state 3h5jq75f9tc8krpt 5 · Log in, account exists -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone signs up with Google, Microsoft or GitHub, and that email already has an account. Log-in says so.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · How to sign up", props: { step: 'options' } },
  { title: "2 · Date of birth", props: { step: 'dob' } },
  { title: "3 · Confirm your age", props: { step: 'confirmAge' } },
  { title: "4 · Terms of Use", props: { step: 'terms' } },
  { title: "5 · Log in, account exists", props: { step: 'login' } },
]
</script>

<template>
  <Flow flow="providerExisting" :step="step" />
</template>
