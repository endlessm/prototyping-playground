<script setup lang="ts">
import type { FormError } from '@nuxt/ui'
import { computed, reactive, ref, watch } from 'vue'
import { useIsPrototypeArtifact, usePrototypeNavigate } from '#studio/prototype'
import { CODES, gameById, programById } from './data'
import { reloadKeepingSession, useOnboarding } from './useOnboarding'

// The wall (M1): a commitment action raises it over the page the person is on, so the page and what they were doing
// stay right behind it. Date of birth comes first, then email and password. Young learners get a username assigned;
// adults choose one. Real names aren't asked. A young learner joining an Endless-run cohort meets the one consent that
// can't wait (M2a, tier 4: the parent's verifiable consent before taking part). Every other consent waits for the
// boundary. When it's done, the person goes straight back to the action that raised the wall.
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

type Step = 'dob' | 'account' | 'parent' | 'waiting'
const step = ref<Step>('dob')
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const YEARS = Array.from({ length: 70 }, (_, i) => String(2020 - i))
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1))
const NAMES = ['BrightFox482', 'CalmComet57', 'MossyLark310', 'SwiftOtter26']

const form = reactive({
  month: 'May',
  day: '14',
  year: '2001',
  assigned: NAMES[0]!,
  username: 'Sofia',
  email: 'sofia@example.com',
  password: '••••••••••',
  parentEmail: '',
})

// Today is Dec 2, 2026 in the prototype: only a birthday later in December hasn't come yet this year.
const age = computed(() => 2026 - Number(form.year) - (form.month === 'December' && Number(form.day) > 2 ? 1 : 0))
const youth = computed(() => age.value < 18)
const reroll = () => (form.assigned = NAMES[(NAMES.indexOf(form.assigned) + 1) % NAMES.length]!)

watch(open, (v) => {
  if (v) {
    step.value = 'dob'
    form.parentEmail = ''
  }
})

/** What the person was doing when the wall came up, said back to them so they know they'll return to it. */
const context = computed(() => {
  const w = s.wall
  if (!w || w.kind === 'direct') return { title: 'Join Endless Studio', line: 'Make games, play them and learn with other creators.' }
  if (w.kind === 'join') {
    const p = programById(w.programId)
    const c = p.cohorts.find((x) => x.id === w.cohortId)
    return { title: `Sign up to join ${p.name}`, line: `${c?.label ?? 'Cohort'} · starts ${c?.starts ?? 'soon'}. You’ll go straight to your cohort.` }
  }
  if (w.kind === 'code') return { title: `Join ${CODES[w.code].cohort}`, line: `${CODES[w.code].org} invited you. You’ll go straight to your cohort.` }
  if (w.kind === 'comment') return { title: `Sign up to comment on ${gameById(w.gameId).title}`, line: 'Your comment is saved. You’ll come right back to it.' }
  if (w.kind === 'educator') return { title: `Sign up for ${programById(w.programId).name}`, line: 'You’ll go straight to the training.' }
  return { title: 'Sign up to contribute', line: 'You’ll come right back to the contribution tasks.' }
})

/** Only an Endless-run cohort needs consent before taking part. A partner already placed their learners. */
const needsVpc = computed(() => youth.value && s.wall?.kind === 'join')

function validate(): FormError[] {
  if (step.value === 'dob' && age.value < 13) return [{ name: 'dob', message: 'Endless Studio is for ages 13 and up, or through your school with a join code.' }]
  if (step.value === 'account' && !youth.value && !form.username.trim()) return [{ name: 'username', message: 'Choose a username.' }]
  if (step.value === 'account' && !form.email.includes('@')) return [{ name: 'email', message: 'Enter your email address.' }]
  if (step.value === 'parent' && !form.parentEmail.includes('@')) return [{ name: 'parentEmail', message: 'Enter your parent or guardian’s email address.' }]
  return []
}

function next() {
  if (step.value === 'dob') step.value = 'account'
  else if (step.value === 'account' && needsVpc.value) step.value = 'parent'
  else if (step.value === 'parent') step.value = 'waiting'
  else finish(false)
}
function back() {
  if (step.value === 'account') step.value = 'dob'
  else if (step.value === 'parent') step.value = 'account'
  else open.value = false
}
function finish(consent: boolean) {
  const path = finishSignUp(youth.value ? 'youth' : 'adult', youth.value ? form.assigned : form.username, consent)
  open.value = false
  if (HERE[path]) reloadKeepingSession()
  else navigate(path)
}

const submitLabel = computed(() => {
  if (step.value === 'dob') return 'Continue'
  if (step.value === 'account') return needsVpc.value ? 'Continue' : 'Create account'
  return 'Ask my parent'
})
</script>

<template>
  <UModal v-model:open="open" :title="context.title" :description="context.line" :ui="{ footer: 'justify-end' }">
    <template #body>
      <UForm v-if="step !== 'waiting'" id="sign-up" :state="form" :validate="validate" :validate-on="[]" class="flex flex-col gap-4" @submit="next">
        <!-- M1, first: date of birth. It decides everything after it, so it comes before email. -->
        <template v-if="step === 'dob'">
          <UFormField name="dob" label="When were you born?" help="We ask so we can keep everyone safe. It’s never shown on your profile.">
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
        </template>

        <!-- M1, second: email and password. Youth get a username; adults choose one. -->
        <template v-else-if="step === 'account'">
          <UFormField v-if="youth" name="assigned" label="Your username" help="We picked one to keep you safe. You can make your own later, with a parent’s OK.">
            <div class="flex items-center gap-2">
              <UInput :model-value="form.assigned" disabled class="flex-1" />
              <UButton color="neutral" variant="outline" icon="i-lucide-dices" label="New one" @click="reroll" />
            </div>
          </UFormField>
          <UFormField v-else name="username" :label="$t('username')"><UInput v-model="form.username" class="w-full" /></UFormField>
          <UFormField name="email" :label="$t('email')"><UInput v-model="form.email" type="email" class="w-full" /></UFormField>
          <UFormField name="password" :label="$t('password')"><UInput v-model="form.password" type="password" class="w-full" /></UFormField>
          <p class="text-xs text-muted">By continuing you agree to the Terms and the Privacy Policy.</p>
        </template>

        <!-- M2a: a young learner joining an Endless-run cohort. The legal constraint: consent before taking part. -->
        <template v-else>
          <UAlert color="neutral" variant="soft" icon="i-lucide-shield" :ui="{ icon: 'text-kids' }" description="Your account is ready. To join a live cohort run by Endless, we need a parent or guardian to say yes. It takes them a minute." />
          <UFormField name="parentEmail" label="Parent or guardian’s email">
            <UInput v-model="form.parentEmail" type="email" placeholder="name@example.com" class="w-full" />
          </UFormField>
        </template>
      </UForm>

      <div v-else class="flex flex-col items-center gap-3 py-4 text-center">
        <span class="flex size-12 items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-mail-check" class="size-6 text-primary" /></span>
        <p class="font-heading text-xl font-semibold text-highlighted">We emailed {{ form.parentEmail }}</p>
        <p class="text-sm text-muted">Your seat is held. As soon as they say yes, you’re in.</p>
      </div>
    </template>

    <template #footer>
      <template v-if="step !== 'waiting'">
        <UButton color="neutral" variant="outline" :label="step === 'dob' ? $t('cancel') : 'Back'" @click="back" />
        <UButton type="submit" form="sign-up" :label="submitLabel" />
      </template>
      <UButton v-else label="Prototype: parent says yes" icon="i-lucide-flask-conical" @click="finish(true)" />
    </template>
  </UModal>
</template>
