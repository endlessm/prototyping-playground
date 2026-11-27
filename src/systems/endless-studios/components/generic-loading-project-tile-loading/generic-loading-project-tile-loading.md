---
title: Project tile loading
description: A grey, pulsing block the size of a game tile, shown in a grid while the games load.
source: The app's own components/Generic/Loading/ProjectTileLoading.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Loading/ProjectTileLoading.vue
---

## When to use

The leader's games, institutions and feed console pages (`pages/leader/games/index.vue`, `pages/leader/institutions/index.vue`, `pages/leader/institutions/[id]/index.vue`, `pages/leader/feed-console/index.vue`) fill their grids with several of these until the list arrives. It is 390px high and takes its width from the grid. New screens use Nuxt UI's `USkeleton`.

## In Vue screens

```vue
<script setup lang="ts">
import ProjectTileLoading from '~/components/Generic/Loading/ProjectTileLoading.vue'
</script>

<template>
  <template v-if="pending">
    <ProjectTileLoading v-for="n in 6" :key="n" />
  </template>
</template>
```
