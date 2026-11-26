---
title: User badge
description: A small blue tag after a person's name that says they're a mentor, leader or facilitator.
source: The app's own components/Generic/UserBadge.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/UserBadge.vue
---

## When to use

Posts and comments in a feed show it after the author's name, so learners can tell who guides the group. Use it beside a name wherever that role matters. It names only Mentor, Leader and Facilitator; learners get no badge.

## Where the role comes from

Pass `user-id` and it looks the person up in the `roleSets` the page provides (`mentorIds` and `leaderIds`, sets of user ids), as the feed does. Pass `badge` when the screen already knows the role, such as a facilitator, which only the caller can read. With neither, or a learner, it renders nothing.

## In Vue screens

Import the copied file and provide the page's roles, or pass the badge:

```vue
<script setup lang="ts">
import UserBadge from '~/components/Generic/UserBadge.vue'

provide('roleSets', { mentorIds: new Set([102]), leaderIds: new Set([210]) })
</script>

<template>
  <UserBadge :user-id="post.user.id" />
  <UserBadge badge="facilitator" />
</template>
```
