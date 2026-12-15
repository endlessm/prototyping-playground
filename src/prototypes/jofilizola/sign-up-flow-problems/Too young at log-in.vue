<!-- @studio-id ca7amj25shw0rvwp -->
<!-- @studio-state 3517henx2mmw4hnj 1 · Log in -->
<!-- @studio-state 0h5b6zavd06mnamw 2 · Date of birth -->
<!-- @studio-state y60bgryfakfg8f78 3 · You can’t use Endless Studios yet -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone logs in to an account with no date of birth yet, and the date they enter is under the limit.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · Log in", props: { step: 'login' } },
  { title: "2 · Date of birth", props: { step: 'dob' } },
  { title: "3 · You can’t use Endless Studios yet", props: { step: 'tooYoung' } },
]
</script>

<template>
  <Flow flow="loginTooYoung" :step="step" />
</template>
