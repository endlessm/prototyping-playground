---
title: Modal template
description: The app's older modal shell — a white box over a grey backdrop, with a round close button outside its top right — that holds whatever content the screen puts in it.
source: The app's own components/Generic/ModalTemplate.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/ModalTemplate.vue
---

## When to use

Existing app modals are built on it: the Create Post modal and the post image modal. It draws only the shell; the content, its padding and its width come from the default slot. The close button appears once the slot has content, and a click on the backdrop closes it too. While it is open the page behind it doesn't scroll.

For a new modal, use Nuxt UI's `UModal` through `useOverlay` instead: this shell predates it and keeps its own styles.

## Props worth knowing

- `show` is declared but unused: the modal is open while it's mounted, so screens show it with `v-if`.
- `showMobileCloseBtn` (on by default) adds an X in a top bar on phones, where the outside close button is hidden and the modal fills the screen.
- `modalClasses` adds classes to the white box, such as `rounded-2xl`.

## In Vue screens

Import the copied file, show it with `v-if` and close it on `close`, which it emits half a second after its leave animation starts.

```vue
<script setup lang="ts">
import ModalTemplate from '~/components/Generic/ModalTemplate.vue'

const leaving = ref(false)
</script>

<template>
  <ModalTemplate v-if="leaving" id="leave-game" modal-classes="rounded-2xl" @close="leaving = false">
    <div class="flex flex-col gap-3 p-6">
      <p class="text-lg font-semibold">Leave this game?</p>
      <UButton label="Leave game" @click="leaveGame" />
    </div>
  </ModalTemplate>
</template>
```
