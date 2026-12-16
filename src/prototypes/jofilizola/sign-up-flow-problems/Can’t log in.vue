<!-- @studio-id 362vb5f048awsgqd -->
<!-- @studio-state xkewqfv3q096ayb5 1 · Account turned off -->
<!-- @studio-state g8c992ep518pa7js 2 · Log-in cancelled -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Two ways log-in ends on the app’s callback page: a turned-off account, and a log-in the person cancelled.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · Account turned off", props: { step: 'disabled' } },
  { title: "2 · Log-in cancelled", props: { step: 'aborted' } },
]
</script>

<template>
  <Flow flow="cantLogIn" :step="step" />
</template>
