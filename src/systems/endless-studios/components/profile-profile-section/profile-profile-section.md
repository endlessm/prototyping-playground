---
title: Profile section
description: A titled block on a person's profile that shows its cards, or a soft card with a message when there are none.
source: The app's own components/Profile/ProfileSection.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/ProfileSection.vue
---

## When to use

Every block on a profile uses it: Top skills and Latest games on the overview (`pages/profile/[username]/index.vue`), the Games tab (`games.vue`), certificates (`certificates/index.vue`) and each skill domain (`Profile/SkillDomainCard.vue`). Use it for a new block on a profile so headings and empty states match.

- `is-empty` swaps the content for a soft card; `empty-text` says why, with different words for the person's own profile ("You haven't created any games yet.") and someone else's.
- The `empty` slot replaces that card when a block needs a button in it.

## In Vue screens

Import the copied file and put the cards in the default slot, as the Games tab does:

```vue
<script setup lang="ts">
import ProfileSection from '~/components/Profile/ProfileSection.vue'
</script>

<template>
  <ProfileSection
    :title="$t('latest_games')"
    :is-empty="!profileGames.length"
    :empty-text="isSelf ? $t('you_have_not_created_any_games_yet') : $t('this_user_has_not_created_any_games_yet')"
  >
    <section class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <ProfileGameCard v-for="game in profileGames" :key="game.id" :name="game.name" :image-url="game.image_url" />
    </section>
  </ProfileSection>
</template>
```
