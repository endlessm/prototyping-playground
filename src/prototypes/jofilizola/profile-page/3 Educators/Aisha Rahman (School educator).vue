<!-- @studio-id bp83s2afg14zzth6 -->
<!-- @studio-state c87esxrva533370s Seen by someone else -->
<!-- @studio-state wsdhfcn9dyn9ba0t Training credentials -->
<!-- @studio-state 2yytnf38adxm45ht Teaching -->
<!-- @studio-state t1d203mfwteb8zwv Skills -->
<script setup lang="ts">
import ProfilePage from '../_parts/ProfilePage.vue'

defineProps<{ viewer?: 'self' | 'public'; tab?: string }>()
</script>

<script lang="ts">
import { personaUser } from '../_parts/data'

// Inside the app's frame, signed in as this persona. Seen by someone else, the signed-in user is the sample learner.
// Each profile tab is a named state (App conventions, "Navigation and tabs").
export const system = { shell: true, user: personaUser('aisha'), sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } } }

export const states = [
  { title: 'Seen by someone else', props: { viewer: 'public' }, system: { user: 'learner' } },
  { title: 'Training credentials', props: { tab: 'credentials' } },
  { title: 'Teaching', props: { tab: 'teaching' } },
  { title: 'Skills', props: { tab: 'skills' } },
]
</script>

<template>
  <ProfilePage persona="aisha" :viewer="viewer ?? 'self'" :tab="tab ?? 'overview'" />
</template>
