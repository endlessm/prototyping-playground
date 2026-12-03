---
title: Tabs
description: Text tabs with an orange bar under the current one; it translates each tab's label.
source: The app's own components/Generic/Tabs.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Tabs.vue
---

## When to use

The game overview side modal (`Project/ProjectOverViewSideModal.vue`) switches between Overview and Members with it. Each label goes through `$t`, so pass locale keys; `value-key` and `label-key` name the fields of each tab. For tabs with already translated names, the app uses `Generic/TabsWithUnderLine`. New screens use Nuxt UI's `UTabs` with the `link` variant.

## In Vue screens

```vue
<script setup lang="ts">
import Tabs from '~/components/Generic/Tabs.vue'
</script>

<template>
  <Tabs
    class="mt-12"
    :current-tab="currentTab"
    :tabs="[
      { id: 'overview', name: 'overview' },
      { id: 'members', name: 'members' },
    ]"
    value-key="id"
    label-key="name"
    @change-current-tab="changeCurrentTab($event)"
  />
</template>
```
