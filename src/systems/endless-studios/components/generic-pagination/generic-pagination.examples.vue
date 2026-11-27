<!--
  The pagination's examples: a middle page, the first page and the last page.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericPagination from './generic-pagination.vue';
</script>

<template>
  <Example name="Default">
    <GenericPagination show-previous show-next />
  </Example>

  <Example name="First page">
    <GenericPagination :show-previous="false" show-next />
  </Example>

  <Example name="Last page">
    <GenericPagination show-previous :show-next="false" />
  </Example>
</template>
