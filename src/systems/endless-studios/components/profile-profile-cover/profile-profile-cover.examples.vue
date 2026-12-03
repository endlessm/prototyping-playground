<!--
  The profile cover's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileProfileCover from './profile-profile-cover.vue';
</script>

<template>
  <Example name="Default">
    <ProfileProfileCover :with-image="false" can-edit cover-permission="allowed" />
  </Example>

  <Example name="Picture">
    <ProfileProfileCover with-image :can-edit="false" cover-permission="allowed" />
  </Example>

  <Example name="Needs consent">
    <ProfileProfileCover :with-image="false" can-edit cover-permission="parental_consent_required" />
  </Example>
</template>
