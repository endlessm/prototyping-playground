---
title: Markdown body
description: Markdown rendered as prose, cleaned of any script, for text written on GitHub.
source: The app's own components/Generic/MarkdownBody.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/MarkdownBody.vue
---

## When to use

A learner's portfolio card (`Profile/UserPortfolioCard.vue`) shows the description of each pull request they made with it. It reads GitHub's flavour of Markdown and sanitizes the HTML it makes. For text from the app's rich text editor, which is HTML already, use `Generic/RichText`.

## In Vue screens

```vue
<script setup lang="ts">
import MarkdownBody from '~/components/Generic/MarkdownBody.vue'
</script>

<template>
  <MarkdownBody v-if="pullRequest.data.body" :content="pullRequest.data.body" />
</template>
```
