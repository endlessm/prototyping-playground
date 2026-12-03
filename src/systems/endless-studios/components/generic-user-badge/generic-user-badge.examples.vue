<!--
  The user badge's examples: one per role it names.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericUserBadge from './generic-user-badge.vue';
</script>

<template>
  <Example name="Default">
    <GenericUserBadge badge="mentor" />
  </Example>

  <Example name="Leader">
    <GenericUserBadge badge="leader" />
  </Example>

  <Example name="Facilitator">
    <GenericUserBadge badge="facilitator" />
  </Example>
</template>
