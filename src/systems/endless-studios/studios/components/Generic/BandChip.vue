<script setup lang="ts">
import { bandChipClass } from '~/utils/scoringBandColors'

defineProps<{
  label: string
  rank: number
  bandCount: number
}>()
</script>

<template>
  <UBadge variant="soft" :class="bandChipClass(rank, bandCount)">
    {{ label }}
  </UBadge>
</template>
