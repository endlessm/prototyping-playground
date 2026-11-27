<!--
  The prompt modal: the app's own components/Generic/UPromptModal.vue, copied unchanged. The app opens it from code
  with `useOverlay()` and awaits the text the person enters, so it starts closed when rendered bare. This file passes
  `open` through to the modal underneath and keeps room for it, so the component page and the Lab show it open.
-->
<script setup lang="ts">
import { ref, watch } from 'vue';
import UPromptModal from '~/components/Generic/UPromptModal.vue';

const props = withDefaults(
  defineProps<{
    /** Whether it shows. The app opens it with `useOverlay()`; Cancel and the confirm button close it. */
    open?: boolean;
    /** The question, centred at the top. */
    title?: string;
    /** The field's label. */
    label?: string;
    /** The confirm button's text. Empty shows "Confirm". */
    confirmText?: string;
    /** The cancel button's text. Empty shows "Cancel". */
    cancelText?: string;
  }>(),
  {
    open: true,
    title: 'Change your discord username',
    label: 'Your discord username',
    confirmText: '',
    cancelText: '',
  },
);

// Cancel and the confirm button close it on the stage too; the dial opens it again.
const isOpen = ref(props.open);
watch(
  () => props.open,
  (open) => (isOpen.value = open),
);
</script>

<template>
  <!-- The modal covers its frame, so this keeps room for it on the Lab's stage, as the Modal examples do. -->
  <div class="h-[26rem] w-full">
    <UPromptModal
      v-model:open="isOpen"
      :title="title"
      :label="label"
      :confirm-text="confirmText || undefined"
      :cancel-text="cancelText || undefined"
      @close="isOpen = false"
    />
  </div>
</template>
