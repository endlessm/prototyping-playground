---
title: Notification tile
description: One notification in the list, with its picture and type icon, title, time and text, and a dot while it's unseen.
source: The app's own components/Notifications/NotificationTile.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Notifications/NotificationTile.vue
---

## When to use

The notifications list draws one tile per notification. Use the list rather than the tile on a screen; reach for the tile alone only to show a single notification, such as in a preview.

## How it behaves

- The small icon on the avatar shows what happened: feedback, an approved task, a task due soon, a new member, project news.
- An unseen notification has a dot after its title. Moving the pointer off the tile emits `seen`, and the dot fades out.
- Task notifications open the task in a modal; the others go to their page.
- The time reads as "4 minutes ago", counted from `date`.

## In Vue screens

Import the copied file and pass it the notification, its date and whether it was seen:

```vue
<script setup lang="ts">
import NotificationTile from '~/components/Notifications/NotificationTile.vue'

const item = {
  seen: false,
  created_at: new Date(Date.now() - 4 * 60_000).toISOString(),
  notification: { id: 501, object_id: 3101, object_type_id: 'task', notification_type_id: 'newfeedbacktotaskupdate', title: 'New feedback on your task', message: 'Marco Lima left feedback on "Design your first level".', redirect_url: '/tasks/3101', image_url: null },
}
</script>

<template>
  <NotificationTile :notification="item.notification" :date="item.created_at" :is-seen="item.seen" @seen="item.seen = true" />
</template>
```
