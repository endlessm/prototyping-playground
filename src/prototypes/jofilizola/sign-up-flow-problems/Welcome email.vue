<!-- @studio-id zh5ky4na9tre2zrm -->
<!-- @studio-state nybdnv7r6b8pfnxh Before -->
<!-- @studio-state vpwn03w4dw1qnk7d After -->
<!-- @studio-state jgaxfba9z32yjqsw After · Spanish -->
<script setup lang="ts">
import EmailFrame from './_parts/EmailFrame.vue'
import Notes from './_parts/Notes.vue'
import { AFTER, BEFORE, pick, SAMPLE, type L } from './_parts/copy'

// The welcome email reaches people who are already logged in. After drops "sign in", gives the final username and
// says "the Workshop" instead of "the platform".
const props = withDefaults(defineProps<{ after?: boolean; lines?: string[] }>(), { after: false, lines: () => [] })
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const LINK = 'https://…/login'
</script>

<script lang="ts">
const BEF = { after: false, lines: ['Today: signup-welcome.txt, sent after email sign-up, when the person is already logged in.'] }
const AFT = { after: true, lines: ['Names the final username and how to log in next time; says the Workshop, not the platform.'] }

export const states = [
  { title: 'Before', props: BEF },
  { title: 'After', props: AFT },
  { title: 'After · Spanish', props: AFT, system: { locale: 'es' } },
]
</script>

<template>
  <EmailFrame v-if="!props.after" :subject="BEFORE.welcomeEmail.subject" :to="SAMPLE.email">
    <p>{{ BEFORE.welcomeEmail.hi }}</p>
    <p v-for="l in BEFORE.welcomeEmail.lines" :key="l">{{ l }}</p>
    <p><ULink to="#" class="text-secondary">{{ LINK }}</ULink></p>
    <p class="text-sm text-muted">{{ BEFORE.welcomeEmail.ignore }}</p>
    <p>Endless Studios</p>
  </EmailFrame>
  <EmailFrame v-else :subject="t(AFTER.welcomeEmail.subject)" :to="SAMPLE.email">
    <p>{{ t(AFTER.welcomeEmail.hi) }}</p>
    <p>{{ t(AFTER.welcomeEmail.ready) }} {{ t(AFTER.welcomeEmail.username) }}</p>
    <p>{{ t(AFTER.welcomeEmail.workshop) }}</p>
    <p>{{ t(AFTER.welcomeEmail.next) }}<br /><ULink to="#" class="text-secondary">{{ LINK }}</ULink></p>
    <p class="text-sm text-muted">{{ t(AFTER.welcomeEmail.ignore) }}</p>
    <p>Endless Studios</p>
  </EmailFrame>
  <Notes view="welcomeEmail" :title="props.after ? 'After' : 'Before'" :lines="lines" />
</template>
