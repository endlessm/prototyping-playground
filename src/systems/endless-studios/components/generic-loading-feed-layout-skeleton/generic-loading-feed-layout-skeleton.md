---
title: Feed layout skeleton
description: Three grey columns, narrow, wide and narrow, standing in for a feed page while it loads.
source: The app's own components/Generic/Loading/FeedLayoutSkeleton.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Loading/FeedLayoutSkeleton.vue
---

## When to use

The game and program pages (`pages/games/[gameId]/index.vue`, `pages/programs/[programId]/index.vue`) show it while their feed tab loads. On a tablet it keeps only the middle column. New screens use Nuxt UI's `USkeleton`.

## In Vue screens

```vue
<script setup lang="ts">
import FeedLayoutSkeleton from '~/components/Generic/Loading/FeedLayoutSkeleton.vue'
</script>

<template>
  <FeedLayoutSkeleton v-if="pending" />
</template>
```
