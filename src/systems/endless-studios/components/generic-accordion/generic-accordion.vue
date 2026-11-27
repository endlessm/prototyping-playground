<!--
  The accordion: the app's own components/Generic/Accordion.vue, copied unchanged. Screens import
  `~/components/Generic/Accordion.vue` and give it one question and its answer as HTML. Bare it has neither, so this
  file gives it a question from a game's FAQ. It reads `open` and measures the answer only when it mounts, so a change
  to either mounts it again.
-->
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Accordion from '~/components/Generic/Accordion.vue';

// The preview mounts before its page is laid out, when the answer measures 0px high, so an open accordion would
// stay shut. Mounting it a frame later measures the real height.
const laidOut = ref(false);
onMounted(() => requestAnimationFrame(() => (laidOut.value = true)));

withDefaults(
  defineProps<{
    /** The question, in the header. */
    header?: string;
    /** The answer, as HTML. */
    content?: string;
    /** Whether it starts open. The FAQ tab opens the first question. */
    open?: boolean;
    /** Its place in the list, which names the answer's element. */
    index?: number;
  }>(),
  {
    header: 'Who can join Pixel Quest?',
    content:
      '<p>Any learner in <strong>Game Design Basics</strong> can join. Ask your mentor for the team code, then enter it on the game page. A team has up to six members.</p>',
    open: true,
    index: 0,
  },
);
</script>

<template>
  <Accordion v-if="laidOut" :key="`${open}-${content}`" :index="index" :header="header" :content="content" :open="open" />
</template>
