<!--
  The leader list's examples: a program's tasks that a leader can edit and delete, and a read-only list with a menu.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import LeaderGenericList from './leader-generic-list.vue';
</script>

<template>
  <Example name="Default">
    <LeaderGenericList column-style-pattern="zebra" editable deletable :has-options="false" />
  </Example>

  <Example name="WithOptions">
    <LeaderGenericList column-style-pattern="emphasized-first" :editable="false" :deletable="false" has-options />
  </Example>
</template>
