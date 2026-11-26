<!--
  The select: the app's own components/Generic/inputs/SelectOneDDL.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/SelectOneDDL.vue`, bind `v-model` and pass an `options` list with the keys to read
  (`label`, `track-by`). Bare it has no options or value, so this file gives it a program's cohorts and keeps the choice
  as the person changes it.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import SelectOneDDL from '~/components/Generic/inputs/SelectOneDDL.vue';

const props = withDefaults(
  defineProps<{
    /** The chosen cohort's id, bound with `v-model` in screens. `''` shows the placeholder. */
    modelValue?: '' | 'spring-2026' | 'summer-2026' | 'fall-2026';
    /** The label above the field. */
    title?: string;
    /** The disabled first option, shown while nothing is chosen. */
    placeholder?: string;
    /** A red message under the field, from the form's validation. */
    errorMessage?: string;
    /** Greys the field out so it can't change. */
    disabled?: boolean;
  }>(),
  {
    modelValue: 'spring-2026',
    title: 'Cohort',
    placeholder: 'Choose a cohort',
    errorMessage: '',
    disabled: false,
  },
);

const cohorts = [
  { id: 'spring-2026', name: 'Game Design Foundations, Spring 2026' },
  { id: 'summer-2026', name: 'Game Design Foundations, Summer 2026' },
  { id: 'fall-2026', name: 'Game Design Foundations, Fall 2026', disabled: true },
];

// The person's choice, until the dial picks another value.
const chosen = ref<{ from: string; value: string }>();
const value = computed(() => (chosen.value?.from === props.modelValue ? chosen.value.value : props.modelValue));
</script>

<template>
  <SelectOneDDL
    id="cohort-select"
    :model-value="value"
    :title="title"
    :placeholder="placeholder"
    placeholder-value=""
    :options="cohorts"
    label="name"
    track-by="id"
    :error-message="errorMessage"
    :disabled="disabled"
    @update:model-value="chosen = { from: modelValue, value: $event }"
  />
</template>
