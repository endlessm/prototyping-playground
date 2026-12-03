<!--
  The portfolio card's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileUserPortfolioCard from './profile-user-portfolio-card.vue';
</script>

<template>
  <Example name="Default">
    <ProfileUserPortfolioCard title="Add a double jump" merged with-description recognised />
  </Example>

  <Example name="Open, not recognised">
    <ProfileUserPortfolioCard title="Fix the score counter" :merged="false" :with-description="false" :recognised="false" />
  </Example>
</template>
