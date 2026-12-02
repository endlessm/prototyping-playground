<!-- @studio-id 339pnyrmemj4s9tv -->
<!-- @studio-state mzdb31q64mxxn3n2 Seen by someone else -->
<!-- @studio-state 5r9s1p4s8pctnyg9 Training credentials -->
<!-- @studio-state aedtgpx09pd5akq4 Teaching -->
<!-- @studio-state kx093p42j0jgp8g0 Skills -->
<!-- @studio-state ny40j98dhay2ggvw Badges -->
<!-- @studio-state mveyyrwszzd86y91 Games -->
<script setup lang="ts">
import ProfilePage from '../_parts/ProfilePage.vue'

defineProps<{ viewer?: 'self' | 'public'; tab?: string }>()
</script>

<script lang="ts">
import { personaUser } from '../_parts/data'

// Inside the app's frame, signed in as this persona. Seen by someone else, the signed-in user is the sample learner.
// Each profile tab is a named state (App conventions, "Navigation and tabs").
export const system = { shell: true, user: personaUser('sam'), sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } } }

export const states = [
  { title: 'Seen by someone else', props: { viewer: 'public' }, system: { user: 'learner' } },
  { title: 'Training credentials', props: { tab: 'credentials' } },
  { title: 'Teaching', props: { tab: 'teaching' } },
  { title: 'Skills', props: { tab: 'skills' } },
  { title: 'Badges', props: { tab: 'badges' } },
  { title: 'Games', props: { tab: 'games' } },
]
</script>

<template>
  <ProfilePage persona="sam" :viewer="viewer ?? 'self'" :tab="tab ?? 'overview'" />
</template>
