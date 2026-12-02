<!-- @studio-id p4s80s1q9agjs1ak -->
<!-- @studio-state dpjv6pspd7nemrcq Seen by someone else -->
<!-- @studio-state jdre6bjtdj4e7heq Teaching and learning -->
<!-- @studio-state 07jcbr77np6x89qy Portfolio -->
<!-- @studio-state vt6tchsr3gv4d052 Credentials -->
<!-- @studio-state dt6cefdrks7faby7 Skills -->
<!-- @studio-state mkvgxt636zsct8m2 Badges -->
<script setup lang="ts">
import ProfilePage from '../_parts/ProfilePage.vue'

defineProps<{ viewer?: 'self' | 'public'; tab?: string }>()
</script>

<script lang="ts">
import { personaUser } from '../_parts/data'

// Inside the app's frame, signed in as this persona. Seen by someone else, the signed-in user is the sample learner.
// Each profile tab is a named state (App conventions, "Navigation and tabs").
export const system = { shell: true, user: personaUser('sofia'), sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } } }

export const states = [
  { title: 'Seen by someone else', props: { viewer: 'public' }, system: { user: 'learner' } },
  { title: 'Teaching and learning', props: { tab: 'teaching' } },
  { title: 'Portfolio', props: { tab: 'portfolio' } },
  { title: 'Credentials', props: { tab: 'credentials' } },
  { title: 'Skills', props: { tab: 'skills' } },
  { title: 'Badges', props: { tab: 'badges' } },
]
</script>

<template>
  <ProfilePage persona="sofia" :viewer="viewer ?? 'self'" :tab="tab ?? 'overview'" />
</template>
