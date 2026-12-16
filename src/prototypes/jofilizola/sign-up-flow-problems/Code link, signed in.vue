<!-- @studio-id vxyezj9p6pyx1184 -->
<!-- @studio-state hcmzv1q2vzj85qqx 1 · The code worked -->
<!-- @studio-state a08jzxkn8vzn2nmj 2 · The code didn’t work -->
<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// Someone already logged in opens a link with an access code.
defineProps<{ step?: string }>()
</script>

<script lang="ts">
const BELL = { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } }

export const states = [
  { title: "1 · The code worked", props: { step: 'joined' }, system: { shell: true, sample: BELL } },
  { title: "2 · The code didn’t work", props: { step: 'failed' }, system: { shell: true, sample: BELL } },
]
</script>

<template>
  <Flow flow="codeSignedIn" :step="step" />
</template>
