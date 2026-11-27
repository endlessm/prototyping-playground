<!--
  The skill subdomain card's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileSkillSubdomainCard from './profile-skill-subdomain-card.vue';
</script>

<template>
  <Example name="Default">
    <ProfileSkillSubdomainCard domain="game_design" subdomain="core_gameplay_and_mechanics" :xp="2400" variant="flat" size="xl" layout="col" />
  </Example>

  <Example name="Row">
    <ProfileSkillSubdomainCard domain="art" subdomain="aesthetics_and_visual_design" :xp="1300" variant="outline" size="md" layout="row" />
  </Example>

  <Example name="Engineering">
    <ProfileSkillSubdomainCard domain="engineering" subdomain="gameplay_and_systems_programming" :xp="3100" />
  </Example>
</template>
