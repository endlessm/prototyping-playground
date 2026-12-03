---
title: Search input
description: A 200px text field with "Search..." as its placeholder, for filtering a leader's list.
source: The app's own components/Generic/inputs/Search.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/Search.vue
---

## When to use

The leader's games page (`pages/leader/games/index.vue`) and the analytics lists of games and programs (`Leader/Analytics/AvailableGamesList.vue`, `AvailableProgramsList.vue`) filter with it. Its width and its `search-input` id are fixed, so use it once per page. New screens use Nuxt UI's `UInput` with a search icon.

## In Vue screens

```vue
<script setup lang="ts">
import SearchComponent from '~/components/Generic/inputs/Search.vue'
</script>

<template>
  <SearchComponent v-model="search" class="hidden sm:block search-input-game" />
</template>
```
