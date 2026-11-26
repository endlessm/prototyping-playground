<!--
  The detail page layout's examples: the profile page, with the visibility banner, and content alone.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import AppAppDetailPage from './app-app-detail-page.vue';
</script>

<template>
  <Example name="Default">
    <AppAppDetailPage :banner="false" cover sidebar navigation />
  </Example>

  <Example name="WithBanner">
    <AppAppDetailPage banner :navigation="false" />
  </Example>

  <Example name="ContentOnly">
    <AppAppDetailPage :cover="false" :sidebar="false" />
  </Example>
</template>
