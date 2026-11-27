---
title: Content list skeleton
description: A grey title, a button and one large block, standing in for a list page while it loads.
source: The app's own components/Generic/Loading/ContentListSkeleton.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Loading/ContentListSkeleton.vue
---

## When to use

The home page (`pages/index.vue`) and the game page (`pages/games/[gameId]/index.vue`) show it while a list tab loads. New screens use Nuxt UI's `USkeleton`.

## In Vue screens

```vue
<script setup lang="ts">
import ContentListSkeleton from '~/components/Generic/Loading/ContentListSkeleton.vue'
</script>

<template>
  <ContentListSkeleton v-if="pending" />
</template>
```
