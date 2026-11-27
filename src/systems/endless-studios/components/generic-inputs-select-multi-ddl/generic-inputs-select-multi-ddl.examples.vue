<!--
  The multiple select's examples: two tags chosen, and none chosen with an error.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsSelectMultiDdl from './generic-inputs-select-multi-ddl.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsSelectMultiDdl title="Tags" placeholder="Tags" :chosen="2" />
  </Example>

  <Example name="Error">
    <GenericInputsSelectMultiDdl title="Tags" placeholder="Tags" :chosen="0" error-message="Choose at least one tag" />
  </Example>
</template>
