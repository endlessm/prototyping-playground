---
title: Linked account
description: One linked sign-in account in the profile settings: its name and username, or an empty line, with Connect or Disconnect.
source: The app's own components/Profile/UserAccountType.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Profile/UserAccountType.vue
---

## When to use

The profile settings' linked accounts (`Profile/UserAccountsList.vue`) show Discord, Google and the other sign-in methods with it. Connected, it shows the account's icon, name and username, linking to the profile when there is one; not connected, it shows the empty text and **Connect**.

## In Vue screens

```vue
<script setup lang="ts">
import UserAccountType from '~/components/Profile/UserAccountType.vue'
</script>

<template>
  <UserAccountType
    account-type="Discord"
    icon="i-simple-icons-discord"
    :empty-text="$t('no_discord_account')"
    :is-connected="!!discordUsername"
    :username="discordUsername"
    @toggle-auth-method="toggleDiscord"
  />
</template>
```
