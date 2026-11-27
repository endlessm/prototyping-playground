<!--
  The linked account's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileUserAccountType from './profile-user-account-type.vue';
</script>

<template>
  <Example name="Default">
    <ProfileUserAccountType account-type="Discord" icon="i-lucide-message-circle" is-connected username="ana_makes_games" />
  </Example>

  <Example name="Not connected">
    <ProfileUserAccountType account-type="Discord" icon="i-lucide-message-circle" empty-text="No Discord account connected" :is-connected="false" />
  </Example>
</template>
