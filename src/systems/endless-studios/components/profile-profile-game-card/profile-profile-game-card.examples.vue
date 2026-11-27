<!--
  The profile game card's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileProfileGameCard from './profile-profile-game-card.vue';
</script>

<template>
  <Example name="Default">
    <ProfileProfileGameCard name="Pixel Quest" tag="platformer" with-image />
  </Example>

  <Example name="No picture">
    <ProfileProfileGameCard name="Moon Maze" tag="puzzle" short-description="Find the way out before the oxygen runs out." :with-image="false" />
  </Example>
</template>
