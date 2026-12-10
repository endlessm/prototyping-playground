<!-- @studio-id rn2n5yryqy1tt0ex -->
<!-- @studio-state dfxdc7q9xsw7y9ed Verify page · Before -->
<!-- @studio-state 53eaj10jt4rr3xq1 Verify page · After -->
<!-- @studio-state 42pvxwgq5q2qrbbq Verify page · After · Spanish -->
<!-- @studio-state jpmsj4ysd8yk407p Password reset · Before -->
<!-- @studio-state znv2n5v9523f5yfd Password reset · After -->
<!-- @studio-state znzj5nwmb79fay71 Password reset · After · Spanish -->
<!-- @studio-state x8cc2ref77q7bsdq Error page · Before -->
<!-- @studio-state yphwkc9ym2rd065j Error page · After -->
<!-- @studio-state seyvgec4veft1y8h Error page · After · Spanish -->
<!-- @studio-state exw1qmp9csb33qr2 Age check down · Before -->
<!-- @studio-state 5nke75nbmrbwpd23 Age check down · After -->
<!-- @studio-state a9rf0tqzay1m351z Age check down · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import HaveAccount from './_parts/HaveAccount.vue'
import Notes from './_parts/Notes.vue'
import key from './_parts/art/set-password.svg'
import house from './_parts/art/threadbare-blue-house.svg'
import { AFTER, BEFORE, pick, type L } from './_parts/copy'

// Four pages with no way forward or back. After gives each one: the verify page links to Start again and to log-in,
// reset success gets Log in, the error page gets a real heading and a way back, and the blocked profile step gets Try
// again.
type Screen = 'verify' | 'reset' | 'error' | 'blocked'
const props = withDefaults(defineProps<{ screen?: Screen; after?: boolean; lines?: string[] }>(), {
  screen: 'verify',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const code = ref<string[]>([])
</script>

<script lang="ts">
const VERIFY = { screen: 'verify', after: false, lines: ['Today: no way to change the email or go to log-in.'] }
const VERIFY_AFTER = {
  screen: 'verify',
  after: true,
  lines: ['The email is named, the expiry is shown, and two links lead out: Start again and Log in.'],
}
const RESET = { screen: 'reset', after: false, lines: ['Today: the page ends after its line.'] }
const RESET_AFTER = { screen: 'reset', after: true, lines: ['A Log in button.'] }
const ERROR = {
  screen: 'error',
  after: false,
  lines: ['Today: the error’s message is the heading. Here it’s an expired sign-up session (invalid_request).'],
}
const ERROR_AFTER = { screen: 'error', after: true, lines: ['A plain heading, what to do, and a way back to log-in.'] }
const BLOCKED = { screen: 'blocked', after: false, lines: ['Today: the age check can’t run, so the form is hidden and nothing else is offered.'] }
const BLOCKED_AFTER = { screen: 'blocked', after: true, lines: ['Says what happened and offers Try again.'] }

export const states = [
  { title: 'Verify page · Before', props: VERIFY },
  { title: 'Verify page · After', props: VERIFY_AFTER },
  { title: 'Verify page · After · Spanish', props: VERIFY_AFTER, system: { locale: 'es' } },
  { title: 'Password reset · Before', props: RESET },
  { title: 'Password reset · After', props: RESET_AFTER },
  { title: 'Password reset · After · Spanish', props: RESET_AFTER, system: { locale: 'es' } },
  { title: 'Error page · Before', props: ERROR },
  { title: 'Error page · After', props: ERROR_AFTER },
  { title: 'Error page · After · Spanish', props: ERROR_AFTER, system: { locale: 'es' } },
  { title: 'Age check down · Before', props: BLOCKED },
  { title: 'Age check down · After', props: BLOCKED_AFTER },
  { title: 'Age check down · After · Spanish', props: BLOCKED_AFTER, system: { locale: 'es' } },
]
</script>

<template>
  <AccountFrame>
    <!-- Verify page -->
    <template v-if="props.screen === 'verify'">
      <AccountScreen v-if="!after" :image="key" :heading="BEFORE.verify.heading" :lines="[BEFORE.verify.sent, BEFORE.verify.enter]">
        <UPinInput v-model="code" :length="6" placeholder="○" otp type="number" size="xl" class="justify-center" />
        <UButton block size="lg" :label="BEFORE.continue" />
        <UButton block size="lg" color="neutral" variant="ghost" :label="BEFORE.verify.resend" />
      </AccountScreen>
      <AccountScreen v-else :image="key" :heading="t(AFTER.verify.heading)" :lines="[t(AFTER.verify.sent), t(AFTER.verify.enter)]">
        <UPinInput v-model="code" :length="6" placeholder="○" otp type="number" size="xl" class="justify-center" />
        <UButton block size="lg" :label="t(AFTER.continue)" />
        <UButton block size="lg" color="neutral" variant="ghost" :label="t(AFTER.verify.resend)" />
        <template #footer>
          <span class="flex flex-col gap-2">
            <span>
              {{ t(AFTER.verify.wrongEmail) }}
              <ULink to="#" class="font-medium text-secondary">{{ t(AFTER.verify.startAgain) }}</ULink>{{ t(AFTER.verify.startAgainEnd) }}
            </span>
            <HaveAccount />
          </span>
        </template>
      </AccountScreen>
    </template>

    <!-- Password reset success -->
    <template v-else-if="props.screen === 'reset'">
      <AccountScreen v-if="!after" :heading="BEFORE.reset.title" :lines="[BEFORE.reset.subtitle]" />
      <AccountScreen v-else :heading="t(AFTER.reset.title)" :lines="[t(AFTER.reset.subtitle)]">
        <UButton block size="lg" :label="t(AFTER.logIn)" />
      </AccountScreen>
    </template>

    <!-- Generic error page -->
    <template v-else-if="props.screen === 'error'">
      <AccountScreen v-if="!after" :heading="BEFORE.rawError" />
      <AccountScreen v-else :heading="t(AFTER.error.heading)" :lines="[t(AFTER.error.body)]">
        <UButton block size="lg" :label="t(AFTER.error.button)" />
      </AccountScreen>
    </template>

    <!-- Profile step when the age check can't run -->
    <template v-else>
      <AccountScreen v-if="!after" :image="house" :heading="BEFORE.profile.title" :lines="[BEFORE.profile.subtitle]">
        <UAlert color="error" variant="subtle" :title="BEFORE.profile.blocked" />
      </AccountScreen>
      <AccountScreen v-else :image="house" :heading="t(AFTER.blocked.heading)" :lines="[t(AFTER.blocked.body)]">
        <UButton block size="lg" :label="t(AFTER.blocked.button)" />
      </AccountScreen>
    </template>
  </AccountFrame>
  <Notes view="deadEnds" :title="after ? 'After' : 'Before'" :lines="lines" />
</template>
