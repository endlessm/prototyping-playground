<!-- @studio-id met7wwtmrf2xq12t -->
<!-- @studio-state bsa6qxnz5xg1qwh9 Seen by someone else -->
<!-- @studio-state aj1bd03z25j21m7y Credentials, one requested -->
<!-- @studio-state y508cc7y1qnkwm60 Games and roles -->
<!-- @studio-state kwnt6r72rsx8vz39 Badges -->
<!-- @studio-state gvj1acbsx8wwkgaz Portfolio -->
<!-- @studio-state mht0vtfbyz5yadrh Skills -->
<script setup lang="ts">
import ProfilePage from '../_parts/ProfilePage.vue'

defineProps<{ viewer?: 'self' | 'public'; tab?: string }>()
</script>

<script lang="ts">
import { personaUser } from '../_parts/data'

// Inside the app's frame, signed in as this persona. Seen by someone else, the signed-in user is the sample learner.
// Each profile tab is a named state (App conventions, "Navigation and tabs").
export const system = { shell: true, user: personaUser('crafter7'), sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } } }

export const states = [
  { title: 'Seen by someone else', props: { viewer: 'public' }, system: { user: 'learner' } },
  { title: 'Credentials, one requested', props: { tab: 'credentials' } },
  { title: 'Games and roles', props: { tab: 'games' } },
  { title: 'Badges', props: { tab: 'badges' } },
  { title: 'Portfolio', props: { tab: 'portfolio' } },
  { title: 'Skills', props: { tab: 'skills' } },
]
</script>

<template>
  <ProfilePage persona="crafter7" :viewer="viewer ?? 'self'" :tab="tab ?? 'overview'" />
</template>
