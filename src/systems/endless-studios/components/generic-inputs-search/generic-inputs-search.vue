<!--
  The search input: the app's own components/Generic/inputs/Search.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/Search.vue` and bind `v-model`. This file keeps what the person types until the dial
  sets another value.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import SearchInput from '~/components/Generic/inputs/Search.vue';

const props = withDefaults(
  defineProps<{
    /** The search text, bound with `v-model` in screens. Empty shows "Search...". */
    modelValue?: string;
  }>(),
  { modelValue: '' },
);

// The person's text, until the dial sets another value.
const typed = ref<{ from: string; value: string }>();
const value = computed(() => (typed.value?.from === props.modelValue ? typed.value.value : props.modelValue));
</script>

<template>
  <SearchInput :model-value="value" @update:model-value="typed = { from: modelValue, value: $event ?? '' }" />
</template>
