<!-- @studio-id 4fg3gpjbf3kfxrbv -->
<script setup lang="ts">
import CataloguePage from '../_parts/CataloguePage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.independent, sample: samples.independent }
</script>

<template>
  <CataloguePage audience="independent" about-path="2 Independent learner/About Core Threadbare" />
</template>
