<!-- @studio-id rzs889jmpzx4w5fn -->
<!-- @studio-state 87aac9cxaj3s77qt User disabled · Before -->
<!-- @studio-state qr2xmgc73t8a7sf9 User disabled · After -->
<!-- @studio-state ghvevg8qrc5hran5 User disabled · After · Spanish -->
<!-- @studio-state qea3wzg5yn8q699c End-User aborted interaction · Before -->
<!-- @studio-state kjmhh02fvq67dbdb End-User aborted interaction · After -->
<!-- @studio-state 8r1z8nd01hn6qhqh End-User aborted interaction · After · Spanish -->
<!-- @studio-state d7tsbqbgnwrmq00z Invalid date · Before -->
<!-- @studio-state g2z8593p3ttd4zxv Invalid date · After -->
<!-- @studio-state 2z0qbfx5ytsnzknr Invalid date · After · Spanish -->
<!-- @studio-state 158m6wdcy6m0p6ch Invalid input · Before -->
<!-- @studio-state wzckmaxyfyr87na2 Invalid input · After -->
<!-- @studio-state 191mdpcyzjq6m670 Invalid input · After · Spanish -->
<!-- @studio-state mq9bq3aq4m4tqmkk OTP must be exactly 6 digits · Before -->
<!-- @studio-state mayw03c62rvk2s6q OTP must be exactly 6 digits · After -->
<!-- @studio-state wtbakbtfffyf7p6k OTP must be exactly 6 digits · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import AppError from './_parts/AppError.vue'
import Notes from './_parts/Notes.vue'
import house from './_parts/art/threadbare-blue-house.svg'
import key from './_parts/art/set-password.svg'
import { AFTER, BEFORE, pick, SAMPLE, type L } from './_parts/copy'

