<!--
  The profile cover: the app's own components/Profile/ProfileCover.vue, copied unchanged. Screens import
  `~/components/Profile/ProfileCover.vue` and give it the cover, whether the person may edit it and whether that needs
  consent. Bare it requires the last two, so this file shows the owner's default cover.
-->
<script setup lang="ts">
import ProfileCover from '~/components/Profile/ProfileCover.vue';
import gameBuilt from '~/assets/images/games/game-built.png';

const props = withDefaults(
  defineProps<{
    /** Shows a cover picture; off shows the app's default cover. */
    withImage?: boolean;
    /** Shows Edit Cover, for the profile's owner. */
    canEdit?: boolean;
    /** `parental_consent_required` makes Edit Cover ask for a parent's consent first. */
    coverPermission?: 'allowed' | 'parental_consent_required';
  }>(),
  { withImage: false, canEdit: true, coverPermission: 'allowed' },
);
</script>

<template>
  <!-- The profile header gives it the page's width. -->
  <ProfileCover
    class="w-[56rem]"
    :cover-image="props.withImage ? gameBuilt : ''"
    :can-edit="canEdit"
    :cover-permission="coverPermission"
  />
</template>
