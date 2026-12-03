<!--
  The media frame's examples: a game's screenshot, and its trailer.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericMediaFrame from './generic-media-frame.vue';
</script>

<template>
  <Example name="Default">
    <GenericMediaFrame height="320" />
  </Example>

  <Example name="Video">
    <GenericMediaFrame video="www.youtube.com/embed/dQw4w9WgXcQ" height="320" />
  </Example>
</template>
