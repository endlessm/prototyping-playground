---
title: Feed comment
description: One comment under a feed post — the person's picture and username, how long ago, and what they wrote.
source: The app's own components/CommunityFeed/Comment.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/CommunityFeed/Comment.vue
---

## When to use

Post card uses it for each comment in a post's thread, and for the first comment while the thread is closed. Use it on its own only when a screen shows comments apart from their post card. Admins see a delete button on hover; it emits `remove`.

## In Vue screens

Import the copied file and pass it the comment, as the feed query returns it:

```vue
<script setup lang="ts">
import Comment from '~/components/CommunityFeed/Comment.vue'

const comment = {
  id: 9811,
  description: '<p>Pick one palette of about 16 colors and treat it as a rule.</p>',
  created_at: '2026-11-18T18:02:00.000Z',
  user: { id: 202, username: 'priya', metadata: { image_url: null } },
}
</script>

<template>
  <Comment :comment="comment" @remove="askToRemove(comment)" />
</template>
```

The signed-in viewer comes from the screen's `system.user`.
