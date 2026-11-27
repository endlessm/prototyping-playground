---
title: Certificate card
description: A card for a program certificate a learner earned: the program's picture, its name and the date.
source: The app's own components/Profile/CertificateCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/CertificateCard.vue
---

## When to use

The profile's Certificates page and overview (`pages/profile/[username]/certificates/index.vue`, `pages/profile/[username]/index.vue`) list the learner's certificates with it. Without a program picture it shows the app's fallback background.

## In Vue screens

```vue
<script setup lang="ts">
import CertificateCard from '~/components/Profile/CertificateCard.vue'
</script>

<template>
  <CertificateCard v-for="certificate in certificates" :key="certificate.id" :certificate="certificate" />
</template>
```
