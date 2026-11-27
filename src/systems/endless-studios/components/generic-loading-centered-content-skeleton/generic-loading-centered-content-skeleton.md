---
title: Centered content skeleton
description: A grey title and one tall block in the middle eight of twelve columns, standing in for a reading page while it loads.
source: The app's own components/Generic/Loading/CenteredContentSkeleton.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Loading/CenteredContentSkeleton.vue
---

## When to use

The game and program pages (`pages/games/[gameId]/index.vue`, `pages/programs/[programId]/index.vue`) show it while a single-column tab, such as the overview, loads. On a phone it takes the full width. New screens use Nuxt UI's `USkeleton`.

## In Vue screens

```vue
<script setup lang="ts">
import CenteredContentSkeleton from '~/components/Generic/Loading/CenteredContentSkeleton.vue'
</script>

<template>
  <CenteredContentSkeleton v-if="pending" />
</template>
```
