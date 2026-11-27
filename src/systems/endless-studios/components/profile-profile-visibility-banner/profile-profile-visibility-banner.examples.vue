<!--
  The profile visibility banner's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileProfileVisibilityBanner from './profile-profile-visibility-banner.vue';
</script>

<template>
  <Example name="Default">
    <ProfileProfileVisibilityBanner variant="adult_transition" />
  </Example>

  <Example name="Needs consent">
    <ProfileProfileVisibilityBanner variant="vpc" />
  </Example>
</template>
