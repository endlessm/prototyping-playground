<!--
  The date and time input: the app's own components/Generic/inputs/DateTimeInput.vue, copied unchanged. Screens
  import `~/components/Generic/inputs/DateTimeInput.vue` and bind `v-model` to an ISO date, or to `yyyy-MM-dd` for a
  calendar date. It wraps `<VueDatePicker>`, which the app and this system register globally. Bare it has no value,
  so this file gives it a cohort's start date, and keeps the person's pick until the dial sets another value.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import DateTimeInput from '~/components/Generic/inputs/DateTimeInput.vue';

const props = withDefaults(
  defineProps<{
    /** The date, bound with `v-model` in screens: an ISO date and time, or `yyyy-MM-dd` with `modelType`. */
    modelValue?: string;
    /** The label above the field. */
    title?: string;
    /** Shown while the field is empty. */
    placeholder?: string;
    /** Picks a day only, year first, and closes on the pick. */
    onlyDate?: boolean;
    /** The value's shape: `iso` for a date and time, `yyyy-MM-dd` for a calendar date such as a birthday. */
    modelType?: 'iso' | 'yyyy-MM-dd';
    /** A red message under the field, from the form's validation. */
    errorMessage?: string;
    /** Greys the field out so it can't change. */
    disabled?: boolean;
  }>(),
  {
    modelValue: '2027-03-02',
    title: 'Start date',
    placeholder: 'Start date',
    onlyDate: true,
    modelType: 'yyyy-MM-dd',
    errorMessage: '',
    disabled: false,
  },
);

// The person's pick, until the dial sets another value.
const picked = ref<{ from: string; value: string }>();
const value = computed(() => (picked.value?.from === props.modelValue ? picked.value.value : props.modelValue));
</script>

<template>
  <!-- The app's form gives it its column; `.input-section` fills any width, so this sets one, marked important. -->
  <DateTimeInput
    id="cohort-start-date"
    class="w-80!"
    :model-value="value"
    :title="title"
    :placeholder="placeholder"
    :only-date="onlyDate"
    :model-type="modelType"
    :error-message="errorMessage"
    :disabled="disabled"
    @update:model-value="picked = { from: modelValue, value: $event }"
  />
</template>
