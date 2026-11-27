<!--
  The colour input's examples: the palette open on the game form's tag colours, then closed on another colour.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsInputColor from './generic-inputs-input-color.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsInputColor model-value="#6C5DD3" title="Tag Color" open />
  </Example>

  <Example name="Closed">
    <GenericInputsInputColor model-value="#27CEA6" title="Tag Color" :open="false" />
  </Example>
</template>
