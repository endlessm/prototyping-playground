<!--
  The detail page layout: the app's own components/App/AppDetailPage.vue, copied unchanged.
  Every part of it is a slot, so screens import `~/components/App/AppDetailPage.vue` and fill them. This file fills
  them with a sample profile page (cover, the person's card, tabs and content), each part behind its own switch, so the
  component page and the Lab's Playground show the layout.
-->
<script setup lang="ts">
import coverImage from '~/assets/images/profile-cover.svg';
import AppDetailPage from '~/components/App/AppDetailPage.vue';
import UserProfileCard from '~/components/Profile/UserProfileCard.vue';

withDefaults(
  defineProps<{
    /** Fills the `banner` slot with the private-profile notice, above the cover. */
    banner?: boolean;
    /** Fills the `cover` slot with the profile cover; the sidebar then overlaps its bottom edge. */
    cover?: boolean;
    /** Fills the `sidebar` slot with the person's profile card. */
    sidebar?: boolean;
    /** Fills the `navigation` slot with the profile's tabs. */
    navigation?: boolean;
  }>(),
  { banner: false, cover: true, sidebar: true, navigation: true },
);

// Maya Flores (demo), the happy-path youth with consent, from the demo cast.
const maya = {
  id: 302, username: 'SunnyOtter512', email: 'sunnyotter512@example.org', first_name: 'Maya', last_name: 'Flores',
  full_name: 'Maya', public: true, age_category: 'digital_youth', has_parental_consent: true,
  created_at: '2026-03-02T15:00:00.000Z', joinedProjectsCount: 1, certificatesCount: 0, roles: [],
  metadata: { image_url: null, interests: [{ id: 1, name: 'Pixel art' }, { id: 2, name: 'Level design' }] },
};

const tabs = [{ label: 'Overview', active: true }, { label: 'Skills' }, { label: 'Certificates' }, { label: 'Games' }];
</script>

<template>
  <AppDetailPage>
    <template v-if="banner" #banner>
      <UAlert
        color="info"
        variant="soft"
        icon="i-lucide-eye-off"
        :title="$t('profile_visibility.private_profile_message')"
        :actions="[{ label: $t('profile_visibility.make_public'), color: 'info' }]"
      />
    </template>
    <template v-if="cover" #cover>
      <img :src="coverImage" alt="" class="w-full h-52 object-cover rounded-3xl" />
    </template>
    <template v-if="sidebar" #sidebar>
      <UserProfileCard :user="maya" :can-edit="false" />
    </template>
    <template v-if="navigation" #navigation>
      <UNavigationMenu color="neutral" variant="pill" :items="tabs" />
    </template>
    <UCard>
      <p class="text-muted">Pixel artist in training. Building a platformer about a lost otter.</p>
    </UCard>
  </AppDetailPage>
</template>
