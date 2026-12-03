<!--
  The file input's examples: the empty CSV upload, then one with a file chosen.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsFileInput from './generic-inputs-file-input.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsFileInput title="CSV file" accepted-formate=".csv" />
  </Example>

  <Example name="File chosen">
    <GenericInputsFileInput title="CSV file" file-name="spring-cohort-learners.csv" accepted-formate=".csv" />
  </Example>
</template>
