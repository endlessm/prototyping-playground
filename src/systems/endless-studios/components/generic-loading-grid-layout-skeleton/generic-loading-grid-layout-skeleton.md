---
title: Grid layout skeleton
description: A grey title, a button and six card blocks in a grid, standing in for a grid of cards while it loads.
source: The app's own components/Generic/Loading/GridLayoutSkeleton.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Loading/GridLayoutSkeleton.vue
---

## When to use

The program page (`pages/programs/[programId]/index.vue`) shows it while a tab of cards, such as its topics, loads. New screens use Nuxt UI's `USkeleton`.

## In Vue screens

```vue
<script setup lang="ts">
import GridLayoutSkeleton from '~/components/Generic/Loading/GridLayoutSkeleton.vue'
</script>

<template>
  <GridLayoutSkeleton v-if="pending" />
</template>
```
