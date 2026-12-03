---
title: Default card
description: The app's older white card with rounded corners — an optional image band, a top bar with a title and a ⋯ menu, a body and an optional footer.
source: The app's own components/shared/DefaultCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/shared/DefaultCard.vue
---

## When to use

Existing app cards are built on it, such as the community feed's Channels card. It draws only the frame: the content goes in the `body` slot and, with `hasFooter`, the `footer` slot. The ⋯ menu (`hasMultiButton`) lists `options`, plain strings or `{ id, label }` objects, and emits `optionSelected` with `{ option }`, the id or the string. Without an `imageUrl` the image band is empty, so pass one whenever `hasImage` is on.

For a new card, use Nuxt UI's `UCard` instead: this one predates it and keeps its own styles.

## In Vue screens

Import the copied file and fill its slots, as `CommunityFeed/ChannelsCard.vue` does:

```vue
<script setup lang="ts">
import DefaultCard from '~/components/shared/DefaultCard.vue'

const options = [{ id: 'share', label: 'Share' }, { id: 'report', label: 'Report' }]
</script>

<template>
  <DefaultCard title="Starlight Drifters" has-multi-button :options="options" @option-selected="onOption">
    <template #body>
      <p class="text-sm">A cosy space game about towing lost satellites home.</p>
    </template>
  </DefaultCard>
</template>
```
