<!--
  The file picker button's examples: the material form's button, a file chosen, and an image picker.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsFilePickerButton from './generic-inputs-file-picker-button.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsFilePickerButton title="Resource File" />
  </Example>

  <Example name="File chosen">
    <GenericInputsFilePickerButton title="Resource File" file-name="level-design-worksheet.pdf" />
  </Example>

  <Example name="Image">
    <GenericInputsFilePickerButton title="Cover image" is-only-images />
  </Example>
</template>
