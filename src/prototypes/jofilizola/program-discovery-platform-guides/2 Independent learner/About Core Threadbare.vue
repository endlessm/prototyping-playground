<!-- @studio-id 5be5ctbb908qfxk9 -->
<script setup lang="ts">
import AboutPage from '../_parts/AboutPage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.independent, sample: samples.independent }
</script>

<template>
  <AboutPage audience="independent" catalogue-path="2 Independent learner/Catalogue" />
</template>
