---
title: Filter
description: A row of purple pills that picks one filter for the list under it.
source: The app's own components/Generic/Filter.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Filter.vue
---

## When to use

The game page's Tasks tab (`Project/Tabs/Tasks.vue`) filters its tasks with All, My tasks and Done, and the profile editor (`pages/profile/edit/index.vue`) switches its sections with it. It reports the filter's name, not its id, so names must differ. New screens use Nuxt UI's `UTabs` with the `pill` variant; reach for this one only to match those screens.

## In Vue screens

```vue
<script setup lang="ts">
import FilterList from '~/components/Generic/Filter.vue'
</script>

<template>
  <FilterList
    id="tasks-filter"
    :default-filter="selectedFilter"
    :filters="taskFilters"
    @select-filter="selectedFilter = $event"
  />
</template>
```

`taskFilters` is a list of `{ id, name }`, such as `{ id: 'tasks-filter-done', name: $t('done') }`.
