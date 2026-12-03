<!--
  The profile section's examples: a learner's latest games, and the empty card when there are none.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileProfileSection from './profile-profile-section.vue';
</script>

<template>
  <Example name="Default">
    <ProfileProfileSection title="Latest Games" empty-text="This user hasn't created any games yet." />
  </Example>

  <Example name="Empty">
    <ProfileProfileSection title="Latest Games" is-empty empty-text="You haven't created any games yet." />
  </Example>
</template>
