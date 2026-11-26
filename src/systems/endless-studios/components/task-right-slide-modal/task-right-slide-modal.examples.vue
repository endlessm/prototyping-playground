<!--
  The right slide modal's examples: creating a cohort, and the app's full 860px width.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import TaskRightSlideModal from './task-right-slide-modal.vue';
</script>

<template>
  <Example name="Default">
    <TaskRightSlideModal
      id="create-cohort"
      open
      width="560px"
      title="Create Cohort"
      cohort-name="Game Making 101 – Spring Cohort"
    />
  </Example>

  <Example name="FullWidth">
    <TaskRightSlideModal
      id="edit-cohort"
      width="860px"
      title="Edit Cohort"
      cohort-name="Intro to Unity – Fall Cohort"
    />
  </Example>
</template>
