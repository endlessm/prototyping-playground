<!-- @studio-id s34j1c7sw33tczfz -->
<script setup lang="ts">
import AboutPage from '../_parts/AboutPage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.educator, sample: samples.educator }
</script>

<template>
  <AboutPage audience="educator" catalogue-path="4 Educator/Catalogue" />
</template>
