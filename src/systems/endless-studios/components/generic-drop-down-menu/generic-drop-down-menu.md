---
title: Drop-down menu
description: A button that opens a menu under it on click, and closes it on a click anywhere else. The screen draws both.
source: The app's own components/Generic/DropDownMenu.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/DropDownMenu.vue
---

## When to use

The game page's download button (`Project/DownloadButton.vue`) lists the game's files with it. It draws nothing of its own: the screen gives the button in `ddl_btn` and the positioned menu in the default slot. New screens use Nuxt UI's `UDropdownMenu`, which also handles the keyboard.

## In Vue screens

```vue
<script setup lang="ts">
import DropDownMenu from '~/components/Generic/DropDownMenu.vue'
</script>

<template>
  <DropDownMenu>
    <template #ddl_btn>
      <button class="tailwind-btn py-2 px-3.75 bg-transparent hover:bg-white/25">{{ $t('download_now') }}</button>
    </template>
    <section class="absolute p-2 left-0 z-10 mt-2 rounded-md bg-white shadow-lg min-w-50">
      <NuxtLink v-for="file in files" :key="file.id" :to="file.file?.file_url ?? file.external_url">…</NuxtLink>
    </section>
  </DropDownMenu>
</template>
```
