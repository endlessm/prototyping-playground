<!-- @studio-id q4n24yq5jcbk5mg9 -->
<!-- @studio-state ncxzrpa645edwffw 1 · Log in -->
<!-- @studio-state w55aqmza7hznwqm9 2 · Accept the new Terms of Use -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone with an account logs in after the Terms of Use changed.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · Log in", props: { step: 'login' } },
  { title: "2 · Accept the new Terms of Use", props: { step: 'terms' } },
]
</script>

<template>
  <Flow flow="login" :step="step" />
</template>
