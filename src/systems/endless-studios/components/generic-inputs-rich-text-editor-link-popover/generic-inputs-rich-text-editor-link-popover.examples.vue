<!--
  The link button's examples: the cursor on a link with the popover open, and the cursor in plain text.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import LinkPopover from './generic-inputs-rich-text-editor-link-popover.vue';
</script>

<template>
  <Example name="Default">
    <LinkPopover auto-open on-link href="https://pixel-quest.example.com" />
  </Example>

  <Example name="NoSelection">
    <LinkPopover :on-link="false" />
  </Example>
</template>
