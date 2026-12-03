---
title: Profile visibility banner
description: A notice above a learner's own cover when their profile is private and they may, or could with consent, make it public.
source: The app's own components/Profile/ProfileVisibilityBanner.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/ProfileVisibilityBanner.vue
---

## When to use

The learner's own profile (`pages/profile/[username].vue`) shows it while the profile is private. `adult_transition` is for a learner who just turned 18: it offers **Make my Profile Public** and can be closed. `vpc` is for a youth who needs a trusted adult's consent: the button asks for it, and once given the banner changes to offer the choice. Making it public always asks for confirmation.

## In Vue screens

```vue
<script setup lang="ts">
import ProfileVisibilityBanner from '~/components/Profile/ProfileVisibilityBanner.vue'
</script>

<template>
  <ProfileVisibilityBanner
    v-if="visibilityBanner"
    :variant="visibilityBanner"
    @make-public="makeProfilePublic"
    @dismiss="dismissAdultTransition"
  />
</template>
```
