<!--
  The linked account: the app's own components/Profile/UserAccountType.vue, copied unchanged. Screens import
  `~/components/Profile/UserAccountType.vue` and give it an account's name, icon and state. Bare it shows "Empty text",
  so this file gives it a connected Discord account.
-->
<script setup lang="ts">
import UserAccountType from '~/components/Profile/UserAccountType.vue';

withDefaults(
  defineProps<{
    /** The account's name. */
    accountType?: string;
    /** Its icon, an Iconify name. */
    icon?: string;
    /** Shown while it isn't connected. */
    emptyText?: string;
    /** Whether the account is linked. */
    isConnected?: boolean;
    /** The username on that service. */
    username?: string;
    /** Where the username links to. Empty shows it as plain text. */
    profileUrl?: string;
  }>(),
  {
    accountType: 'Discord',
    icon: 'i-lucide-message-circle',
    emptyText: 'No Discord account connected',
    isConnected: true,
    username: 'ana_makes_games',
    profileUrl: '',
  },
);
</script>

<template>
  <!-- The settings list gives it the modal's width. -->
  <UserAccountType
    class="w-[28rem]"
    :account-type="accountType"
    :icon="icon"
    :empty-text="emptyText"
    :is-connected="isConnected"
    :username="username"
    :profile-url="profileUrl"
  />
</template>
