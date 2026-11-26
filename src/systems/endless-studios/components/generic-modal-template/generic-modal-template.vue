<!--
  The modal template: the app's own components/Generic/ModalTemplate.vue, copied unchanged.
  Screens don't use this file: they import `~/components/Generic/ModalTemplate.vue`, show it with `v-if` and put the
  modal's content in its default slot. This file draws sample content there (a title, a line of text and two buttons)
  and holds the open modal in a box of its own.
-->
<script setup lang="ts">
import { ref } from 'vue';
import ModalTemplate from '~/components/Generic/ModalTemplate.vue';

withDefaults(
  defineProps<{
    /** The modal's element id. Give each modal on a screen its own. */
    id?: string;
    /** The sample content's heading. */
    title?: string;
    /** The sample content's text. */
    text?: string;
    /** Shows the close X in the modal's top bar on phones. */
    showMobileCloseBtn?: boolean;
    /** Extra classes on the white modal, such as `rounded-2xl`. */
    modalClasses?: string;
    /** Shows the modal. Closing it here opens it again, so the stage never stays empty. */
    open?: boolean;
  }>(),
  {
    id: 'sample-modal',
    title: 'Leave this game?',
    text: 'Your progress is saved. You can come back to Starlight Drifters any time from your profile.',
    showMobileCloseBtn: true,
    modalClasses: 'rounded-2xl',
    open: true,
  },
);

const mountKey = ref(0);
</script>

<template>
  <!-- The modal is fixed to the window; the transform makes this box its window, so the stage shows it in place. -->
  <div class="modal-template-stage">
    <ModalTemplate
      v-if="open"
      :id="id"
      :key="mountKey"
      :show-mobile-close-btn="showMobileCloseBtn"
      :modal-classes="modalClasses"
      @close="mountKey++"
    >
      <div class="modal-template-body flex flex-col gap-3">
        <p class="text-lg font-semibold">{{ title }}</p>
        <p class="text-sm text-gray-light">{{ text }}</p>
        <div class="flex justify-end gap-2">
          <UButton color="neutral" variant="outline" label="Stay" @click="mountKey++" />
          <UButton label="Leave game" @click="mountKey++" />
        </div>
      </div>
    </ModalTemplate>
  </div>
</template>

<!-- A style block, since the system's Tailwind scans the copied app, not this folder. -->
<style scoped>
.modal-template-stage {
  position: relative;
  width: 100%;
  height: 26rem;
  transform: translateZ(0);
  overflow: hidden;
}
.modal-template-body {
  width: min(28rem, calc(100vw - 6rem));
  padding: 1.5rem;
}
</style>
