<!--
  The text input's examples: a filled field, a required one left empty, a web address, and disabled.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsTextInput from './generic-inputs-text-input.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsTextInput
      model-value="Pixel Quest"
      title="Game name *"
      placeholder="Game name"
      description="Learners see this name on the game page and in the community feed."
    />
  </Example>

  <Example name="Error">
    <GenericInputsTextInput model-value="" title="Question *" placeholder="Question" description="" error-message="Question is required" />
  </Example>

  <Example name="Url">
    <GenericInputsTextInput model-value="https://pixel-quest.example.com" title="Game link" description="" url />
  </Example>

  <Example name="Disabled">
    <GenericInputsTextInput model-value="PIXEL-2026" title="Enrollment code" description="" disabled />
  </Example>
</template>
