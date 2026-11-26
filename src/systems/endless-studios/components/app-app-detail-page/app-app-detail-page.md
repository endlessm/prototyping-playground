---
title: Detail page layout
description: The layout of a page about one thing, such as a person's profile, with a cover, a sidebar that overlaps it, tabs and content, inside the app's page frame.
source: The app's own components/App/AppDetailPage.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452. Built on App/AppPage.vue and Nuxt UI's UContainer and USeparator.
app: components/App/AppDetailPage.vue
---

## When to use

Use it for a page that drills into one item and leads with a picture or summary: the profile page is the app's example. Every slot (`header`, `banner`, `cover`, `sidebar`, `navigation` and the content) is optional, and only the filled ones take space. For a page that lists things or holds one form, use App simple page.

## In Vue screens

Import the copied file and fill its slots:

```vue
<script setup lang="ts">
import AppDetailPage from '~/components/App/AppDetailPage.vue'
import UserProfileCard from '~/components/Profile/UserProfileCard.vue'
</script>

<template>
  <AppDetailPage>
    <template #cover>
      <img :src="cover" alt="" class="w-full h-52 object-cover rounded-3xl" />
    </template>
    <template #sidebar>
      <UserProfileCard :user="user" :can-edit="false" />
    </template>
    <template #navigation>
      <UNavigationMenu color="neutral" variant="pill" :items="tabs" />
    </template>
    <ProfileOverview :user="user" />
  </AppDetailPage>
</template>
```

This page's switches only choose which sample slots the frame fills; screens never pass them.
