<!-- @studio-id vvc2000000000001 -->
<!-- @studio-state vvs1000000000001 Empty -->
<!-- @studio-state vvs2000000000001 Full -->
<script setup lang="ts">
defineProps<{ items?: number }>()
</script>

<script lang="ts">
export const states = [
  { title: 'Empty', props: { items: 0 } },
  { title: 'Full', props: { items: 12 } },
]
</script>

<template>
  <main>
    <h1>Card v02</h1>
    <p>{{ items ? `${items} items` : 'No items yet' }}</p>
  </main>
</template>
