---
title: Progress lollipop
description: A thin progress bar ending in a round icon, with a tooltip on the icon.
source: The app's own components/Generic/ProgressLollipop.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/ProgressLollipop.vue
---

## When to use

The profile's skills (`Profile/SkillSubdomainItem.vue`) show each subdomain's XP towards its next level with it, the skill level icon at the end and "N XP until level M" as the tooltip. It takes the theme's primary colour. For a plain bar, use Nuxt UI's `UProgress`.

## In Vue screens

```vue
<script setup lang="ts">
import ProgressLollipop from '~/components/Generic/ProgressLollipop.vue'
</script>

<template>
  <ProgressLollipop
    :model-value="levelXP"
    :max="LEVEL_XP_THRESHOLD"
    :lollipop-title="$t('user_skills.until_next_xp', { xp: LEVEL_XP_THRESHOLD - levelXP, nextLevel: levelNumber + 1 })"
  >
    <template #icon>
      <SvgSymbol :icon="SkillLevelIcon" symbol-key="skill_level_icon" class="w-3 h-3" />
    </template>
  </ProgressLollipop>
</template>
```
