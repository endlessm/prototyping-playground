<!-- @studio-id 78n56wdc68q2j61n -->
<!-- @studio-state 81ew6d6445kr6g6v 1 · How to sign up -->
<!-- @studio-state 8djytq4x33gqap8t 2 · Date of birth -->
<!-- @studio-state 9zm6qzyn45ww4m5d 3 · To help keep you safe -->
<!-- @studio-state 76v6qqepjbmce6ta 4 · Terms of Use -->
<!-- @studio-state fdvmdj3vx8jt3682 5 · Email and password -->
<!-- @studio-state 9mxrakjcc6dp2fbd 6 · Username and name -->
<!-- @studio-state 8v4dxfmcyrq7m1j3 7 · The verification email -->
<!-- @studio-state 70nxs89nzc0pmsm8 8 · Verify your email -->
<!-- @studio-state qd1m1xwhd9d79s1y 9 · Welcome email -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// A teen signs up with an email. After the date of birth they see the safety notice, and their username is read-only.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · How to sign up", props: { step: 'options' } },
  { title: "2 · Date of birth", props: { step: 'dob' } },
  { title: "3 · To help keep you safe", props: { step: 'safety' } },
  { title: "4 · Terms of Use", props: { step: 'terms' } },
  { title: "5 · Email and password", props: { step: 'email' } },
  { title: "6 · Username and name", props: { step: 'profile' } },
  { title: "7 · The verification email", props: { step: 'verifyEmail' } },
  { title: "8 · Verify your email", props: { step: 'verify' } },
  { title: "9 · Welcome email", props: { step: 'welcome' } },
]
</script>

<template>
  <Flow flow="emailTeen" :step="step" />
</template>
