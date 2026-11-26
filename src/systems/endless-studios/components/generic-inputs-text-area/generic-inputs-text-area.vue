<!--
  The text area: the app's own components/Generic/inputs/TextArea.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/TextArea.vue` and bind `v-model`. Bare it shows an empty one-line box, so this file gives
  it a label and a learner's answer, and keeps the text as the person types.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import TextArea from '~/components/Generic/inputs/TextArea.vue';

const props = withDefaults(
  defineProps<{
    /** The text, bound with `v-model` in screens. */
    modelValue?: string;
    /** The label above the box. */
    title?: string;
    /** Shown while the box is empty. */
    placeholder?: string;
    /** The box's height in lines, as a string. */
    rows?: string;
    /** A red message under the box, from the form's validation. */
    errorMessage?: string;
  }>(),
  {
    modelValue:
      "I've built two platformers in Endstar and I love level design. I can help with puzzles and playtesting, and I'd like to learn how to write dialogue.",
    title: 'Why do you want to join?',
    placeholder: 'Explain why you want to join and what skills and experiences you have',
    rows: '5',
    errorMessage: '',
  },
);

// The person's text, until the dial sets another value.
const typed = ref<{ from: string; value: string }>();
const value = computed(() => (typed.value?.from === props.modelValue ? typed.value.value : props.modelValue));
</script>

<template>
  <TextArea
    id="apply-to-join-why-me"
    :model-value="value"
    :title="title"
    :placeholder="placeholder"
    :rows="rows"
    :error-message="errorMessage"
    @update:model-value="typed = { from: modelValue, value: $event }"
  />
</template>
