<script setup lang="ts">
import { titleParts } from './training'

defineProps<{ text: string }>()
</script>

<template>
  <template v-for="(p, i) in titleParts(text)" :key="i"><em v-if="p.em">{{ p.text }}</em><template v-else>{{ p.text }}</template></template>
</template>
