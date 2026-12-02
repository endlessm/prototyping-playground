<!-- @studio-id t4xexkcgz4xs5szz -->
<script setup lang="ts">
import AboutPage from '../_parts/AboutPage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.org, sample: samples.org }
</script>

<template>
  <AboutPage audience="org" catalogue-path="3 Learner in an organization/Catalogue" />
</template>
