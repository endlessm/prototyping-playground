<!--
  The contribution type badge's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileContributionTypeBadge from './profile-contribution-type-badge.vue';
</script>

<template>
  <Example name="Default">
    <ProfileContributionTypeBadge contribution-type="engineering" :count="2" size="sm" />
  </Example>

  <Example name="Once">
    <ProfileContributionTypeBadge contribution-type="art_and_sound" :count="1" size="sm" />
  </Example>

  <Example name="Large">
    <ProfileContributionTypeBadge contribution-type="game_design" :count="3" size="lg" />
  </Example>
</template>
