<!--
  The post image modal: the app's own components/CommunityFeed/PostImageModal.vue, copied unchanged.
  Screens don't use this file: they import `~/components/CommunityFeed/PostImageModal.vue` and show it with `v-if` when
  someone opens an attached image. This file gives it a sample image and holds the open modal in a box of its own.
-->
<script setup lang="ts">
import { getCurrentInstance, ref } from 'vue';
import PostImageModal from '~/components/CommunityFeed/PostImageModal.vue';
import sampleImage from '~/assets/images/launcher-more-info-image.png';

withDefaults(
  defineProps<{
    /** The modal's element id. Give each modal on a screen its own. */
    id?: string;
    /** The image's address. Leave it empty to show the sample image. */
    imageUrl?: string;
    /** Shows the modal. Closing it here opens it again, so the stage never stays empty. */
    open?: boolean;
  }>(),
  { id: 'post-image', imageUrl: '', open: true },
);

const mountKey = ref(0);

// The copied modal closes through `closeModals`, a helper the app's global mixin gives every component. Each example is
// a document of its own, so answering it here reopens only this example's modal.
getCurrentInstance()!.appContext.config.globalProperties.closeModals = () => mountKey.value++;
</script>

<template>
  <!-- The modal is fixed to the window; the transform makes this box its window, so the stage shows it in place. -->
  <div class="post-image-modal-stage">
    <PostImageModal v-if="open" :id="id" :key="mountKey" :image-url="imageUrl || sampleImage" />
  </div>
</template>

<!-- A style block, since the system's Tailwind scans the copied app, not this folder. -->
<style scoped>
.post-image-modal-stage {
  position: relative;
  width: 100%;
  height: 34rem;
  transform: translateZ(0);
  overflow: hidden;
}
</style>
