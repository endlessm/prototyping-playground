<script setup lang="ts">
import type { FormError } from '@nuxt/ui'
import { computed, reactive, ref, watch } from 'vue'
import { useIsPrototypeArtifact, usePrototypeNavigate } from '#studio/prototype'
import symbol from '~/assets/images/logo-endless.svg'
import { CODES, gameById, programById } from './data'
import { reloadKeepingSession, useOnboarding } from './useOnboarding'

// The wall (M1), in Airbnb's sign-up pattern (Mobbin flow b8cf322c, Joana, 15 Dec 2026): one compact dialog over the
// page, which stays visible behind a light dim, so the person sees what they were doing. The dialog changes in place:
// Log in or sign up (email, or Google), Confirm it's you (a code), Finish signing up (date of birth first, because it
// decides the username; then username and password), and a welcome that sends them back to what they were doing.
// Back is on the left of the header; closing is the X on the first step. Young learners get a username assigned;
// adults choose one. Real names aren't asked. A young learner joining an Endless-run cohort meets the one consent that
// can't wait (M2a, tier 4: the parent's verifiable consent before taking part). Every other consent waits.
// "Continue with Google" is Proposed: the account service doesn't offer it today.
const open = defineModel<boolean>('open', { required: true })
const navigate = usePrototypeNavigate()
const { s, finishSignUp } = useOnboarding()
// The views a commitment leads back to, and whether one is the view on screen. Then the page reloads, as the app does
// after its account service, so the app's frame shows the new account.
const HERE: Record<string, boolean> = {
  Home: useIsPrototypeArtifact('Home'),
  Cohort: useIsPrototypeArtifact('Cohort'),
  Game: useIsPrototypeArtifact('Game'),
  'Educator cohort': useIsPrototypeArtifact('Educator cohort'),
}

type Step = 'start' | 'code' | 'finish' | 'parent' | 'waiting' | 'welcome'
const step = ref<Step>('start')
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const YEARS = Array.from({ length: 70 }, (_, i) => String(2020 - i))
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1))
const NAMES = ['BrightFox482', 'CalmComet57', 'MossyLark310', 'SwiftOtter26']

const form = reactive({
  email: 'sofia@example.com',
  code: ['3', '8', '5', '2', '5', '0'],
  month: 'May',
  day: '14',
  year: '2001',
  assigned: NAMES[0]!,
  username: 'Sofia',
  password: '••••••••••',
  parentEmail: '',
})

// Today is Dec 2, 2026 in the prototype: only a birthday later in December hasn't come yet this year.
const age = computed(() => 2026 - Number(form.year) - (form.month === 'December' && Number(form.day) > 2 ? 1 : 0))
const youth = computed(() => age.value < 18)
const reroll = () => (form.assigned = NAMES[(NAMES.indexOf(form.assigned) + 1) % NAMES.length]!)

watch(open, (v) => {
  if (v) {
    step.value = 'start'
    form.parentEmail = ''
  }
})

/** What the person was doing when the wall came up, said back to them so they know they'll return to it. */
const context = computed(() => {
  const w = s.wall
  if (!w || w.kind === 'direct') return { line: 'Make games, play them and learn with other creators.', back: 'Next, we’ll show you where to start.' }
  if (w.kind === 'join') {
    const p = programById(w.programId)
    const c = p.cohorts.find((x) => x.id === w.cohortId)
    return { line: `Sign up to join ${p.name}, ${c?.label ?? 'cohort'}, starting ${c?.starts ?? 'soon'}.`, back: 'You’ll go straight to your cohort.' }
  }
  if (w.kind === 'code') return { line: `${CODES[w.code].org} invited you to ${CODES[w.code].cohort}.`, back: 'You’ll go straight to your cohort.' }
  if (w.kind === 'comment') return { line: `Sign up to comment on ${gameById(w.gameId).title}. Your comment is saved.`, back: 'You’ll go right back to your comment.' }
  if (w.kind === 'educator') return { line: `Sign up for ${programById(w.programId).name}.`, back: 'You’ll go straight to the training.' }
  return { line: 'Sign up to contribute.', back: 'You’ll go right back to the open tasks.' }
})

