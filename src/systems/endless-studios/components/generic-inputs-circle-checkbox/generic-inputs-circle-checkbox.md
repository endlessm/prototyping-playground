---
title: Circle checkbox
description: A round check that marks a step done. It shows progress and can't be clicked.
source: The app's own components/Generic/inputs/CircleCheckbox.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/CircleCheckbox.vue
---

## When to use

The new game's onboarding card (`Project/Cards/OnBoardingCard.vue`) puts one before each setup step: edit the game, post in the feed, add tabs, invite members. For a box the person ticks, use Nuxt UI's `UCheckbox`.

## In Vue screens

```vue
<script setup lang="ts">
import CircleCheckbox from '~/components/Generic/inputs/CircleCheckbox.vue'
</script>

<template>
  <CircleCheckbox :checked="gameEdited" />
</template>
```
