<!--
  The contribution type badge: the app's own components/Profile/ContributionTypeBadge.vue, copied unchanged. Screens
  import `~/components/Profile/ContributionTypeBadge.vue` and give it a contribution type and how many there were.
  Bare it has neither, so this file shows two Engineering recognitions.
-->
<script setup lang="ts">
import ContributionTypeBadge from '~/components/Profile/ContributionTypeBadge.vue';
import { ContributionType } from '~/components/Profile/types';

withDefaults(
  defineProps<{
    /** The contribution type: its name, icon and colour. */
    contributionType?: 'game_design' | 'art_and_sound' | 'go_to_market' | 'engineering';
    /** How many times it was recognised; shown from 2. */
    count?: number;
    /** The token's size. */
    size?: 'sm' | 'md' | 'lg' | 'xl';
  }>(),
  { contributionType: 'engineering', count: 2, size: 'sm' },
);
</script>

<template>
  <ContributionTypeBadge :contribution-type="contributionType as ContributionType" :count="count" :size="size" />
</template>
