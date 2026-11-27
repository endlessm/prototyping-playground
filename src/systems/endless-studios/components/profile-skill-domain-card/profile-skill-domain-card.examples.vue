<!--
  The skill domain card's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileSkillDomainCard from './profile-skill-domain-card.vue';
</script>

<template>
  <Example name="Default">
    <ProfileSkillDomainCard domain="game_design" />
  </Example>

  <Example name="Art">
    <ProfileSkillDomainCard domain="art" />
  </Example>

  <Example name="Management">
    <ProfileSkillDomainCard domain="management_and_production" />
  </Example>
</template>
