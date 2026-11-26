<!--
  The text input: the app's own components/Generic/inputs/TextInput.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/TextInput.vue` and bind `v-model`. Bare it shows an empty field, so this file gives it a
  label and a game's name, and keeps the text as the person types.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import TextInput from '~/components/Generic/inputs/TextInput.vue';

const props = withDefaults(
  defineProps<{
    /** The text, bound with `v-model` in screens. */
    modelValue?: string;
    /** The label above the field. */
    title?: string;
    /** Shown while the field is empty. */
    placeholder?: string;
    /** A grey line under the field. */
    description?: string;
    /** A small hint under the field, above the description. */
    hint?: string;
    /** A red message under the field, from the form's validation. */
    errorMessage?: string;
    /** The native input type: `text`, `number`, `date`, `time`… */
    type?: 'text' | 'number' | 'email' | 'date' | 'time';
    /** Puts `https://` before the field and keeps it in the value, for web addresses. */
    url?: boolean;
    /** Greys the field out so it can't change. */
    disabled?: boolean;
    /** Shows a question mark after the label, with `questionMarkMessage` as its tooltip. */
    questionMark?: boolean;
    /** The question mark's tooltip. */
    questionMarkMessage?: string;
  }>(),
  {
    modelValue: 'Pixel Quest',
    title: 'Game name *',
    placeholder: 'Game name',
    description: 'Learners see this name on the game page and in the community feed.',
    hint: '',
    errorMessage: '',
    type: 'text',
    url: false,
    disabled: false,
    questionMark: false,
    questionMarkMessage: 'Keep it short: it shows on game cards too.',
  },
);

// The person's text, until the dial sets another value.
const typed = ref<{ from: string; value: string }>();
const value = computed(() => (typed.value?.from === props.modelValue ? typed.value.value : props.modelValue));
</script>

<template>
  <TextInput
    id="game-name-input"
    :model-value="value"
    :title="title"
    :placeholder="placeholder"
    :description="description"
    :hint="hint"
    :error-message="errorMessage"
    :type="type"
    :url="url"
    :disabled="disabled"
    :question-mark="questionMark"
    :question-mark-message="questionMarkMessage"
    @update:model-value="typed = { from: modelValue, value: $event }"
  />
</template>
