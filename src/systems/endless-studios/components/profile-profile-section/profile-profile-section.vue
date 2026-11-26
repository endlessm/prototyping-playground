<!--
  The profile section: the app's own components/Profile/ProfileSection.vue, copied unchanged. Screens import
  `~/components/Profile/ProfileSection.vue`, pass a title and put the section's cards in its default slot. Bare it shows
  only the title, so this file draws a learner's latest games in the slot, as the profile's Games tab does.
-->
<script setup lang="ts">
import ProfileSection from '~/components/Profile/ProfileSection.vue';
import gameShot from '~/assets/images/games/game-built.png';
import endstarDefault from '~/assets/images/games/endstar-default.jpg';

withDefaults(
  defineProps<{
    /** The section's heading. */
    title?: string;
    /** Shows the empty card instead of the section's content. */
    isEmpty?: boolean;
    /** The empty card's text. Without it the card says "Nothing to see here yet...". */
    emptyText?: string;
  }>(),
  {
    title: 'Latest Games',
    isEmpty: false,
    emptyText: "This user hasn't created any games yet.",
  },
);

const games = [
  { id: 1, name: 'Pixel Quest', tag: 'Platformer', image: gameShot, description: 'Jump across the river before the bridge falls.' },
  { id: 2, name: 'Moonlight Maze', tag: 'Puzzle', image: endstarDefault, description: 'Find the way out by the light of the stars.' },
];
</script>

<template>
  <ProfileSection :title="title" :is-empty="isEmpty" :empty-text="emptyText">
    <section class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <UCard v-for="game in games" :key="game.id" :ui="{ body: 'p-0 sm:p-0' }">
        <img :src="game.image" :alt="game.name" class="aspect-video w-full object-cover" />
        <div class="flex flex-col gap-1 p-4">
          <UBadge :label="game.tag" variant="soft" class="self-start" />
          <p class="font-bold">{{ game.name }}</p>
          <p class="text-sm text-muted">{{ game.description }}</p>
        </div>
      </UCard>
    </section>
  </ProfileSection>
</template>
