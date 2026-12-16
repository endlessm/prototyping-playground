<!-- @studio-id b0d474w4gdypmm27 -->
<!-- @studio-state jcy7m9agesxzppb3 1 · How to sign up -->
<!-- @studio-state k2bhepn0gqpz3a0m 2 · Date of birth -->
<!-- @studio-state fx6wr27sye0sk237 3 · Confirm your age -->
<!-- @studio-state zc2d20gkr179s2g9 4 · Terms of Use -->
<!-- @studio-state 8a7v520r06d8fybs 5 · Email and password -->
<!-- @studio-state 4h53s5tecymv07t8 6 · Username and name -->
<!-- @studio-state 4kbeg91565695s1j 7 · The verification email -->
<!-- @studio-state yw850j0d6nx7hr2t 8 · Verify your email -->
<!-- @studio-state 6xxk162rmnwmfwbp 9 · Welcome email -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// An adult signs up with an email and a password, from How to sign up to the welcome email.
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
  { title: "7 · The verification email", props: { step: 'verifyEmail' } },
  { title: "8 · Verify your email", props: { step: 'verify' } },
  { title: "9 · Welcome email", props: { step: 'welcome' } },
]
</script>

<template>
  <Flow flow="emailAdult" :step="step" />
</template>
