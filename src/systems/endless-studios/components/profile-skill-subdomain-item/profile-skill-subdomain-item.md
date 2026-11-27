---
title: Skill subdomain item
description: One subdomain in a domain's list: its token, name, progress to the next level and XP.
source: The app's own components/Profile/SkillSubdomainItem.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/SkillSubdomainItem.vue
---

## When to use

The profile's Skills page (`pages/profile/[username]/skills.vue`) lists every subdomain of a domain with it, inside `Profile/SkillDomainCard.vue`. A level is 1,000 XP: the token shows the level, and the bar the XP since it.

## In Vue screens

```vue
<script setup lang="ts">
import SkillSubdomainItem from '~/components/Profile/SkillSubdomainItem.vue'
</script>

<template>
  <SkillSubdomainItem
    :subdomain="SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS"
    :xp="getSubdomainXP(SkillDomain.GAME_DESIGN, SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS)"
  />
</template>
```
