<!--
  The notification tile's examples: unseen feedback on a task, an approved task, and a seen project update.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import NotificationTile from './notifications-notification-tile.vue';
</script>

<template>
  <Example name="Default">
    <NotificationTile
      title="New feedback on your task"
      message="Marco Lima left feedback on “Design your first level”. Take a look and keep going!"
      type="newfeedbacktotaskupdate"
      :minutes-ago="4"
    />
  </Example>

  <Example name="TaskApproved">
    <NotificationTile
      title="Task approved"
      message="Your task “Sketch the main character” was approved. You earned 50 XP."
      type="taskapproved"
      :minutes-ago="52"
    />
  </Example>

  <Example name="Seen">
    <NotificationTile
      title="Project news"
      message="Pixel Quest posted an update: the second world is ready to play."
      type="projectnews"
      :minutes-ago="4320"
      is-seen
    />
  </Example>
</template>
