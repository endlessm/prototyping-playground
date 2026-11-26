---
title: Rich text
description: Shows HTML saved by a rich text field, such as a post or a task's description, sanitized and in the app's prose styles.
source: The app's own components/Generic/RichText.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/RichText.vue
---

## When to use

Use it wherever the app shows text someone wrote in the rich text editor: post and comment bodies, descriptions of tasks, programs and games. Don't use it for text the interface writes itself; write that in the template.

## How it behaves

- It strips anything unsafe with DOMPurify, so pass the HTML as saved.
- Bare web addresses become links.
- Empty paragraphs that only hold a line break are hidden, and mentions show in bold without a background.
- A field that was never filled in comes back as `null`; it shows nothing.

## In Vue screens

Import the copied file and pass it the saved HTML:

```vue
<script setup lang="ts">
import RichText from '~/components/Generic/RichText.vue'

const post = { description: '<p>Finished the paper prototype for level 2!</p><ul><li>Moved the stepping stones closer</li></ul>' }
</script>

<template>
  <RichText :html="post.description" />
</template>
```
