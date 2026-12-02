<!-- @studio-id 6jmpzv50ma7mzt7g -->
<!-- @studio-state 0q9zwtgx4q22bht8 Seen by someone else -->
<!-- @studio-state d102fas1ew0f96zt Mentoring -->
<!-- @studio-state r3aq84wzz1a09rvw Portfolio -->
<!-- @studio-state 8qhhcs0n27y0vgea Credentials -->
<!-- @studio-state 6s9zzwx8hk2tdrtz Skills -->
<!-- @studio-state 9s8k3fyv9925j8hh Badges -->
<!-- @studio-state fp02713vk6este9j Games -->
<script setup lang="ts">
import ProfilePage from '../_parts/ProfilePage.vue'

defineProps<{ viewer?: 'self' | 'public'; tab?: string }>()
</script>

<script lang="ts">
import { personaUser } from '../_parts/data'

// Inside the app's frame, signed in as this persona. Seen by someone else, the signed-in user is the sample learner.
// Each profile tab is a named state (App conventions, "Navigation and tabs").
export const system = { shell: true, user: personaUser('sarayasky'), sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } } }

export const states = [
  { title: 'Seen by someone else', props: { viewer: 'public' }, system: { user: 'learner' } },
  { title: 'Mentoring', props: { tab: 'mentoring' } },
  { title: 'Portfolio', props: { tab: 'portfolio' } },
  { title: 'Credentials', props: { tab: 'credentials' } },
  { title: 'Skills', props: { tab: 'skills' } },
  { title: 'Badges', props: { tab: 'badges' } },
  { title: 'Games', props: { tab: 'games' } },
]
</script>

<template>
  <ProfilePage persona="sarayasky" :viewer="viewer ?? 'self'" :tab="tab ?? 'overview'" />
</template>
