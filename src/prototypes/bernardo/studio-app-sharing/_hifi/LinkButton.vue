<script setup lang="ts">
import { usePrototypeNavigate } from '#studio/prototype'

// A UButton that opens another view of this prototype by its path.
const props = defineProps<{ to: string }>()
const navigate = usePrototypeNavigate()
</script>

<template>
  <UButton @click="navigate(props.to)"><slot /></UButton>
</template>
