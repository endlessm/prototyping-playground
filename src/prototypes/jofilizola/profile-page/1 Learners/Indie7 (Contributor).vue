<!-- @studio-id 9p0rjxzzyex8a45a -->
<!-- @studio-state 14dx7mhav4jpa9xr Seen by someone else -->
<!-- @studio-state jxjfk1acze920w8b Portfolio -->
<!-- @studio-state aec99hbnz041yyjm Games and roles -->
<!-- @studio-state 8mbwwvqaxbhfcpfz Credentials -->
<!-- @studio-state bw6381mnpxhefwe0 Skills -->
<!-- @studio-state y1eey0sjyhjvc5tz Badges -->
<script setup lang="ts">
import ProfilePage from '../_parts/ProfilePage.vue'

defineProps<{ viewer?: 'self' | 'public'; tab?: string }>()
</script>

<script lang="ts">
import { personaUser } from '../_parts/data'

// Inside the app's frame, signed in as this persona. Seen by someone else, the signed-in user is the sample learner.
// Each profile tab is a named state (App conventions, "Navigation and tabs").
export const system = { shell: true, user: personaUser('indie7'), sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } } }

export const states = [
  { title: 'Seen by someone else', props: { viewer: 'public' }, system: { user: 'learner' } },
  { title: 'Portfolio', props: { tab: 'portfolio' } },
  { title: 'Games and roles', props: { tab: 'games' } },
  { title: 'Credentials', props: { tab: 'credentials' } },
  { title: 'Skills', props: { tab: 'skills' } },
  { title: 'Badges', props: { tab: 'badges' } },
]
</script>

<template>
  <ProfilePage persona="indie7" :viewer="viewer ?? 'self'" :tab="tab ?? 'overview'" />
</template>
