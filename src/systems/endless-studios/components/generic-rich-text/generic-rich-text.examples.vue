<!--
  Rich text's examples: a post with a link, a mention and a list, and plain text with a bare address that becomes a link.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericRichText from './generic-rich-text.vue';
</script>

<template>
  <Example name="Default">
    <GenericRichText
      html="<p>Finished the paper prototype for level 2! The rules are at <a href='https://pixel-quest.example.com/rules'>pixel-quest.example.com/rules</a>.</p><ul><li>Moved the stepping stones closer</li><li>Added a checkpoint before the boss</li><li>Playtesting on Friday</li></ul>"
    />
  </Example>

  <Example name="BareLink">
    <GenericRichText html="<p>Try my game at www.pixel-quest.example.com and tell me what you think.</p>" />
  </Example>
</template>
