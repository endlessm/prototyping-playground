<!--
  The progress lollipop's examples: partway to the next level, just started, and full.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericProgressLollipop from './generic-progress-lollipop.vue';
</script>

<template>
  <Example name="Default">
    <GenericProgressLollipop :model-value="60" :max="100" lollipop-title="40 XP until level 3" />
  </Example>

  <Example name="Just started">
    <GenericProgressLollipop :model-value="5" :max="100" lollipop-title="95 XP until level 2" />
  </Example>

  <Example name="Full">
    <GenericProgressLollipop :model-value="100" :max="100" lollipop-title="Level up!" />
  </Example>
</template>
