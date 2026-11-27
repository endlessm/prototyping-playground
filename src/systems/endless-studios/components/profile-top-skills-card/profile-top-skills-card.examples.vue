<!--
  The top skills card's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileTopSkillsCard from './profile-top-skills-card.vue';
</script>

<template>
  <Example name="Default">
    <ProfileTopSkillsCard :count="3" />
  </Example>

  <Example name="One skill">
    <ProfileTopSkillsCard :count="1" />
  </Example>
</template>
