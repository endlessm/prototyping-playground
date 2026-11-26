<!--
  Rich text: the app's own components/Generic/RichText.vue, copied unchanged. Screens import
  `~/components/Generic/RichText.vue` and pass it the HTML a rich text field saved. Its `html` starts empty, so this
  file gives it a sample post, with a link, a mention and a list, for the component page and the Lab.
-->
<script setup lang="ts">
import RichText from '~/components/Generic/RichText.vue';

withDefaults(
  defineProps<{
    /** The HTML to show, as a rich text field saves it. It's sanitized, and bare web addresses become links. */
    html?: string;
  }>(),
  {
    html: '<p>Finished the paper prototype for level 2! Thanks <span class="mention">@marco.mentor</span> for the tip about the river jump. The rules are at <a href="https://pixel-quest.example.com/rules">pixel-quest.example.com/rules</a>.</p><ul><li>Moved the stepping stones closer</li><li>Added a checkpoint before the boss</li><li>Playtesting on Friday</li></ul>',
  },
);
</script>

<template>
  <RichText :html="html" />
</template>
