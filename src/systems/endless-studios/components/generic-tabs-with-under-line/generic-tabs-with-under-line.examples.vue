<!--
  The tabs with underline's examples: an institution's tabs with Users current, then Codes.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericTabsWithUnderLine from './generic-tabs-with-under-line.vue';
</script>

<template>
  <Example name="Default">
    <GenericTabsWithUnderLine current-tab="Users" />
  </Example>

  <Example name="Codes">
    <GenericTabsWithUnderLine current-tab="Codes" />
  </Example>
</template>
