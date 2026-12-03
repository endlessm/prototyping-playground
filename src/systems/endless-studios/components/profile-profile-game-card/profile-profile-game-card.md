---
title: Profile game card
description: A card for one of a learner's games: its picture, tag, name and a three-line description.
source: The app's own components/Profile/ProfileGameCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/ProfileGameCard.vue
---

## When to use

The profile's Games page and overview (`pages/profile/[username]/games.vue`, `pages/profile/[username]/index.vue`) show the learner's games with it. It falls back from the image to the thumbnail to the app's default background, and translates the tag as a locale key.

## In Vue screens

```vue
<script setup lang="ts">
import ProfileGameCard from '~/components/Profile/ProfileGameCard.vue'
</script>

<template>
  <ProfileGameCard
    :name="game.name"
    :image-url="game.image_url"
    :thumbnail-image-url="game.thumbnail_image_url"
    :tag="game.tag"
    :short-description="game.short_description"
    :slug="game.slug"
  />
</template>
```
