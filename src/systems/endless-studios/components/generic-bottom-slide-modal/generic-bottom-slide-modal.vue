<!--
  The bottom slide modal: the app's own components/Generic/BottomSlideModal.vue, copied unchanged. Screens import
  `~/components/Generic/BottomSlideModal.vue`, render it while it should show and put the content in its slot. Bare
  it is an empty sheet, so this file gives it a program topic's material. It closes itself before telling the screen,
  so the `open` dial shows it again by mounting it anew.
-->
<script setup lang="ts">
import { ref, watch } from 'vue';
import BottomSlideModal from '~/components/Generic/BottomSlideModal.vue';

const props = withDefaults(
  defineProps<{
    /** Whether it shows. Screens render it only while open; the close button and the backdrop close it. */
    open?: boolean;
    /** The topic's title, in the sheet. */
    title?: string;
    /** The topic's text, under the title. */
    description?: string;
  }>(),
  {
    open: true,
    title: 'Level design basics',
    description:
      'A good level teaches one idea at a time. Start with a safe space to try the new move, then add one danger, then combine it with something the player already knows. Sketch your level on paper before you build it.',
  },
);

const shown = ref(props.open);
const mounts = ref(0);
watch(
  () => props.open,
  (open) => {
    shown.value = open;
    mounts.value++;
  },
);
</script>

<template>
  <BottomSlideModal v-if="shown" id="topic-modal" :key="mounts" :open="shown" @close="shown = false">
    <div class="px-8 py-10">
      <h2 class="mb-4 text-2xl font-bold">{{ title }}</h2>
      <p class="text-base leading-7 text-gray-light">{{ description }}</p>
    </div>
  </BottomSlideModal>
</template>
