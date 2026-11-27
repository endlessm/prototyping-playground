---
title: Top skills card
description: A card with a gradient of the top domains' colours, holding the learner's three best subdomains.
source: The app's own components/Profile/TopSkillsCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/TopSkillsCard.vue
---

## When to use

The top of the profile's Skills page (`pages/profile/[username]/skills.vue`) shows the learner's three subdomains with the most XP in it, each a `Profile/SkillSubdomainCard.vue`. The gradient runs through the three domains' colours, left to right on a wide screen and top to bottom below `lg`, where the cards stack.

## In Vue screens

```vue
<script setup lang="ts">
import TopSkillsCard from '~/components/Profile/TopSkillsCard.vue'
import SkillSubdomainCard from '~/components/Profile/SkillSubdomainCard.vue'
</script>

<template>
  <TopSkillsCard :domains="topSkills.map((skill) => skill.domain)">
    <SkillSubdomainCard
      v-for="skill in topSkills"
      :key="`${skill.domain}-${skill.subdomain}`"
      :domain="skill.domain"
      :subdomain="skill.subdomain"
      :xp="skill.total_xp"
    />
  </TopSkillsCard>
</template>
```
