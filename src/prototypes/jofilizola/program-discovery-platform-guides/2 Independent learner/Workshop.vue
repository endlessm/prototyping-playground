<!-- @studio-id gngt4j1yrr7rm09z -->
<script setup lang="ts">
import WorkshopPage from '../_parts/WorkshopPage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.independent, sample: samples.independent }
</script>

<template>
  <WorkshopPage audience="independent" />
</template>
