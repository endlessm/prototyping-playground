---
title: Admin card
description: A white tile in the leader console with an orange icon in a soft circle, a bold heading and a grey line, that opens one admin area of a game.
source: The app's own components/Leader/Generic/AdminCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452. Shown here through the stand-in runtime/AdminCard.vue, because the original loads its icon by a computed import path.
app: components/Leader/Generic/AdminCard.vue
---

## When to use

A game's leader page (`pages/leader/games/[gameId]/index.vue`) is a grid of them, one per admin area: Users, GitHub Activity, Task Progress, Codes, Applications, Tasks, Blogs, FAQ, Resources, Uploads and Import skill achievements. Each takes a quarter of the row on wide screens, half on medium and the full row on phones.

## How it behaves

- `icon` names a file in `components/SVG/shared` (`Mentors`, `World`, `Quest`, `Link`, …), drawn in orange.
- A click calls `on-click` when it's given, otherwise goes to `url`.
- In the Lab, an icon whose SVG isn't copied into this system yet shows no icon.

## In Vue screens

```vue
<script setup>
import AdminCard from '~/components/Leader/Generic/AdminCard.vue'
</script>

<template>
  <section class="mt-12 grid grid-cols-12 gap-6 w-full">
    <AdminCard
      :title="$t('users')"
      :description="$t('users_description', project.participants_count)"
      icon="Mentors"
      :url="`/leader/games/${project.id}/users/`"
    />
    <AdminCard :title="$t('import_skill_achievements')" icon="FolderIcon" :on-click="openImportModal" />
  </section>
</template>
```
