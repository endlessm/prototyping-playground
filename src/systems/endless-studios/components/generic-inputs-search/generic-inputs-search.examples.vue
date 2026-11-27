<!--
  The search input's examples: empty, then with a search typed.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsSearch from './generic-inputs-search.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsSearch model-value="" />
  </Example>

  <Example name="Typed">
    <GenericInputsSearch model-value="Pixel" />
  </Example>
</template>
