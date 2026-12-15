<script setup lang="ts">
import { people, type Person } from '../_data/people'
import s from './hifi.module.css'

defineProps<{ who: Person; small?: boolean }>()
</script>

<template>
  <span :class="[s.avatar, small && s.avatarSmall]" :style="{ background: people[who].color }" :title="people[who].name">
    {{ people[who].initials }}
  </span>
</template>
