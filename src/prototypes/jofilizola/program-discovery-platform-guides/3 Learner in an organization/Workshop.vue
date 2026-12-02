<!-- @studio-id xcy250kyxqp0n9ts -->
<script setup lang="ts">
import WorkshopPage from '../_parts/WorkshopPage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.org, sample: samples.org }
</script>

<template>
  <WorkshopPage audience="org" />
</template>
