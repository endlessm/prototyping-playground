<!-- @studio-id prfs59fttk0gbg2j -->
<!-- @studio-state 0757anpwwqx2k6qa Email · Before -->
<!-- @studio-state mgxaaqprz2y3yvdn Email · After -->
<!-- @studio-state edb5aedj2k86615y Email · After · Spanish -->
<!-- @studio-state x2k5dg82v70hsy6y On the phone · Before -->
<!-- @studio-state e4q0hj80hh5zekrv On the phone · After -->
<!-- @studio-state 499f83m9w6q9c3m3 On the phone · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import EmailFrame from './_parts/EmailFrame.vue'
import Notes from './_parts/Notes.vue'
import { AFTER, BEFORE, pick, SAMPLE, type L } from './_parts/copy'

// The verification link works only in the browser where sign-up started. After, the email says so, and the page the
// link opens on another device (often a phone) says what to do instead of showing a raw error.
const props = withDefaults(defineProps<{ screen?: 'email' | 'phone'; after?: boolean; lines?: string[] }>(), {
  screen: 'email',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const LINK = 'https://…/interaction/…/verify'
</script>

<script lang="ts">
const EMAIL = { screen: 'email', after: false, lines: ['Today: verify-otp.txt. Nothing says which device to use.'] }
const EMAIL_AFTER = { screen: 'email', after: true, lines: ['The email says to open the link on the device where sign-up started.'] }
const PHONE = {
  screen: 'phone',
  after: false,
  lines: ['Today, on another device: the link opens the account service’s error page with the raw error as its heading.'],
}
const PHONE_AFTER = {
  screen: 'phone',
  after: true,
  lines: ['On another device: says why the link didn’t work here and what to do.'],
}

export const states = [
  { title: 'Email · Before', props: EMAIL },
  { title: 'Email · After', props: EMAIL_AFTER },
  { title: 'Email · After · Spanish', props: EMAIL_AFTER, system: { locale: 'es' } },
  { title: 'On the phone · Before', props: PHONE },
  { title: 'On the phone · After', props: PHONE_AFTER },
  { title: 'On the phone · After · Spanish', props: PHONE_AFTER, system: { locale: 'es' } },
]
</script>

<template>
  <template v-if="props.screen === 'email'">
    <EmailFrame v-if="!after" :subject="BEFORE.verifyEmail.subject" :to="SAMPLE.email">
      <p>{{ BEFORE.verifyEmail.hi }}</p>
      <p v-for="l in BEFORE.verifyEmail.lines" :key="l">{{ l }}</p>
      <p class="font-heading text-3xl font-semibold tracking-widest text-highlighted">{{ SAMPLE.otp }}</p>
      <p>{{ BEFORE.verifyEmail.expires }}</p>
      <p>{{ BEFORE.verifyEmail.pageLabel }}<br /><ULink to="#" class="text-secondary">{{ LINK }}</ULink></p>
      <p class="text-sm text-muted">{{ BEFORE.verifyEmail.ignore }}</p>
      <p>Endless Studios</p>
    </EmailFrame>
    <EmailFrame v-else :subject="t(AFTER.verifyEmail.subject)" :to="SAMPLE.email">
      <p>{{ t(AFTER.verifyEmail.hi) }}</p>
      <p v-for="l in AFTER.verifyEmail.lines" :key="l.en">{{ t(l) }}</p>
      <p class="font-heading text-3xl font-semibold tracking-widest text-highlighted">{{ SAMPLE.otp }}</p>
      <p>{{ t(AFTER.verifyEmail.expires) }}</p>
      <p class="font-semibold">{{ t(AFTER.verifyEmail.device) }}</p>
      <div><UButton :label="t(AFTER.verifyEmail.pageLink)" /></div>
      <p class="text-sm text-muted">{{ t(AFTER.verifyEmail.ignore) }}</p>
      <p>Endless Studios</p>
    </EmailFrame>
  </template>

  <AccountFrame v-else>
    <AccountScreen v-if="!after" :heading="BEFORE.rawError" />
    <AccountScreen v-else :heading="t(AFTER.phone.heading)" :lines="[t(AFTER.phone.body)]">
      <UButton block size="lg" color="neutral" variant="outline" :label="t(AFTER.phone.startHere)" />
    </AccountScreen>
  </AccountFrame>
  <Notes view="verifyLink" :title="props.after ? 'After' : 'Before'" :lines="lines" />
</template>
