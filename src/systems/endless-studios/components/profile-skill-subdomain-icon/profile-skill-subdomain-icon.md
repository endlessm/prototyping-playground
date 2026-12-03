---
title: Skill subdomain icon
description: The icon of one skill subdomain, drawn as an SVG group for a parent <svg>.
source: The app's own components/Profile/SkillSubdomainIcon.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/SkillSubdomainIcon.vue
---

## When to use

`Profile/SkillToken.vue` draws it on its shield; it is an SVG `<g>`, so it only shows inside an `<svg>` with a `viewBox`. Use the token rather than this icon on its own.

## In Vue screens

```vue
<script setup lang="ts">
import SkillSubdomainIcon from '~/components/Profile/SkillSubdomainIcon.vue'
</script>

<template>
  <svg viewBox="0 0 100 100" class="w-20 h-20">
    <SkillSubdomainIcon :subdomain="subdomain" transform="translate(0, -5) scale(0.92 0.92)" transform-origin="center" />
  </svg>
</template>
```
