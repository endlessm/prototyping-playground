<!--
  The skill subdomain item's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileSkillSubdomainItem from './profile-skill-subdomain-item.vue';
</script>

<template>
  <Example name="Default">
    <ProfileSkillSubdomainItem subdomain="core_gameplay_and_mechanics" :xp="2400" domain="game_design" />
  </Example>

  <Example name="New">
    <ProfileSkillSubdomainItem subdomain="music_and_sound" :xp="150" domain="art" />
  </Example>

  <Example name="High level">
    <ProfileSkillSubdomainItem subdomain="marketing" :xp="5820" domain="go_to_market" />
  </Example>
</template>
