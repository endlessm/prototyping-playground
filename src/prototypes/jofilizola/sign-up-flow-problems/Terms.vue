<!-- @studio-id 14p25pgsvja12nsc -->
<!-- @studio-state 4za3bzw37qrpmwgh Before -->
<!-- @studio-state abs8x9kebxkxdhsg Sign-up · After -->
<!-- @studio-state b3533tkc623wvssn Sign-up · After · Spanish -->
<!-- @studio-state rjxev7zgxpj5dktr Log-in · After -->
<!-- @studio-state 8pex3vnt7ekx53ae Log-in · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import Notes from './_parts/Notes.vue'
import tower from './_parts/art/threadbare-terms-tower.svg'
import { AFTER, BEFORE, pick, type L } from './_parts/copy'

// The terms step. One string serves sign-up and the log-in prompt today, so sign-up says "continue signing in". After
// gives each flow its own line and adds a privacy policy link. Minors accepting alone stays an open legal question.
const props = withDefaults(defineProps<{ flow?: 'signup' | 'login'; after?: boolean; lines?: string[] }>(), {
  flow: 'signup',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const accepted = ref(false)
const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))
const TERMS = 'https://about.endlessstudios.com/terms'
</script>

<script lang="ts">
const BEF = {
  flow: 'signup',
  after: false,
  lines: ['Today, sign-up: the line says signing in, and there is no privacy policy link. The log-in prompt is the same page.'],
}
const SIGNUP = { flow: 'signup', after: true, lines: ['Sign-up: the line names creating an account; a privacy policy line under the checkbox.'] }
const LOGIN = {
  flow: 'login',
  after: true,
  lines: ['Log-in, after the terms change: the line says keep using; the privacy policy line stays.'],
}

export const states = [
  { title: 'Before', props: BEF },
  { title: 'Sign-up · After', props: SIGNUP },
  { title: 'Sign-up · After · Spanish', props: SIGNUP, system: { locale: 'es' } },
  { title: 'Log-in · After', props: LOGIN },
  { title: 'Log-in · After · Spanish', props: LOGIN, system: { locale: 'es' } },
]
</script>

<template>
  <AccountFrame>
    <AccountScreen v-if="!props.after" :image="tower" :heading="BEFORE.terms.heading" :lines="[BEFORE.terms.subtitle]">
      <UCheckbox v-model="accepted">
        <template #label>
          {{ BEFORE.terms.checkbox[0] }}<ULink :to="TERMS" target="_blank" class="text-secondary">{{ BEFORE.terms.checkbox[1] }}</ULink>{{ BEFORE.terms.checkbox[2] }}
        </template>
      </UCheckbox>
      <div class="flex gap-3">
        <UButton size="lg" color="neutral" variant="outline" :label="BEFORE.back" />
        <UButton size="lg" class="flex-1 justify-center" :label="BEFORE.continue" />
      </div>
    </AccountScreen>

    <AccountScreen
      v-else
      :image="tower"
      :heading="t(AFTER.terms.heading)"
      :lines="[t(props.flow === 'signup' ? AFTER.terms.signupSubtitle : AFTER.terms.loginSubtitle)]"
    >
      <UCheckbox v-model="accepted">
        <template #label>
          {{ AFTER.terms.checkbox[lang][0] }}<ULink :to="TERMS" target="_blank" class="text-secondary">{{ AFTER.terms.checkbox[lang][1] }}</ULink>{{ AFTER.terms.checkbox[lang][2] }}
        </template>
      </UCheckbox>
      <p class="text-sm text-muted">
        {{ AFTER.terms.privacy[lang][0] }}<ULink to="#" class="text-secondary">{{ AFTER.terms.privacy[lang][1] }}</ULink>{{ AFTER.terms.privacy[lang][2] }}
      </p>
      <div class="flex gap-3">
        <UButton v-if="props.flow === 'signup'" size="lg" color="neutral" variant="outline" :label="t(AFTER.back)" />
        <UButton size="lg" class="flex-1 justify-center" :label="t(AFTER.continue)" />
      </div>
    </AccountScreen>
  </AccountFrame>
  <Notes view="terms" :title="props.after ? 'After' : 'Before'" :lines="lines" />
</template>
