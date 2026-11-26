---
title: Rich text link popover
description: The Link button of the rich text editor's toolbar. It opens a small field to add, open or remove the link on the selected text.
source: The app's own components/Generic/inputs/RichTextEditorLinkPopover.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/RichTextEditorLinkPopover.vue
---

## When to use

It belongs in a rich text editor's toolbar, as the app's RichTextEditor uses it. Don't use it on its own: it acts on the editor it's given.

## How it behaves

- The button turns on while the cursor is on a link, and stays off when nothing is selected and the cursor isn't on a link.
- Its field shows the link's address. Enter or the return button applies it; an address without `https://` gets one.
- The other two buttons open the link in a new window and remove it.
- With `auto-open`, the popover opens by itself when the cursor lands on a link.

## In Vue screens

Put it in a `UEditorToolbar` slot inside a `UEditor` and pass it the editor:

```vue
<script setup lang="ts">
import RichTextEditorLinkPopover from '~/components/Generic/inputs/RichTextEditorLinkPopover.vue'

const content = ref('<p>Play our level at <a href="https://pixel-quest.example.com">pixel-quest.example.com</a>.</p>')
const items = [[{ slot: 'link', icon: 'i-lucide-link' }]]
</script>

<template>
  <UEditor v-slot="{ editor }" v-model="content" content-type="html">
    <UEditorToolbar :editor="editor" :items="items">
      <template #link>
        <RichTextEditorLinkPopover :editor="editor" />
      </template>
    </UEditorToolbar>
  </UEditor>
</template>
```
