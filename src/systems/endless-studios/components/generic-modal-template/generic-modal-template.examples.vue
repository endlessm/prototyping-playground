<!--
  The modal template, open with sample content: a question, a line of text and two buttons.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericModalTemplate from './generic-modal-template.vue';
</script>

<template>
  <Example name="Default">
    <GenericModalTemplate
      id="sample-modal"
      title="Leave this game?"
      text="Your progress is saved. You can come back to Starlight Drifters any time from your profile."
      modal-classes="rounded-2xl"
    />
  </Example>

  <Example name="SquareCorners">
    <GenericModalTemplate id="sample-modal" title="Delete this post?" text="This cannot be undone." modal-classes="" />
  </Example>
</template>
