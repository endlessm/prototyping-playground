<!--
  The confirmation modal's examples: a destructive confirmation, and a neutral one without a body.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericUConfirmationModal from './generic-uconfirmation-modal.vue';
</script>

<template>
  <Example name="Default">
    <GenericUConfirmationModal
      open
      title="Delete this post?"
      description="Your post and its comments will be removed from the feed."
      body="You can't undo this. Comments from other people on this post are deleted too."
      confirm-text="Delete Post"
      cancel-text="Cancel"
      confirm-color="error"
    />
  </Example>

  <Example name="WithoutBody">
    <GenericUConfirmationModal
      title="Leave Game Making 101?"
      description="Your projects stay on your profile."
      body=""
      confirm-text="Leave Program"
      confirm-color="primary"
    />
  </Example>
</template>
