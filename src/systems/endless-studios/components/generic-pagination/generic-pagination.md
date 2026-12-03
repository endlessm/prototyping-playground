---
title: Pagination
description: Previous and Next buttons at the right of a list, without page numbers.
source: The app's own components/Generic/pagination.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/pagination.vue
---

## When to use

The program's enrollment codes tab (`Leader/Program/Tabs/EnrollmentCodes.vue`) and the feed console (`pages/leader/feed-console/index.vue`) page through their lists with it, hiding Previous on the first page and Next when there is no more. Its labels are English only. New screens use Nuxt UI's `UPagination`, which also shows page numbers.

## In Vue screens

```vue
<script setup lang="ts">
import pagination from '~/components/Generic/pagination.vue'
</script>

<template>
  <pagination :show-pevious-btn="offset !== 0" :shownext-btn="hasMore" @next="next" @prev="prev" />
</template>
```
