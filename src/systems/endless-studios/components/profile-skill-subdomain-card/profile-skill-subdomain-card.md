---
title: Skill subdomain card
description: A card with a subdomain's token, its domain and its name, in the domain's colour.
source: The app's own components/Profile/SkillSubdomainCard.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/SkillSubdomainCard.vue
---

## When to use

The profile's Skills page (`pages/profile/[username]/skills.vue`) shows the learner's top three subdomains with it, inside `Profile/TopSkillsCard.vue`; the profile's overview shows them too. `layout="row"` puts the token beside the text.

## In Vue screens

```vue
<script setup lang="ts">
import SkillSubdomainCard from '~/components/Profile/SkillSubdomainCard.vue'
</script>

<template>
  <SkillSubdomainCard
    v-for="skill in topSkills"
    :key="`${skill.domain}-${skill.subdomain}`"
    :domain="skill.domain"
    :subdomain="skill.subdomain"
    :xp="skill.total_xp"
  />
</template>
```
