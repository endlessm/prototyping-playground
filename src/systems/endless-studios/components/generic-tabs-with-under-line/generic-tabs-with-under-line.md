---
title: Tabs with underline
description: Text tabs with an orange bar under the current one, for tabs whose names are already translated.
source: The app's own components/Generic/TabsWithUnderLine.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/TabsWithUnderLine.vue
---

## When to use

An institution's page for leaders (`pages/leader/institutions/[id]/index.vue`) switches between Users, Programs, Codes and Allowed programs with it. Each tab is `{ id, name }` and shows its `name` as given; for locale keys the app uses `Generic/Tabs`. New screens use Nuxt UI's `UTabs` with the `link` variant.

## In Vue screens

```vue
<script setup lang="ts">
import TabsWithUnderLine from '~/components/Generic/TabsWithUnderLine.vue'
</script>

<template>
  <TabsWithUnderLine :current-tab="currentTab" :tabs="tabs" @change-current-tab="changeTab" />
</template>
```

`tabs` is a list such as `{ id: $t('users'), name: $t('users') }`.