/** Only an Endless-run cohort needs consent before taking part. A partner already placed their learners. */
const needsVpc = computed(() => youth.value && s.wall?.kind === 'join')

const TITLE: Record<Step, string> = {
  start: 'Log in or sign up',
  code: 'Confirm it’s you',
  finish: 'Finish signing up',
  parent: 'Ask a parent or guardian',
  waiting: 'Almost there',
  welcome: 'You’re in',
}
const PREV: Partial<Record<Step, Step>> = { code: 'start', finish: 'code', parent: 'finish' }

function validate(): FormError[] {
  if (step.value === 'start' && !form.email.includes('@')) return [{ name: 'email', message: 'Enter a valid email address, like name@example.com.' }]
  if (step.value === 'finish' && age.value < 13) return [{ name: 'dob', message: 'You need to be 13 or older to sign up. You can still join through your school with a code.' }]
  if (step.value === 'finish' && !youth.value && !form.username.trim()) return [{ name: 'username', message: 'Choose a username.' }]
  if (step.value === 'parent' && !form.parentEmail.includes('@')) return [{ name: 'parentEmail', message: 'Enter your parent or guardian’s email address.' }]
  return []
}

function next() {
  if (step.value === 'start') step.value = 'code'
  else if (step.value === 'code') step.value = 'finish'
  else if (step.value === 'finish') step.value = needsVpc.value ? 'parent' : 'welcome'
  else if (step.value === 'parent') step.value = 'waiting'
}
function finish(consent: boolean) {
  const path = finishSignUp(youth.value ? 'youth' : 'adult', youth.value ? form.assigned : form.username, consent)
  open.value = false
  if (HERE[path]) reloadKeepingSession()
  else navigate(path)
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="TITLE[step]"
    :description="context.line"
    :close="false"
    :ui="{ overlay: 'bg-inverted/40', content: 'max-w-md', header: 'grid grid-cols-[2.25rem_1fr_2.25rem] items-center gap-2 px-4 sm:px-4', body: 'flex flex-col gap-5' }"
  >
    <template #header>
      <UButton v-if="PREV[step]" color="neutral" variant="ghost" icon="i-lucide-arrow-left" aria-label="Back" @click="step = PREV[step]!" />
      <UButton v-else-if="step !== 'waiting'" color="neutral" variant="ghost" icon="i-lucide-x" :aria-label="$t('close')" @click="step === 'welcome' ? finish(false) : (open = false)" />
      <span v-else />
      <h2 class="text-center text-base text-highlighted">{{ TITLE[step] }}</h2>
      <span />
    </template>

    <template #body>
      <!-- Log in or sign up. -->
      <template v-if="step === 'start'">
        <div class="flex flex-col gap-1">
          <h3 class="text-xl text-highlighted">Welcome to the Workshop</h3>
          <p class="text-sm text-muted">{{ context.line }}</p>
        </div>
        <UForm id="wall-start" :state="form" :validate="validate" :validate-on="[]" class="flex flex-col gap-3" @submit="next">
          <UFormField name="email" :label="$t('email')" help="We’ll send you a code to confirm it’s you.">
            <UInput v-model="form.email" type="email" autocomplete="email" size="lg" class="w-full" />
          </UFormField>
          <UButton type="submit" size="lg" block label="Continue" />
        </UForm>
        <USeparator label="or" />
        <UButton color="neutral" variant="outline" size="lg" block label="Continue with Google" @click="next">
          <template #leading>
            <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.55 10.55 0 0 0 12 1 11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
            </svg>
          </template>
        </UButton>
      </template>

      <!-- Confirm it's you. -->
      <template v-else-if="step === 'code'">
        <p class="text-sm text-default">Enter the code we sent to <span class="font-semibold text-highlighted">{{ form.email }}</span>.</p>
        <UPinInput v-model="form.code" :length="6" type="number" size="lg" otp aria-label="Six-digit code" />
        <p class="text-sm text-muted">Didn’t get it? <ULink as="button" class="text-secondary underline">Send a new code</ULink></p>
        <UButton size="lg" block label="Continue" @click="next" />
      </template>

      <!-- Finish signing up: date of birth first, because it decides the username. -->
      <UForm v-else-if="step === 'finish'" id="wall-finish" :state="form" :validate="validate" :validate-on="[]" class="flex flex-col gap-5" @submit="next">
        <UFormField name="dob" label="Date of birth" help="We ask so we can keep everyone safe. It’s never shown on your profile.">
          <div class="grid grid-cols-[1fr_5rem_6rem] gap-2">
            <USelect v-model="form.month" :items="MONTHS" aria-label="Month" />
            <USelect v-model="form.day" :items="DAYS" aria-label="Day" />
            <USelect v-model="form.year" :items="YEARS" aria-label="Year" />
          </div>
        </UFormField>
        <UCard variant="soft">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs text-muted"><span class="font-semibold text-highlighted">Prototype:</span> sign up as</span>
            <UButton size="xs" color="neutral" :variant="youth ? 'outline' : 'solid'" label="an adult" :aria-pressed="!youth" @click="form.year = '2001'" />
            <UButton size="xs" color="neutral" :variant="youth ? 'solid' : 'outline'" label="a 15-year-old" :aria-pressed="youth" @click="form.year = '2011'" />
          </div>
        </UCard>
        <UFormField v-if="youth" name="assigned" label="Your username" help="We picked one to keep you safe. You can make your own later, with a trusted adult’s OK.">
          <div class="flex items-center gap-2">
            <UInput :model-value="form.assigned" disabled class="flex-1" />
            <UButton color="neutral" variant="outline" icon="i-lucide-dices" label="New one" @click="reroll" />
          </div>
        </UFormField>
        <UFormField v-else name="username" :label="$t('username')" help="Other people see it. Don’t use your real name."><UInput v-model="form.username" class="w-full" /></UFormField>
        <UFormField name="password" :label="$t('password')"><UInput v-model="form.password" type="password" autocomplete="new-password" class="w-full" /></UFormField>
        <p class="text-xs text-muted">By selecting {{ needsVpc ? 'Continue' : 'Agree and continue' }}, you agree to the <ULink class="text-secondary underline">Terms of Use</ULink> and the <ULink class="text-secondary underline">Privacy Policy</ULink>.</p>
        <UButton type="submit" size="lg" block :label="needsVpc ? 'Continue' : 'Agree and continue'" />
      </UForm>

      <!-- M2a: a young learner joining an Endless-run cohort. The legal constraint: consent before taking part. -->
      <UForm v-else-if="step === 'parent'" id="wall-parent" :state="form" :validate="validate" :validate-on="[]" class="flex flex-col gap-5" @submit="next">
        <UAlert color="neutral" variant="soft" icon="i-lucide-shield" :ui="{ icon: 'text-kids' }" description="Your account is ready. To join a live cohort run by Endless, a parent or guardian needs to say yes. It takes them a minute." />
        <UFormField name="parentEmail" label="Parent or guardian’s email">
          <UInput v-model="form.parentEmail" type="email" placeholder="name@example.com" class="w-full" />
        </UFormField>
        <UButton type="submit" size="lg" block label="Send the request" />
      </UForm>

      <div v-else-if="step === 'waiting'" class="flex flex-col items-center gap-3 py-2 text-center">
        <span class="flex size-12 items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-mail-check" class="size-6 text-primary" /></span>
        <h3 class="text-xl text-highlighted">We emailed {{ form.parentEmail }}</h3>
        <p class="text-sm text-muted">Your place is held. As soon as they say yes, you’re in.</p>
        <UButton block size="lg" label="Prototype: parent says yes" icon="i-lucide-flask-conical" class="mt-2" @click="finish(true)" />
      </div>

      <!-- Welcome, then straight back to what they were doing. -->
      <div v-else class="flex flex-col items-center gap-3 py-2 text-center">
        <img :src="symbol" alt="" class="h-8 w-auto" />
        <h3 class="text-xl text-highlighted">Welcome to the Workshop!</h3>
        <p class="text-sm text-muted">{{ context.back }}</p>
        <UButton block size="lg" label="Continue" class="mt-2" @click="finish(false)" />
      </div>
    </template>
  </UModal>
</template>
