<!--
  The confirmation modal: the app's own components/Generic/ConfirmationModal.vue, copied unchanged. Screens show it
  with `v-if` while its id is the open modal and close it through the store, so rendered bare it has no text and its
  default texts fail (they call `this.$t` outside a component). This file passes every text and holds the open modal
  in a box of its own.
-->
<script setup lang="ts">
import { getCurrentInstance, ref } from 'vue';
import ConfirmationModal from '~/components/Generic/ConfirmationModal.vue';

withDefaults(
  defineProps<{
    /** The modal's element id; its buttons' ids start with it. */
    id?: string;
    /** The question in the middle. */
    body?: string;
    /** The orange confirm button's text. */
    confirmationBtnText?: string;
    /** The cancel button's text. Leave it empty to show only the confirm button. */
    cancelationBtnText?: string;
    /** Shows the modal. Closing it here opens it again, so the stage never stays empty. */
    open?: boolean;
  }>(),
  {
    id: 'delete-post',
    body: 'Are you sure you want to delete this post?',
    confirmationBtnText: 'Yes',
    cancelationBtnText: 'Cancel',
    open: true,
  },
);

const mountKey = ref(0);

// Both buttons call `closeModals`, a helper the app's global mixin gives every component. Each example is a document
// of its own, so answering it here reopens only this example's modal.
getCurrentInstance()!.appContext.config.globalProperties.closeModals = () => mountKey.value++;
</script>

<template>
  <!-- The modal is fixed to the window; the transform makes this box its window, so the stage shows it in place. -->
  <div class="confirmation-modal-stage">
    <ConfirmationModal
      v-if="open"
      :id="id"
      :key="mountKey"
      :body="body"
      :confirmation-btn-text="confirmationBtnText"
      :cancelation-btn-text="cancelationBtnText"
    />
  </div>
</template>

<!-- A style block, since the system's Tailwind scans the copied app, not this folder. -->
<style scoped>
.confirmation-modal-stage {
  position: relative;
  width: 100%;
  height: 26rem;
  transform: translateZ(0);
  overflow: hidden;
}
</style>
