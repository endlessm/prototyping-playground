<!--
  The drop-down menu's examples: open with a game's files, then closed.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericDropDownMenu from './generic-drop-down-menu.vue';
</script>

<template>
  <Example name="Default">
    <GenericDropDownMenu open label="Download Now" />
  </Example>

  <Example name="Closed">
    <GenericDropDownMenu :open="false" label="Download Now" />
  </Example>
</template>
