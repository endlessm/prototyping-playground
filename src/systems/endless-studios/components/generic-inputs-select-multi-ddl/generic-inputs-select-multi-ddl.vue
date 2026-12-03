<!--
  The multiple select: the app's own components/Generic/inputs/SelectMultiDDL.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/SelectMultiDDL.vue`, bind `v-model` to a list and give it the options. It wraps
  vue-multiselect. Bare it has neither, so this file gives it a game's tags, two of them chosen.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import SelectMultiDDL from '~/components/Generic/inputs/SelectMultiDDL.vue';

const props = withDefaults(
  defineProps<{
    /** The label above the field. */
    title?: string;
    /** Shown while nothing is chosen. */
    placeholder?: string;
    /** How many of the tags start chosen. */
    chosen?: number;
    /** A red message under the field, from the form's validation. */
    errorMessage?: string;
  }>(),
  { title: 'Tags', placeholder: 'Tags', chosen: 2, errorMessage: '' },
);

const tags = ['Platformer', 'Puzzle', 'Adventure', 'Racing', 'Story', 'Multiplayer'].map((name) => ({
  value: name.toLowerCase(),
  name,
}));

// The person's choice, until the dial sets another count.
const picked = ref<{ from: number; value: typeof tags }>();
const value = computed(() =>
  picked.value?.from === props.chosen ? picked.value.value : tags.slice(0, Math.max(0, props.chosen)),
);
</script>

<template>
  <SelectMultiDDL
    id="project-tags"
    class="input input__full w-96"
    :model-value="value"
    :title="title"
    :placeholder="placeholder"
    :options="tags"
    label="name"
    track-by="value"
    :error-message="errorMessage"
    @update:model-value="picked = { from: chosen, value: $event }"
  />
</template>
