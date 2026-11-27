<!--
  The profile visibility banner: the app's own components/Profile/ProfileVisibilityBanner.vue, copied unchanged.
  Screens import `~/components/Profile/ProfileVisibilityBanner.vue` and choose its variant. Bare it has none, so this
  file shows the one for a learner who just turned 18.
-->
<script setup lang="ts">
import ProfileVisibilityBanner from '~/components/Profile/ProfileVisibilityBanner.vue';

withDefaults(
  defineProps<{
    /** `adult_transition`: a learner who just turned 18. `vpc`: a youth who needs a trusted adult's consent. */
    variant?: 'adult_transition' | 'vpc';
  }>(),
  { variant: 'adult_transition' },
);
</script>

<template>
  <!-- It sits above the cover, at the page's width. -->
  <ProfileVisibilityBanner :key="variant" class="w-[56rem]" :variant="variant" />
</template>
