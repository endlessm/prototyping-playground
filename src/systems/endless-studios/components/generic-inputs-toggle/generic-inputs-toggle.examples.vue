<!--
  The toggle's examples: on, off, and disabled.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsToggle from './generic-inputs-toggle.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsToggle model-value />
  </Example>

  <Example name="Off">
    <GenericInputsToggle :model-value="false" />
  </Example>

  <Example name="Disabled">
    <GenericInputsToggle model-value disabled />
  </Example>
</template>
