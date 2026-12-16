<!-- @studio-id 4d53ph7gyf6gc9ag -->
<!-- @studio-state 0g8w1e1ax4m0twps 1 · Enter a code -->
<!-- @studio-state 1yrytmwmbw2xnv4w 2 · Log in -->
<!-- @studio-state 19nxsd5vbsk9n9dm 3 · Joined -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone who isn’t logged in has an access code. They enter it, log in, and join.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
const BELL = { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } }

export const states = [
  { title: "1 · Enter a code", props: { step: 'home' }, system: { shell: true, user: null } },
  { title: "2 · Log in", props: { step: 'login' } },
  { title: "3 · Joined", props: { step: 'joined' }, system: { shell: true, sample: BELL } },
]
</script>

<template>
  <Flow flow="codeSignedOut" :step="step" />
</template>
