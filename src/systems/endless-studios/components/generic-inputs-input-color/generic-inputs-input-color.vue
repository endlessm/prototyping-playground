<!--
  The colour input: the app's own components/Generic/inputs/InputColor.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/InputColor.vue`, bind `v-model` and give it the colours to offer. Bare it has neither a
  colour nor a palette, so this file gives it the game form's tag colours. When `open` is on it opens the palette
  through the component once it mounts, since the Lab's Inspect catches clicks on the stage.
-->
<script setup lang="ts">
import { computed, ref, watchPostEffect } from 'vue';
import InputColor from '~/components/Generic/inputs/InputColor.vue';

const props = withDefaults(
  defineProps<{
    /** The chosen colour, bound with `v-model` in screens. */
    modelValue?: string;
    /** The label above the swatch. */
    title?: string;
    /** Whether the palette starts open. */
    open?: boolean;
  }>(),
  { modelValue: '#6C5DD3', title: 'Tag Color', open: true },
);

const colors = ['#F66E40', '#6C5DD3', '#2FB0F8', '#F3BA2A', '#D74FC9', '#E71D42', '#27CEA6', '#33A870', '#9DA541', '#29798B'];

// The person's pick, until the dial sets another colour.
const picked = ref<{ from: string; value: string }>();
const value = computed(() => (picked.value?.from === props.modelValue ? picked.value.value : props.modelValue));

const input = ref<{ showColors: boolean }>();
watchPostEffect(() => {
  if (input.value) input.value.showColors = props.open;
});
</script>

<template>
  <!-- The palette closes on a click in the game form, `#project-modal`, so the input itself carries that id here. -->
  <InputColor
    id="project-modal"
    ref="input"
   
    class="input w-64 pb-40"
    :model-value="value"
    :title="title"
    :colors="colors"
    @update:model-value="picked = { from: modelValue, value: $event }"
  />
</template>
