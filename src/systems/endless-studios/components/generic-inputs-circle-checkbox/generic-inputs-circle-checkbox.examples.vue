<!--
  The circle checkbox's examples: a done step, then one still to do.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsCircleCheckbox from './generic-inputs-circle-checkbox.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsCircleCheckbox checked />
  </Example>

  <Example name="To do">
    <GenericInputsCircleCheckbox :checked="false" />
  </Example>
</template>
