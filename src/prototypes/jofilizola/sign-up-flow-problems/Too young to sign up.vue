<!-- @studio-id khpdcmt2v5p7kme5 -->
<!-- @studio-state yt3nqr5j107t7mwy 1 · How to sign up -->
<!-- @studio-state xgjam3bmvw6wb4e0 2 · Date of birth -->
<!-- @studio-state nk44ctjq7ctbr03r 3 · You can’t create an account yet -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone under the age limit where they live tries to sign up.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · How to sign up", props: { step: 'options' } },
  { title: "2 · Date of birth", props: { step: 'dob' } },
  { title: "3 · You can’t create an account yet", props: { step: 'tooYoung' } },
]
</script>

<template>
  <Flow flow="tooYoung" :step="step" />
</template>
