<!-- @studio-id 3b21p0p55avahe3q -->
<!-- @studio-state 0e2svqa6kstbv4gp 1 · How to sign up -->
<!-- @studio-state 9882fftw0h6erdta 2 · Date of birth -->
<!-- @studio-state 5f2darvnxzc6ve19 3 · Confirm your age -->
<!-- @studio-state hef089k6a833vcqw 4 · Terms of Use -->
<!-- @studio-state gtyxqv85vhsag273 5 · Email and password -->
<!-- @studio-state 5x4fzbfkctrwxrz6 6 · Username and name -->
<!-- @studio-state 5nyhfsew8a6100b4 7 · Verify your email -->
<!-- @studio-state prnwcfdttmejmmrq 8 · Email to the owner -->
<!-- @studio-state 0dn1gzfrd9dd2839 9 · Log in -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone signs up with an email that already has an account. They see what a new sign-up sees; the owner of the address gets an email instead of a code.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · How to sign up", props: { step: 'options' } },
  { title: "2 · Date of birth", props: { step: 'dob' } },
  { title: "3 · Confirm your age", props: { step: 'confirmAge' } },
  { title: "4 · Terms of Use", props: { step: 'terms' } },
  { title: "5 · Email and password", props: { step: 'email' } },
  { title: "6 · Username and name", props: { step: 'profile' } },
  { title: "7 · Verify your email", props: { step: 'verify' } },
  { title: "8 · Email to the owner", props: { step: 'ownerEmail' } },
  { title: "9 · Log in", props: { step: 'login' } },
]
</script>

<template>
  <Flow flow="existingEmail" :step="step" />
</template>
