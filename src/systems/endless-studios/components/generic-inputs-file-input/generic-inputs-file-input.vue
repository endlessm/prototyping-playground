<!--
  The file input: the app's own components/Generic/inputs/FileInput.vue, copied unchanged. Screens import
  `~/components/Generic/inputs/FileInput.vue`, size it with a class and bind the chosen file. Bare it has no label and
  no height, so this file gives it the CSV upload's label and size, and can show a file already chosen.
-->
<script setup lang="ts">
import { computed } from 'vue';
import FileInput from '~/components/Generic/inputs/FileInput.vue';

const props = withDefaults(
  defineProps<{
    /** The text in the box before a file is chosen. */
    title?: string;
    /** The name of a file already chosen, shown in place of the title. Leave it empty for none. */
    fileName?: string;
    /** The file types it accepts, as the `accept` attribute: `.csv`, `.pdf`. */
    acceptedFormate?: string;
    /** Accepts only PNG and JPEG images when `acceptedFormate` is empty. */
    isOnlyImages?: boolean;
  }>(),
  { title: 'CSV file', fileName: '', acceptedFormate: '.csv', isOnlyImages: false },
);

const file = computed(() => (props.fileName ? new File([''], props.fileName) : undefined));
</script>

<template>
  <FileInput
    id="file-input"
    class="h-40 w-full"
    :title="title"
    :model-value="file"
    :accepted-formate="acceptedFormate"
    :is-only-images="isOnlyImages"
  />
</template>
