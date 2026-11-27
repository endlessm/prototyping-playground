---
title: Multiple select
description: The app's older field for choosing several options from a list, as chips, with search.
source: The app's own components/Generic/inputs/SelectMultiDDL.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/SelectMultiDDL.vue
---

## When to use

The leader's game form (`Project/Leader/CreateEditProjectRightSlide.vue`) picks a game's tags with it, for admins only. It wraps vue-multiselect, keeps the list open while choosing and lets the person type to filter. `label` and `track-by` name each option's text and key. New screens use Nuxt UI's `USelectMenu` with `multiple`.

## In Vue screens

```vue
<script setup lang="ts">
import SelectMultiDDL from '~/components/Generic/inputs/SelectMultiDDL.vue'
</script>

<template>
  <SelectMultiDDL
    v-if="$auth.isAdmin"
    id="project-tags"
    v-model="tagsArray"
    class="input input__full"
    :title="$t('tags')"
    :placeholder="$t('tags')"
    :options="tagsOptions"
    label="name"
    track-by="value"
  />
</template>
```
