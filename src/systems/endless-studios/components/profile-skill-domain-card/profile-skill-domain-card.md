---
title: Skill domain card
description: A domain's titled section on the Skills page, with its subdomains in one card.
source: The app's own components/Profile/SkillDomainCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/SkillDomainCard.vue
---

## When to use

The profile's Skills page (`pages/profile/[username]/skills.vue`) has one per domain, with a `Profile/SkillSubdomainItem.vue` for each of its subdomains in the slot. It sets the domain's colour for everything inside.

## In Vue screens

```vue
<script setup lang="ts">
import SkillDomainCard from '~/components/Profile/SkillDomainCard.vue'
import SkillSubdomainItem from '~/components/Profile/SkillSubdomainItem.vue'
</script>

<template>
  <SkillDomainCard :domain="SkillDomain.GAME_DESIGN">
    <SkillSubdomainItem :subdomain="SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS" :xp="xp" />
  </SkillDomainCard>
</template>
```
