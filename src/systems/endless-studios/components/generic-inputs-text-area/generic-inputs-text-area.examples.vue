<!--
  The text area's examples: a filled answer, and an empty one after validation.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsTextArea from './generic-inputs-text-area.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsTextArea
      model-value="I've built two platformers in Endstar and I love level design. I can help with puzzles and playtesting, and I'd like to learn how to write dialogue."
      title="Why do you want to join?"
      rows="5"
    />
  </Example>

  <Example name="Error">
    <GenericInputsTextArea model-value="" title="Why do you want to join?" rows="5" error-message="Tell the team a little about yourself" />
  </Example>
</template>
