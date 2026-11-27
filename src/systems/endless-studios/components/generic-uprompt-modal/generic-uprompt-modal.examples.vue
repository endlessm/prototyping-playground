<!--
  The prompt modal's examples: the Discord username prompt, and one with its own button texts.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericUpromptModal from './generic-uprompt-modal.vue';
</script>

<template>
  <Example name="Default">
    <GenericUpromptModal open title="Change your discord username" label="Your discord username" />
  </Example>

  <Example name="Own buttons">
    <GenericUpromptModal
      open
      title="Name your team"
      label="Team name"
      confirm-text="Save name"
      cancel-text="Not now"
    />
  </Example>
</template>
