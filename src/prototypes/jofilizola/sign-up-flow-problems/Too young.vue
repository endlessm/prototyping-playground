<!-- @studio-id zevsad7cvegq4kaj -->
<!-- @studio-state fr0sqq232mj86wnt Sign-up · Before -->
<!-- @studio-state pf1qtace0wmbxc4c Sign-up · After -->
<!-- @studio-state 50dgv1a5t6e4btd7 Sign-up · After · Spanish -->
<!-- @studio-state ehma28eg8gtjqhyg Log-in · Before -->
<!-- @studio-state jq7z1d04qae45ne5 Log-in · After -->
<!-- @studio-state 4bpms10r89rghh5a Log-in · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import Notes from './_parts/Notes.vue'
import cat from './_parts/art/age-restricted-cat.svg'
import { AFTER, BEFORE, pick, type L } from './_parts/copy'

// Someone under the age limit where they live. Sign-up shows the cat page; log-in today shows an error line on the
// birthday prompt. After, both show the same page, without the false "teens and adults" claim.
const props = withDefaults(defineProps<{ flow?: 'signup' | 'login'; after?: boolean; lines?: string[] }>(), {
  flow: 'signup',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const dob = ref('2013-05-02')
</script>

<script lang="ts">
const SIGNUP = { flow: 'signup', after: false, lines: ['Today: sign-up, under the age limit.'] }
const SIGNUP_AFTER = { flow: 'signup', after: true, lines: ['Sign-up, under the age limit: says why, without naming an age.'] }
const LOGIN = {
  flow: 'login',
  after: false,
  lines: ['Today: log-in, for an account with no date of birth yet. The date entered is under the limit.'],
}
const LOGIN_AFTER = { flow: 'login', after: true, lines: ['Log-in, under the limit: the same page as sign-up, with its own heading.'] }

export const states = [
  { title: 'Sign-up · Before', props: SIGNUP },
  { title: 'Sign-up · After', props: SIGNUP_AFTER },
  { title: 'Sign-up · After · Spanish', props: SIGNUP_AFTER, system: { locale: 'es' } },
  { title: 'Log-in · Before', props: LOGIN },
  { title: 'Log-in · After', props: LOGIN_AFTER },
  { title: 'Log-in · After · Spanish', props: LOGIN_AFTER, system: { locale: 'es' } },
]
</script>

<template>
  <AccountFrame>
    <AccountScreen v-if="!after && props.flow === 'signup'" :image="cat">
      <div class="flex flex-col items-center gap-2 text-center">
        <p class="font-heading text-3xl font-semibold text-highlighted">{{ BEFORE.tooYoung.heading1 }}</p>
        <p class="font-heading text-xl font-semibold text-highlighted">{{ BEFORE.tooYoung.heading2 }}</p>
        <p class="text-sm text-muted">{{ BEFORE.tooYoung.subtitle }}</p>
        <p class="text-sm text-muted">{{ BEFORE.tooYoung.subtitle2 }}</p>
      </div>
      <UButton block size="lg" :label="BEFORE.tooYoung.guest" />
    </AccountScreen>

    <AccountScreen
      v-else-if="!after"
      :heading="BEFORE.birthday.heading"
      :lines="[BEFORE.birthday.subtitle]"
    >
      <UAlert color="error" variant="subtle" :title="BEFORE.birthday.tooYoung" />
      <UFormField :label="BEFORE.birthday.label" name="birthday">
        <UInput v-model="dob" type="date" icon="i-lucide-calendar" class="w-full" />
      </UFormField>
      <UButton block size="lg" :label="BEFORE.continue" />
    </AccountScreen>

    <AccountScreen
      v-else
      :image="cat"
      :heading="t(props.flow === 'signup' ? AFTER.tooYoung.signupHeading : AFTER.tooYoung.loginHeading)"
      :lines="[t(AFTER.tooYoung.why), t(AFTER.tooYoung.still)]"
    >
      <UButton block size="lg" :label="t(AFTER.tooYoung.guest)" />
    </AccountScreen>
  </AccountFrame>
  <Notes view="tooYoung" :title="after ? 'After' : 'Before'" :lines="lines" />
</template>
