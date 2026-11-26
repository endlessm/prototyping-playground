---
title: Empty state
description: A dashed box with a hands illustration, a bold line and up to two lines of explanation, with an optional orange button, for a list that has nothing in it yet.
source: The app's own components/shared/EmptyState.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/shared/EmptyState.vue
---

## When to use

Show it in place of a list that is empty: the community feed before anyone posts (`CommunityFeed/index.vue`), and a program's tasks, resources and enrollment codes in its leader tabs (`Leader/Program/Tabs/Tasks.vue`, `Resources.vue`, `EnrollmentCodes.vue`). Say what's missing in `title` and what the person can do about it in `subtitle1`; add the button only when they can act right here.

## In Vue screens

```vue
<script setup lang="ts">
import EmptyState from '~/components/shared/EmptyState.vue'
</script>

<template>
  <EmptyState
    v-if="items.length === 0"
    :title="$t('be_the_first_one_to_post')"
    :has-button="canPost"
    :button-text="$t('new_post')"
    @action-button="createPost"
  />
</template>
```
