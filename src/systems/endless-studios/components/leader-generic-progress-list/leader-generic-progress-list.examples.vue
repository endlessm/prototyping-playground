<!--
  The progress list's examples: a program's updates, a game's (no codes), loading, and no updates yet.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import LeaderGenericProgressList from './leader-generic-progress-list.vue';
</script>

<template>
  <Example name="Default">
    <LeaderGenericProgressList show-enrollment-code sortable />
  </Example>

  <Example name="Game">
    <LeaderGenericProgressList :show-enrollment-code="false" />
  </Example>

  <Example name="Loading">
    <LeaderGenericProgressList loading />
  </Example>

  <Example name="Empty">
    <LeaderGenericProgressList empty />
  </Example>
</template>
