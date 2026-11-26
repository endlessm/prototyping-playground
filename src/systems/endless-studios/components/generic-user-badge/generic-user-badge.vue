<!--
  The user badge: the app's own components/Generic/UserBadge.vue, copied unchanged. Screens import
  `~/components/Generic/UserBadge.vue` and pass a `user-id`, which it looks up in the roles the page provides, or a
  `badge` they worked out themselves. Bare it has neither and shows nothing, so this file passes a badge.
-->
<script setup lang="ts">
import UserBadge from '~/components/Generic/UserBadge.vue';

withDefaults(
  defineProps<{
    /** The role the badge names, shown after a person's name on posts and comments. */
    badge?: 'mentor' | 'leader' | 'facilitator';
  }>(),
  { badge: 'mentor' },
);
</script>

<template>
  <UserBadge :badge="badge" />
</template>
