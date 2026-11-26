<!--
  The game info card: the app's own components/Project/Cards/GameInfo.vue, copied unchanged. Rendered bare it is an
  empty card, so this file gives it a sample game from the Discover page: a cover, a tag in the game's colour, its
  complexity, engine, phase and team size.
-->
<script setup lang="ts">
import GameInfo from '~/components/Project/Cards/GameInfo.vue';
import sampleCover from '~/assets/images/games/endstar-default.jpg';

withDefaults(
  defineProps<{
    /** The heading in the card's top bar, such as "Game info". Leave it empty to show no top bar. */
    title?: string;
    /** Shows the sample cover image at the top. */
    hasImage?: boolean;
    /** The game's name. */
    name?: string;
    /** The game's short description. */
    description?: string;
    /** The tag above the name, such as Featured. */
    tagLabel?: string;
    /** The tag's colour as a hex code; its background is the same colour, faded. Leave it empty for orange. */
    tagColor?: string;
    /** How hard the game is to build. */
    complexityLabel?: string;
    /** The engine or tech it's made with. */
    techLabel?: string;
    /** The game's phase, with a green dot. */
    statusLabel?: string;
    /** How many people are on the team. Zero hides it. */
    membersCount?: number;
  }>(),
  {
    title: '',
    hasImage: true,
    name: 'Starlight Drifters',
    description: 'A cosy space game about towing lost satellites home before the solar storm hits.',
    tagLabel: 'Featured',
    tagColor: '#7C5CFF',
    complexityLabel: 'Beginner',
    techLabel: 'Endstar',
    statusLabel: 'Prototype',
    membersCount: 4,
  },
);
</script>

<template>
  <GameInfo
    :title="title"
    :image-url="hasImage ? sampleCover : ''"
    :name="name"
    :description="description"
    :tag-label="tagLabel"
    :tag-color="tagColor"
    :complexity-label="complexityLabel"
    :tech-label="techLabel"
    :status-label="statusLabel"
    :members-count="membersCount"
  />
</template>
