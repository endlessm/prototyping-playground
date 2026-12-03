<!--
  The checkbox's examples: checked, unchecked, orange as in the notification settings, and disabled.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsCustomCheckBox from './generic-inputs-custom-check-box.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsCustomCheckBox model-value label="Email me when someone comments on my game" />
  </Example>

  <Example name="Unchecked">
    <GenericInputsCustomCheckBox :model-value="false" label="Email me a weekly summary of my cohort" />
  </Example>

  <Example name="Orange">
    <GenericInputsCustomCheckBox model-value orange label="Email me about new events" />
  </Example>

  <Example name="Disabled">
    <GenericInputsCustomCheckBox model-value disabled label="Email me about account security" />
  </Example>
</template>
