<!--
  The confirmation modal's examples: deleting a post with Cancel beside Yes, and a notice with only one button.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericConfirmationModal from './generic-confirmation-modal.vue';
</script>

<template>
  <Example name="Default">
    <GenericConfirmationModal
      id="delete-post"
      body="Are you sure you want to delete this post?"
      confirmation-btn-text="Yes"
      cancelation-btn-text="Cancel"
      open
    />
  </Example>

  <Example name="ConfirmOnly">
    <GenericConfirmationModal
      id="code-copied"
      body="The enrollment code for Game Making 101 – Spring Cohort is saved."
      confirmation-btn-text="Got it"
      cancelation-btn-text=""
    />
  </Example>
</template>
