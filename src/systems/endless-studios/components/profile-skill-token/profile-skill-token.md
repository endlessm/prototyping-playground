---
title: Skill token
description: A subdomain's badge: its icon on a coloured shield, with up to three level marks above it.
source: The app's own components/Profile/SkillToken.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/SkillToken.vue
---

## When to use

The profile's skill cards and items (`Profile/SkillSubdomainCard.vue`, `Profile/SkillSubdomainItem.vue`) and the recognition badges (`Profile/ContributionTypeBadge.vue`) draw a subdomain with it. The shield takes the theme's primary colour, so a parent sets the domain's colour around it (`getDomainStyle` in `Profile/utils.ts`). Without `level-number` it shows no level marks; from level 3 it shows three.

## In Vue screens

```vue
<script setup lang="ts">
import SkillToken from '~/components/Profile/SkillToken.vue'
</script>

<template>
  <SkillToken :subdomain="SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS" :level-number="2" size="md" />
</template>
```
