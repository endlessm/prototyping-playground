---
title: Contribution type badge
description: A small tinted card with a contribution type's token and name, and how many times it was recognised.
source: The app's own components/Profile/ContributionTypeBadge.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/ContributionTypeBadge.vue
---

## When to use

A learner's portfolio card (`Profile/UserPortfolioCard.vue`) lists the recognition a pull request earned with these, one per contribution type. The count shows from two up. Each type borrows a subdomain's icon and its domain's colour.

## In Vue screens

```vue
<script setup lang="ts">
import ContributionTypeBadge from '~/components/Profile/ContributionTypeBadge.vue'
</script>

<template>
  <ContributionTypeBadge
    v-for="[contributionType, count] in contributionsByType"
    :key="contributionType"
    :contribution-type="contributionType"
    :count="count"
    size="sm"
  />
</template>
```
