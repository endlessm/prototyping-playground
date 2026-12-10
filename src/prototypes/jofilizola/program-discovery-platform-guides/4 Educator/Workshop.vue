<!-- @studio-id jc01et490esje0h2 -->
<script setup lang="ts">
import WorkshopPage from '../_parts/WorkshopPage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.educator, sample: samples.educator }
</script>

<template>
  <WorkshopPage audience="educator" />
</template>
