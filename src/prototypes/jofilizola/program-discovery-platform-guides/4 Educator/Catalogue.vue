<!-- @studio-id 97qyt6tnawvbywpz -->
<script setup lang="ts">
import CataloguePage from '../_parts/CataloguePage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.educator, sample: samples.educator }
</script>

<template>
  <CataloguePage audience="educator" about-path="4 Educator/About Core Threadbare" />
</template>
