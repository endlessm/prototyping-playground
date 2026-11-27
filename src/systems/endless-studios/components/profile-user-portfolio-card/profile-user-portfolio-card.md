---
title: Portfolio card
description: A pull request a learner made: merged badge, title and number, its description, the recognition it earned, the game and its contributors.
source: The app's own components/Profile/UserPortfolioCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/UserPortfolioCard.vue
---

## When to use

The profile's overview (`pages/profile/[username]/index.vue`) lists the learner's pull requests on their games with it. The description is GitHub Markdown (`Generic/MarkdownBody`); the recognition is one `Profile/ContributionTypeBadge` per contribution type, and shows only when a mentor recognised it.

## In Vue screens

```vue
<script setup lang="ts">
import UserPortfolioCard from '~/components/Profile/UserPortfolioCard.vue'
</script>

<template>
  <UserPortfolioCard
    v-for="item in portfolio"
    :key="item.pull_request.id"
    :pull-request="item.pull_request"
    :contributions="item.contributions"
  />
</template>
```
