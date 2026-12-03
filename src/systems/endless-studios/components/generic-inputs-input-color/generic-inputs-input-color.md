---
title: Colour input
description: A swatch of the chosen colour under a label; a click opens a grid of the colours on offer.
source: The app's own components/Generic/inputs/InputColor.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/InputColor.vue
---

## When to use

The leader's game form (`Project/Leader/CreateEditProjectRightSlide.vue`) picks a game's tag colour with it, from ten colours. It closes its palette on a click inside `#project-modal`, the form's own element, so it only works inside that form. New screens use Nuxt UI's `UColorPicker` in a `UPopover`.

## In Vue screens

```vue
<script setup lang="ts">
import InputColor from '~/components/Generic/inputs/InputColor.vue'
</script>

<template>
  <InputColor v-model="form.tag_color" class="input" title="Tag Color" :colors="tagColors" />
</template>
```
