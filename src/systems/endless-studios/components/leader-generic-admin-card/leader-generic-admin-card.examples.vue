<!--
  The admin card's examples: the Users card with its count, and a card with only a heading.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import LeaderGenericAdminCard from './leader-generic-admin-card.vue';
</script>

<template>
  <Example name="Default">
    <LeaderGenericAdminCard title="Users" description="24 users" icon="Mentors" url="/leader/games/412/users/" />
  </Example>

  <Example name="HeadingOnly">
    <LeaderGenericAdminCard title="Comments" description="" icon="Comments" url="/leader/feed-console/" />
  </Example>
</template>
