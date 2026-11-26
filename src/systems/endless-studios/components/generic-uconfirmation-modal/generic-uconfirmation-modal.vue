<!--
  The confirmation modal: the app's own components/Generic/UConfirmationModal.vue, copied unchanged. The app opens it
  from code with `useOverlay()`, so it starts closed when rendered bare. This file passes `open` through to the
  modal underneath and keeps room for it, so the component page and the Lab show it open with sample text.
-->
<script setup lang="ts">
import { ref, watch } from 'vue';
import UConfirmationModal from '~/components/Generic/UConfirmationModal.vue';

const props = withDefaults(
  defineProps<{
    /** Whether it shows. The app opens it with `useOverlay()`; Cancel closes it. */
    open?: boolean;
    /** The question in the header. */
    title?: string;
    /** A line under the title. */
    description?: string;
    /** A paragraph in the body, for the consequences. Leave it empty to show no body. */
    body?: string;
    /** The confirm button's text. */
    confirmText?: string;
    /** The cancel button's text. Cancel has focus, so Enter never confirms by accident. */
    cancelText?: string;
    /** The confirm button's colour: `error` for something destructive. */
    confirmColor?: 'primary' | 'secondary' | 'kids' | 'info' | 'success' | 'warning' | 'error' | 'neutral';
  }>(),
  {
    open: true,
    title: 'Delete this post?',
    description: 'Your post and its comments will be removed from the feed.',
    body: "You can't undo this. Comments from other people on this post are deleted too.",
    confirmText: 'Delete Post',
    cancelText: 'Cancel',
    confirmColor: 'error',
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
    <UConfirmationModal
      v-model:open="isOpen"
      :title="title"
      :description="description || undefined"
      :body="body || undefined"
      :confirm-text="confirmText"
      :cancel-text="cancelText"
      :confirm-color="confirmColor"
      @close="isOpen = false"
    />
  </div>
</template>
