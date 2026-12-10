<!-- @studio-id hem12kq6vwtrmvhx -->
<script setup lang="ts">
import CataloguePage from '../_parts/CataloguePage.vue'
</script>

<script lang="ts">
import { samples, users } from '../_parts/users'

export const system = { shell: true, user: users.org, sample: samples.org }
</script>

<template>
  <CataloguePage audience="org" about-path="3 Learner in an organization/About Core Threadbare" />
</template>
