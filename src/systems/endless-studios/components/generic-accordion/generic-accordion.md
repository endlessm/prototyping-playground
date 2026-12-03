---
title: Accordion
description: One question that opens to show its answer, as in a game's FAQ tab.
source: The app's own components/Generic/Accordion.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/Accordion.vue
---

## When to use

The game page's FAQ tab (`Project/Tabs/FAQ.vue`) shows each question of the game's FAQ as one accordion, with the first one open. The answer is HTML from the FAQ form and goes through `Generic/RichText`. New screens use Nuxt UI's `UAccordion` for a list of questions; reach for this one only to match the FAQ tab.

- `open` is read once, when it mounts.
- `index` must differ between accordions on one page: it names the element the header opens.

## In Vue screens

```vue
<script setup lang="ts">
import Accordion from '~/components/Generic/Accordion.vue'
</script>

<template>
  <Accordion
    v-for="(faq, index) in fetchedFAQ"
    :key="faq.index"
    :open="index === 0"
    :index="index"
    :header="faq.question"
    :content="faq.answer"
  />
</template>
```
