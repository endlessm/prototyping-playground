<!--
  The tabs' examples: Overview current, then Members.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericTabs from './generic-tabs.vue';
</script>

<template>
  <Example name="Default">
    <GenericTabs current-tab="overview" />
  </Example>

  <Example name="Members">
    <GenericTabs current-tab="members" />
  </Example>
</template>
