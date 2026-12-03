<!--
  The restricted button as a post's Like and Comment actions: open, behind a restricted partner, and behind parental
  consent.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericRestrictedButton from './generic-restricted-button.vue';
</script>

<template>
  <Example name="Default">
    <GenericRestrictedButton label="Like" leading-icon="mdi-thumb-up-outline" variant="ghost" color="neutral" size="sm" />
  </Example>

  <Example name="RestrictedPartner">
    <GenericRestrictedButton label="Comment" leading-icon="mdi-message-outline" restricted-partner />
  </Example>

  <Example name="ParentalConsent">
    <GenericRestrictedButton label="Comment" leading-icon="mdi-message-outline" vpc vpc-action="comment" />
  </Example>
</template>
