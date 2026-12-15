<!-- @studio-id 3fdbnk2aww7hxh3r -->
<!-- @studio-state xn282k083g2sbs4j 1 · A date that isn’t complete -->
<!-- @studio-state 2yxwp286bbvbmfh2 2 · A name with a symbol -->
<!-- @studio-state 2f1hgpyyp4e63nbg 3 · A code that’s too short -->
<!-- @studio-state jkxq24rbc20f2j75 4 · The age check can’t run -->
<!-- @studio-state fh2db1mf9xgbyyhg 5 · The session expired -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// The errors someone can meet on the way, each on the page where it shows.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
export const states = [
  { title: "1 · A date that isn’t complete", props: { step: 'dob' } },
  { title: "2 · A name with a symbol", props: { step: 'profile' } },
  { title: "3 · A code that’s too short", props: { step: 'verify' } },
  { title: "4 · The age check can’t run", props: { step: 'blocked' } },
  { title: "5 · The session expired", props: { step: 'error' } },
]
</script>

<template>
  <Flow flow="errors" :step="step" />
</template>
