<!--
  The circle checkbox: the app's own components/Generic/inputs/CircleCheckbox.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/CircleCheckbox.vue` and tell it whether a step is done. It can't be clicked: it only
  shows progress. Bare it shows an empty circle, so this file shows a done step.
-->
<script setup lang="ts">
import CircleCheckbox from '~/components/Generic/inputs/CircleCheckbox.vue';

withDefaults(
  defineProps<{
    /** Whether the step is done. */
    checked?: boolean;
  }>(),
  { checked: true },
);
</script>

<template>
  <CircleCheckbox :checked="checked" />
</template>
