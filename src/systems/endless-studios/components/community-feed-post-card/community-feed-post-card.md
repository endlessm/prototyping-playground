---
title: Feed post card
description: One post in a community feed — author, post type, time, text, image, tags, Like and Comment, and the first comment or the whole thread.
source: The app's own components/CommunityFeed/PostCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/CommunityFeed/PostCard.vue
---

## When to use

Use it for every post in a feed: the Main Feed on the home page, a program's or cohort's feed, a game's feed, and a single post's page. Each post is one card, stacked down the feed. To show a single comment, use the feed comment.

## In Vue screens

Import the copied file and pass it the post, the feed query's `ObjectFeed`:

```vue
<script setup lang="ts">
import PostCard from '~/components/CommunityFeed/PostCard.vue'

const post = {
  id: 9801,
  object_id: 4120,
  object_feed_type_id: 'question',
  created_at: '2026-11-18T17:20:00.000Z',
  is_pinned: false,
  description: '<p>How do you all keep your pixel art consistent?</p>',
  user: { id: 302, username: 'SunnyOtter512', metadata: { image_url: null } },
  related_object: { resource_name: 'page', id: 1, name: 'Main Feed' },
  comments: [],
  likes: [{ id: 9821, user_id: 307, like_type: 'THUMBS_UP' }],
  files: [],
  links: [],
  tags: null,
  flagged_by_user: null,
}
</script>

<template>
  <PostCard :id="`post-${post.id}`" :post="post" />
</template>
```

The signed-in viewer comes from the screen's `system.user`.
