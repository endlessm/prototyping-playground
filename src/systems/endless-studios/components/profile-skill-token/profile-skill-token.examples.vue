<!--
  The skill token's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileSkillToken from './profile-skill-token.vue';
</script>

<template>
  <Example name="Default">
    <ProfileSkillToken subdomain="core_gameplay_and_mechanics" :level-number="2" size="lg" />
  </Example>

  <Example name="No level">
    <ProfileSkillToken subdomain="music_and_sound" :level-number="-1" size="lg" />
  </Example>

  <Example name="Three levels">
    <ProfileSkillToken subdomain="marketing" :level-number="5" size="xl" />
  </Example>

  <Example name="Small">
    <ProfileSkillToken subdomain="animation_and_effects" :level-number="1" size="sm" />
  </Example>
</template>
