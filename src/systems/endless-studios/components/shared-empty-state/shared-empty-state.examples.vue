<!--
  The empty state's examples: an empty feed that invites a first post, and an empty task list without a button.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import SharedEmptyState from './shared-empty-state.vue';
</script>

<template>
  <Example name="Default">
    <SharedEmptyState
      title="Be the first one to post"
      subtitle1="Share a build, a question or a win with Game Making 101."
      subtitle2=""
      has-button
      button-text="New post"
    />
  </Example>

  <Example name="NoButton">
    <SharedEmptyState
      title="No Tasks Available"
      subtitle1="You can add Tasks if you want"
      subtitle2="Tasks you add show here for every learner in the program."
      :has-button="false"
      button-text=""
    />
  </Example>
</template>
