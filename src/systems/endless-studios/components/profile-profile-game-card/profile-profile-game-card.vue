<!--
  The profile game card: the app's own components/Profile/ProfileGameCard.vue, copied unchanged. Screens import
  `~/components/Profile/ProfileGameCard.vue` and give it a game's fields. Bare it has none, so this file gives it a
  learner's platformer.
-->
<script setup lang="ts">
import ProfileGameCard from '~/components/Profile/ProfileGameCard.vue';
import gameBuilt from '~/assets/images/games/game-built.png';

const props = withDefaults(
  defineProps<{
    /** The game's name. */
    name?: string;
    /** The game's genre, as a locale key: `platformer`, `puzzle`, `adventure`. */
    tag?: 'platformer' | 'puzzle' | 'adventure';
    /** The description; past three lines it ends in an ellipsis. */
    shortDescription?: string;
    /** Shows the game's picture; off shows the default background. */
    withImage?: boolean;
  }>(),
  {
    name: 'Pixel Quest',
    tag: 'platformer',
    shortDescription:
      'Jump across floating islands to rescue the lost robots. Each level adds a new move, from double jumps to wall slides.',
    withImage: true,
  },
);
</script>

<template>
  <!-- The profile lays the cards out in a grid of this width. -->
  <ProfileGameCard
    class="w-80"
    :name="name"
    :image-url="props.withImage ? gameBuilt : null"
    :thumbnail-image-url="null"
    :tag="tag"
    :short-description="shortDescription"
    slug="pixel-quest"
  />
</template>
