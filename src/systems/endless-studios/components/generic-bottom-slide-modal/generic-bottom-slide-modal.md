---
title: Bottom slide modal
description: A white sheet that slides up over a dark backdrop and fills the screen, with a close button above it.
source: The app's own components/Generic/BottomSlideModal.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/BottomSlideModal.vue
---

## When to use

A program topic's material (`Program/Topics/Modal.vue`) opens in it: its video, slides or text in the slot. It locks the page's scroll while it shows. The close button and the backdrop slide it away, then emit `close`, and the screen stops rendering it. New screens use Nuxt UI's `USlideover` with `side="bottom"`.

## In Vue screens

```vue
<script setup lang="ts">
import BottomSlideModal from '~/components/Generic/BottomSlideModal.vue'
</script>

<template>
  <BottomSlideModal :id="id" :open="open && showModal" @close="close">
    <div class="px-8 py-10">…</div>
  </BottomSlideModal>
</template>
```
