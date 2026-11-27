<!--
  The filter's examples: the task filters with All selected, then with Done selected.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericFilter from './generic-filter.vue';
</script>

<template>
  <Example name="Default">
    <GenericFilter default-filter="All" />
  </Example>

  <Example name="Done selected">
    <GenericFilter default-filter="Done" />
  </Example>
</template>
