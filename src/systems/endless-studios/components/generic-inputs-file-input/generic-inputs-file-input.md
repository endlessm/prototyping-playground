---
title: File input
description: A dashed box that opens the file picker and then shows the chosen file's name.
source: The app's own components/Generic/inputs/FileInput.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/FileInput.vue
---

## When to use

The leader's batch user creation (`CSVUpload/UserBatchCreationModal.vue`) takes its CSV file with it, and the large-file form (`largeFiles/leader/CreateEditLargeFile.vue`) its upload. It has no size of its own: give it one with a class (`w-full h-40`). New screens use Nuxt UI's `UFileUpload`.

## In Vue screens

```vue
<script setup lang="ts">
import FileInput from '~/components/Generic/inputs/FileInput.vue'
</script>

<template>
  <FileInput
    id="file-input"
    class="mt-4 w-full h-40"
    :title="$t('csv_file')"
    accepted-formate=".csv"
    @input="addfile"
  />
</template>
```
