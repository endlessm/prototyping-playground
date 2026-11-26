<!--
  The default card: the app's own components/shared/DefaultCard.vue, copied unchanged.
  Screens don't use this file: they import `~/components/shared/DefaultCard.vue` and fill its `body` and `footer`
  slots. This file draws sample content in both and gives the card a sample image, so the stage shows a real card.
-->
<script setup lang="ts">
import DefaultCard from '~/components/shared/DefaultCard.vue';
import sampleImage from '~/assets/images/games/game-built.png';

withDefaults(
  defineProps<{
    /** The heading in the card's top bar. */
    title?: string;
    /** The sample body text. */
    text?: string;
    /** Shows the top bar with the title. */
    hasHeader?: boolean;
    /** Shows the image band at the top. */
    hasImage?: boolean;
    /** The image's address. Leave it empty to show the sample image. */
    imageUrl?: string;
    /** Shows the footer, with a sample button. */
    hasFooter?: boolean;
    /** Shows the ⋯ menu in the top bar, with Share and Report. */
    hasMultiButton?: boolean;
  }>(),
  {
    title: 'Starlight Drifters',
    text: 'A cosy space game about towing lost satellites home. Built by four learners in Game Making 101.',
    hasHeader: true,
    hasImage: true,
    imageUrl: '',
    hasFooter: true,
    hasMultiButton: true,
  },
);

const options = [
  { id: 'share', label: 'Share' },
  { id: 'report', label: 'Report' },
];
</script>

<template>
  <DefaultCard
    :title="title"
    :has-header="hasHeader"
    :has-image="hasImage"
    :image-url="imageUrl || sampleImage"
    :has-footer="hasFooter"
    :has-multi-button="hasMultiButton"
    :options="options"
  >
    <template #body>
      <p class="text-sm text-gray-light">{{ text }}</p>
    </template>
    <template #footer>
      <UButton size="sm" variant="ghost" color="neutral" leading-icon="mdi-message-outline" label="Open game" />
    </template>
  </DefaultCard>
</template>
