<!--
  The select's examples: a chosen cohort, nothing chosen yet with a validation error, and disabled.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsSelectOneDdl from './generic-inputs-select-one-ddl.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsSelectOneDdl model-value="spring-2026" title="Cohort" placeholder="Choose a cohort" />
  </Example>

  <Example name="Error">
    <GenericInputsSelectOneDdl model-value="" title="Cohort" error-message="Choose a cohort to continue" />
  </Example>

  <Example name="Disabled">
    <GenericInputsSelectOneDdl model-value="summer-2026" title="Cohort" disabled />
  </Example>
</template>
