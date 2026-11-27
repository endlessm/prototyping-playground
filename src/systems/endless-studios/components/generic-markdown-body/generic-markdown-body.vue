<!--
  The Markdown body: the app's own components/Generic/MarkdownBody.vue, copied unchanged. Screens import
  `~/components/Generic/MarkdownBody.vue` and give it Markdown text, such as a pull request's description. Bare it has
  none, so this file gives it the description of a pull request on a learner's game.
-->
<script setup lang="ts">
import MarkdownBody from '~/components/Generic/MarkdownBody.vue';

withDefaults(
  defineProps<{
    /** The Markdown text. GitHub's flavour: lists, tables, task lists and code. */
    content?: string;
  }>(),
  {
    content: `## Add a double jump

The player can now jump a second time in the air, once per jump.

- Press **Space** again while falling
- The second jump is a little lower than the first
- Landing resets it

Closes #12. Tested on level 1 and level 2.`,
  },
);
</script>

<template>
  <!-- Its prose takes the card's width in the portfolio; this gives it that width. -->
  <MarkdownBody class="max-w-xl" :content="content" />
</template>
