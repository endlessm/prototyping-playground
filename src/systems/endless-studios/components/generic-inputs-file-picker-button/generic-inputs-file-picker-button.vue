<!--
  The file picker button: the app's own components/Generic/inputs/FilePickerButton.vue, copied unchanged. Screens
  import `~/components/Generic/inputs/FilePickerButton.vue` and listen for the chosen file. Bare it has no label, so
  this file gives it the material form's label, and can show a file already chosen. It reads that file only when it
  mounts, so a change to it mounts it again.
-->
<script setup lang="ts">
import { computed } from 'vue';
import FilePickerButton from '~/components/Generic/inputs/FilePickerButton.vue';

const props = withDefaults(
  defineProps<{
    /** The button's text. */
    title?: string;
    /** The name of a file already chosen, shown beside the button. Leave it empty for none. */
    fileName?: string;
    /** The file types it accepts, as the `accept` attribute: `.pdf`, `.zip`. */
    acceptedFormate?: string;
    /** Accepts only images when `acceptedFormate` is empty. */
    isOnlyImages?: boolean;
  }>(),
  { title: 'Resource File', fileName: '', acceptedFormate: '', isOnlyImages: false },
);

const file = computed(() => (props.fileName ? { name: props.fileName } : undefined));
</script>

<template>
  <FilePickerButton
    id="file"
    :key="fileName"
    :title="title"
    :file="file"
    :accepted-formate="acceptedFormate"
    :is-only-images="isOnlyImages"
  />
</template>
