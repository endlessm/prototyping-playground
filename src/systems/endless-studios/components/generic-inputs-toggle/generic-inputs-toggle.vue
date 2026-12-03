<!--
  The toggle: the app's own components/Generic/inputs/Toggle.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/Toggle.vue` and bind `v-model`. This file starts it on and keeps the person's switch
  until the dial sets another value.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import Toggle from '~/components/Generic/inputs/Toggle.vue';

const props = withDefaults(
  defineProps<{
    /** Whether it's on, bound with `v-model` in screens. */
    modelValue?: boolean;
    /** Greys it out so it can't change. */
    disabled?: boolean;
  }>(),
  { modelValue: true, disabled: false },
);

// The person's switch, until the dial sets another value.
const switched = ref<{ from: boolean; value: boolean }>();
const value = computed(() => (switched.value?.from === props.modelValue ? switched.value.value : props.modelValue));
</script>

<template>
  <Toggle
    id="toggle-feedback"
    :model-value="value"
    :disabled="disabled"
    @update:model-value="switched = { from: modelValue, value: $event }"
  />
</template>
