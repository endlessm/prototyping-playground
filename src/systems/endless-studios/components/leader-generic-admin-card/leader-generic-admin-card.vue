<!--
  The admin card: the app's own components/Leader/Generic/AdminCard.vue. Its icon loads by a computed import path,
  which Studio's import check refuses, so the system answers that import with a stand-in drawing the same card
  (`runtime/AdminCard.vue`, see studios/README.md "Stand-ins"). Rendered bare it is an empty card, so this file
  gives it the Users card from a game's leader page.
-->
<script setup lang="ts">
import AdminCard from '~/components/Leader/Generic/AdminCard.vue';

withDefaults(
  defineProps<{
    /** The card's bold heading. */
    title?: string;
    /** The line under the heading. */
    description?: string;
    /** The icon's file name in components/SVG/shared, such as `Mentors` or `Likes`. */
    icon?: string;
    /** Where a click goes. */
    url?: string;
  }>(),
  {
    title: 'Users',
    description: '24 users',
    icon: 'Mentors',
    url: '/leader/games/412/users/',
  },
);
</script>

<template>
  <AdminCard :title="title" :description="description" :icon="icon" :url="url" />
</template>