// Five messages written for developers that reach the screen. Each Before is the page where it shows today; each After
// is the same page with plain copy.
type Case = 'disabled' | 'aborted' | 'date' | 'input' | 'otp'
const props = withDefaults(defineProps<{ case?: Case; after?: boolean; lines?: string[] }>(), {
  case: 'disabled',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const dob = ref('')
const code = ref(['4', '8', '2', '9'])
const names = reactive({ first: 'Ana ★', last: 'García' })
</script>

<script lang="ts">
const DIS = { case: 'disabled', after: false, lines: ['Today: a turned-off account at log-in. The app’s error page shows User disabled.'] }
const DIS_A = { case: 'disabled', after: true, lines: ['Turned-off account: what happened and who to ask.'] }
const ABO = { case: 'aborted', after: false, lines: ['Today: someone cancels log-in. The app’s error page shows End-User aborted interaction.'] }
const ABO_A = { case: 'aborted', after: true, lines: ['Cancelled log-in: not an error, just a way back in.'] }
const DATE = { case: 'date', after: false, lines: ['Today: Continue with an incomplete date of birth.'] }
const DATE_A = { case: 'date', after: true, lines: ['Incomplete date: the message sits on the field and says what’s missing.'] }
const INPUT = { case: 'input', after: false, lines: ['Today: a value a field doesn’t accept (here, a symbol in a name) shows Invalid input.'] }
const INPUT_A = { case: 'input', after: true, lines: ['The message sits on the field and says what it accepts.'] }
const OTP = { case: 'otp', after: false, lines: ['Today: the verify page with 4 of 6 digits.'] }
const OTP_A = { case: 'otp', after: true, lines: ['Missing digits: says how many the code has.'] }

export const states = [
  { title: 'User disabled · Before', props: DIS },
  { title: 'User disabled · After', props: DIS_A },
  { title: 'User disabled · After · Spanish', props: DIS_A, system: { locale: 'es' } },
  { title: 'End-User aborted interaction · Before', props: ABO },
  { title: 'End-User aborted interaction · After', props: ABO_A },
  { title: 'End-User aborted interaction · After · Spanish', props: ABO_A, system: { locale: 'es' } },
  { title: 'Invalid date · Before', props: DATE },
  { title: 'Invalid date · After', props: DATE_A },
  { title: 'Invalid date · After · Spanish', props: DATE_A, system: { locale: 'es' } },
  { title: 'Invalid input · Before', props: INPUT },
  { title: 'Invalid input · After', props: INPUT_A },
  { title: 'Invalid input · After · Spanish', props: INPUT_A, system: { locale: 'es' } },
  { title: 'OTP must be exactly 6 digits · Before', props: OTP },
  { title: 'OTP must be exactly 6 digits · After', props: OTP_A },
  { title: 'OTP must be exactly 6 digits · After · Spanish', props: OTP_A, system: { locale: 'es' } },
]
</script>

<template>
  <!-- Log-in errors, on the app's callback page -->
  <template v-if="props.case === 'disabled' || props.case === 'aborted'">
    <AppError
      v-if="!after"
      :heading="BEFORE.callback.failed"
      :message="props.case === 'disabled' ? BEFORE.callback.disabled : BEFORE.callback.aborted"
      :button="BEFORE.callback.tryAgain"
    />
    <AppError
      v-else-if="props.case === 'disabled'"
      :heading="t(AFTER.disabled.heading)"
      :message="t(AFTER.disabled.body)"
      :button="t(AFTER.error.button)"
    />
    <AppError v-else :heading="t(AFTER.aborted.heading)" :message="t(AFTER.aborted.body)" :button="t(AFTER.logIn)" />
  </template>

  <AccountFrame v-else>
    <!-- Date of birth -->
    <template v-if="props.case === 'date'">
      <AccountScreen v-if="!after" :image="house" :heading="BEFORE.age.heading" :lines="[BEFORE.age.intro, BEFORE.age.desc]">
        <UAlert color="error" variant="subtle" :title="BEFORE.invalidDate" />
        <UFormField :label="BEFORE.age.dobLabel" name="birthday">
          <UInput v-model="dob" type="date" icon="i-lucide-calendar" class="w-full" />
        </UFormField>
        <UButton block size="lg" :label="BEFORE.continue" />
      </AccountScreen>
      <AccountScreen v-else :image="house" :heading="t(AFTER.age.heading)" :lines="[t(AFTER.age.desc)]">
        <UFormField :label="t(AFTER.age.dobLabel)" name="birthday" :error="t(AFTER.age.invalidDate)">
          <UInput v-model="dob" type="date" icon="i-lucide-calendar" class="w-full" />
        </UFormField>
        <UButton block size="lg" :label="t(AFTER.continue)" />
      </AccountScreen>
    </template>

    <!-- Profile names -->
    <template v-else-if="props.case === 'input'">
      <AccountScreen v-if="!after" :image="house" :heading="BEFORE.profile.title" :lines="[BEFORE.profile.subtitle]">
        <UAlert color="error" variant="subtle" :title="BEFORE.invalidInput" />
        <div class="flex gap-2">
          <UInput :model-value="SAMPLE.base" icon="i-lucide-user" class="flex-1" />
          <UButton color="neutral" variant="outline" icon="i-lucide-refresh-cw" :label="BEFORE.profile.generate" />
        </div>
        <UInput v-model="names.first" :placeholder="BEFORE.profile.first" class="w-full" />
        <UInput v-model="names.last" :placeholder="BEFORE.profile.last" class="w-full" />
        <UButton block size="lg" :label="BEFORE.continue" />
      </AccountScreen>
      <AccountScreen v-else :image="house" :heading="t(AFTER.profile.title)" :lines="[t(AFTER.profile.subtitle)]">
        <UFormField :label="t(AFTER.profile.username)" name="username" :help="t(AFTER.profile.usernameHint)">
          <div class="flex gap-2">
            <UInput :model-value="SAMPLE.username" icon="i-lucide-user" class="flex-1" />
            <UButton color="neutral" variant="outline" icon="i-lucide-refresh-cw" :label="t(AFTER.profile.getAnother)" />
          </div>
        </UFormField>
        <UFormField :label="t(AFTER.profile.first)" name="first" :error="t(AFTER.profile.invalidInput)">
          <UInput v-model="names.first" class="w-full" />
        </UFormField>
        <UFormField :label="t(AFTER.profile.last)" name="last">
          <UInput v-model="names.last" class="w-full" />
        </UFormField>
        <UButton block size="lg" :label="t(AFTER.continue)" />
      </AccountScreen>
    </template>

    <!-- Verify page -->
    <template v-else>
      <AccountScreen v-if="!after" :image="key" :heading="BEFORE.verify.heading" :lines="[BEFORE.verify.sent, BEFORE.verify.enter]">
        <div class="flex flex-col items-center gap-2">
          <UPinInput v-model="code" :length="6" placeholder="○" otp type="number" size="xl" highlight color="error" />
          <p class="text-sm text-error">{{ BEFORE.verify.otpLength }}</p>
        </div>
        <UButton block size="lg" :label="BEFORE.continue" />
        <UButton block size="lg" color="neutral" variant="ghost" :label="BEFORE.verify.resend" />
      </AccountScreen>
      <AccountScreen v-else :image="key" :heading="t(AFTER.verify.heading)" :lines="[t(AFTER.verify.sent), t(AFTER.verify.enter)]">
        <div class="flex flex-col items-center gap-2">
          <UPinInput v-model="code" :length="6" placeholder="○" otp type="number" size="xl" highlight color="error" />
          <p class="text-sm text-error">{{ t(AFTER.verify.otpLength) }}</p>
        </div>
        <UButton block size="lg" :label="t(AFTER.continue)" />
        <UButton block size="lg" color="neutral" variant="ghost" :label="t(AFTER.verify.resend)" />
      </AccountScreen>
    </template>
  </AccountFrame>
  <Notes view="devText" :title="props.after ? 'After' : 'Before'" :lines="lines" />
</template>
