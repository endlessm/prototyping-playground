<!--
  The date and time input's examples: a cohort's start date, a quiz deadline with its time, an empty required date,
  and a birthday that can't change.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericInputsDateTimeInput from './generic-inputs-date-time-input.vue';
</script>

<template>
  <Example name="Default">
    <GenericInputsDateTimeInput
      model-value="2027-03-02"
      title="Start date"
      placeholder="Start date"
      only-date
      model-type="yyyy-MM-dd"
    />
  </Example>

  <Example name="Date and time">
    <GenericInputsDateTimeInput
      model-value="2027-04-15T18:00:00.000Z"
      title="Release deadline"
      placeholder="Release deadline"
      :only-date="false"
      model-type="iso"
    />
  </Example>

  <Example name="Error">
    <GenericInputsDateTimeInput model-value="" title="End date" placeholder="End date" error-message="End date is required" />
  </Example>

  <Example name="Disabled">
    <GenericInputsDateTimeInput model-value="2011-08-24" title="" placeholder="Birthday" disabled />
  </Example>
</template>
