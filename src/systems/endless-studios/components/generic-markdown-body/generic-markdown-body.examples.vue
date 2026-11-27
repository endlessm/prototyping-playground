<!--
  The Markdown body's examples: a pull request's description, and a short one with code.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericMarkdownBody from './generic-markdown-body.vue';
</script>

<template>
  <Example name="Default">
    <GenericMarkdownBody />
  </Example>

  <Example name="Code">
    <GenericMarkdownBody content="Fix the score counter: it now adds `10` per coin instead of `1`." />
  </Example>
</template>
