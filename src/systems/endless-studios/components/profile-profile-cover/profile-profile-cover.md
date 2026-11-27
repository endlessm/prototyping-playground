---
title: Profile cover
description: The wide picture at the top of a profile, with Edit Cover for its owner.
source: The app's own components/Profile/ProfileCover.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/ProfileCover.vue
---

## When to use

The profile header (`pages/profile/[username].vue`) shows it above the learner's name. Without a cover it shows the app's default. Its owner gets **Edit Cover**; for a learner who needs a parent's consent to change pictures, the button asks for it first.

## In Vue screens

```vue
<script setup lang="ts">
import ProfileCover from '~/components/Profile/ProfileCover.vue'
</script>

<template>
  <ProfileCover
    :cover-image="user.metadata.cover_image_url"
    :can-edit="isOwnProfile"
    :cover-permission="user.permissions.profile_images"
    @edit-cover="openCoverModal"
  />
</template>
```
