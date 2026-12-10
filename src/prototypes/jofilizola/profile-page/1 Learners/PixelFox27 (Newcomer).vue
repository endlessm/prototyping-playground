<!-- @studio-id wbxvrzxpseb2qa36 -->
<!-- @studio-state 218s7fafb6kmdyjw Seen by someone else -->
<!-- @studio-state te6dhb3cw66sy0nt Portfolio, private to the cohort -->
<!-- @studio-state fcz8xdjrxtmrccy5 Credentials -->
<!-- @studio-state sr3rd7318vcckf6j Skills -->
<!-- @studio-state 64ajgfe7xbqrfny2 Badges -->
<!-- @studio-state qdbwbg7bhdqck2n6 Games -->
<script setup lang="ts">
import ProfilePage from '../_parts/ProfilePage.vue'

defineProps<{ viewer?: 'self' | 'public'; tab?: string }>()
</script>

<script lang="ts">
import { personaUser } from '../_parts/data'

// Inside the app's frame, signed in as this persona. Seen by someone else, the signed-in user is the sample learner.
// Each profile tab is a named state (App conventions, "Navigation and tabs").
export const system = { shell: true, user: personaUser('pixelfox'), sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } } }

export const states = [
  { title: 'Seen by someone else', props: { viewer: 'public' }, system: { user: 'learner' } },
  { title: 'Portfolio, private to the cohort', props: { tab: 'portfolio' } },
  { title: 'Credentials', props: { tab: 'credentials' } },
  { title: 'Skills', props: { tab: 'skills' } },
  { title: 'Badges', props: { tab: 'badges' } },
  { title: 'Games', props: { tab: 'games' } },
]
</script>

<template>
  <ProfilePage persona="pixelfox" :viewer="viewer ?? 'self'" :tab="tab ?? 'overview'" />
</template>
