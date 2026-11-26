---
title: Restricted button
description: A UButton that turns grey with a lock or a shield, a tooltip and an explaining modal when the person isn't allowed to use the feature.
source: The app's own components/Generic/RestrictedButton.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/RestrictedButton.vue
---

## When to use

Use it for an action some people can't take yet, such as Like and Comment on a post: learners from a restricted partner institution, and children without verified parental consent. The button stays visible so they know the feature exists; clicking it explains why it's locked instead of acting.

- `restrictedPartner` swaps in the `gating` variant with a lock and opens the restricted-partner info modal.
- `vpc` does the same with a shield and opens the KID parental-consent challenge; it emits `vpcGranted` when consent comes through, so the screen can retry the action.

When neither is on it's a plain `UButton`: every other attribute passes straight through.

## In Vue screens

Import the copied file, pass UButton props as usual and the text in the default slot, as `CommunityFeed/PostCard.vue` does:

```vue
<script setup lang="ts">
import RestrictedButton from '~/components/Generic/RestrictedButton.vue'
</script>

<template>
  <RestrictedButton
    :restricted-partner="likePermission === ProjectPostPermission.RESTRICTED_PARTNER"
    leading-icon="mdi-thumb-up-outline"
    size="sm"
    variant="ghost"
    color="neutral"
    @click="handleLike"
  >
    {{ $t('like') }}
  </RestrictedButton>
</template>
```
