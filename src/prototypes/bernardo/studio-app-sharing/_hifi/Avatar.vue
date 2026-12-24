<script setup lang="ts">
import { people, type Person } from '../_data/people'

defineProps<{ who: Person; small?: boolean }>()
</script>

<template>
  <UAvatar
    :text="people[who].initials"
    :alt="people[who].name"
    :size="small ? '2xs' : 'xs'"
    :ui="{ root: people[who].color, fallback: 'font-semibold text-white' }"
  />
</template>
