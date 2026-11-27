<!--
  The certificate card's examples.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProfileCertificateCard from './profile-certificate-card.vue';
</script>

<template>
  <Example name="Default">
    <ProfileCertificateCard program-name="Game Design Basics" with-image :days-ago="12" />
  </Example>

  <Example name="No picture">
    <ProfileCertificateCard program-name="Intro to Level Design" :with-image="false" :days-ago="90" />
  </Example>
</template>
