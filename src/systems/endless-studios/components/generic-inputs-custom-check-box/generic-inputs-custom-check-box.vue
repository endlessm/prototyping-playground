<!--
  The checkbox: the app's own components/Generic/inputs/CustomCheckBox.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/CustomCheckBox.vue`, bind `v-model` and write the setting's text beside it themselves.
  This file draws that text, as the notification settings do, and keeps the box's state as the person clicks it.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import CustomCheckBox from '~/components/Generic/inputs/CustomCheckBox.vue';

const props = withDefaults(
  defineProps<{
    /** Checked or not, bound with `v-model` in screens. */
    modelValue?: boolean;
    /** The setting's text, which screens write beside the box. */
    label?: string;
    /** Greys the box out so it can't change. */
    disabled?: boolean;
    /** Fills the checked box with Endless orange instead of purple (`additional-class="orange-background"`). */
    orange?: boolean;
  }>(),
  {
    modelValue: true,
    label: 'Email me when someone comments on my game',
    disabled: false,
    orange: false,
  },
);

// The person's click, until the dial sets another value.
const clicked = ref<{ from: boolean; value: boolean }>();
const checked = computed(() => (clicked.value?.from === props.modelValue ? clicked.value.value : props.modelValue));
</script>

<template>
  <label for="email-comments" class="flex items-center text-sm">
    <CustomCheckBox
      id="email-comments"
      :model-value="checked"
      :disabled="disabled"
      :additional-class="orange ? 'orange-background' : ''"
      @update:model-value="clicked = { from: modelValue, value: $event }"
    />
    {{ label }}
  </label>
</template>
