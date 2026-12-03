---
title: Game info card
description: A card that sums up a game or a program — cover, coloured tag, name, short description, complexity and tech chips, then its phase and team size in the footer.
source: The app's own components/Project/Cards/GameInfo.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452. Built on the app's shared DefaultCard.
app: components/Project/Cards/GameInfo.vue
---

## When to use

It's the game card on the Games pages (`pages/games/index.vue` in the Discover rows, `pages/games/all.vue`), the "Game info" card beside a game's overview and feed (`Project/Tabs/Overview.vue`, `Project/Tabs/Feed.vue`) and the "Program info" card beside a program's feed (`Program/Tabs/Feed.vue`). Every part is optional: leave a label empty and it doesn't show.

## How it behaves

- `tag-color` takes a hex code; the tag's background is the same colour at 15%. With no colour the tag is orange.
- A `title` adds the card's top bar; the Discover rows leave it empty and pass an `image-url` instead.
- Inside a `discover-card` column the description is clamped to two lines.

## In Vue screens

Screens pass the game's fields one by one:

```vue
<script setup lang="ts">
import GameInfo from '~/components/Project/Cards/GameInfo.vue'
</script>

<template>
  <GameInfo
    :name="game.name"
    :description="game.short_description"
    :image-url="game.image_url"
    :tag-label="game.tag ? $t(game.tag) : ''"
    :tag-color="game.tag_color"
    :members-count="game.participants_count"
    :complexity-label="game.complexity_level"
    :tech-label="game.tech"
    :status-label="game.game_phase"
  />
</template>
```
