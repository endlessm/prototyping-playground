<!-- @studio-id n5nwd6n26jrqqvpp -->
<!-- @studio-state qyehf4xgac7qgfz3 Cohort scheduled -->
<!-- @studio-state hvhw6kyxsj0frb4n No cohort, waitlist -->
<!-- @studio-state 0hpn4bc08maz76qc Educator training -->
<script setup lang="ts">
import type { FormError } from '@nuxt/ui'
import { computed, reactive, ref } from 'vue'
import { usePrototypeArtifactHref, usePrototypeNavigate } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import ConsentModal from './_parts/ConsentModal.vue'
import Screen from './_parts/Screen.vue'
import { SESSIONS, programById } from './_parts/data'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// Program about page, guest view. The join control follows what's scheduled: open cohorts show "Join · starts
// [date]" (there may be more than one), no cohort soon shows the waitlist (lead capture, no account, no onboarding),
// and self-guided is marked as coming. Joining is the commitment: for a guest it raises the wall, and after sign-up
// the person lands in the cohort. Educator training joins the same way, into the educator cohort (Flow 5).
// The join card follows Proposed enrollment in the system's Programs context (dates, seats, a waitlist field); the
// app today shows "Join this Program" with no dates.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const navigate = usePrototypeNavigate()
const href = usePrototypeArtifactHref()
const { s, gated, resume } = useOnboarding()
const p = computed(() => programById(s.programId))
const educator = computed(() => p.value.audience === 'educator')

const waitForm = reactive({ email: '' })
const waitlisted = computed(() => s.waitlisted.includes(p.value.id))
const consentFor = ref<string | null>(null)
const validateEmail = (): FormError[] => (waitForm.email.includes('@') ? [] : [{ name: 'email', message: 'Enter your email address.' }])

function join(cohortId: string) {
  if (educator.value) {
    if (s.signedIn) navigate(resume({ kind: 'educator', programId: p.value.id }))
    else s.wall = { kind: 'educator', programId: p.value.id }
    return
  }
  // A signed-in young learner without consent meets M2a here instead of at the wall.
  if (s.signedIn && gated.value) {
    consentFor.value = cohortId
    return
  }
  if (s.signedIn) navigate(resume({ kind: 'join', programId: p.value.id, cohortId }))
  else s.wall = { kind: 'join', programId: p.value.id, cohortId }
}
function consented() {
  s.consent = true
  navigate(resume({ kind: 'join', programId: p.value.id, cohortId: consentFor.value ?? 'jan' }))
}
function waitlist() {
  s.waitlisted.push(p.value.id)
}
const FACTS = computed(() => [
  { label: 'You’ll make', value: p.value.makes },
  { label: 'Ages', value: p.value.age },
  { label: 'Format', value: p.value.format.join(', ') },
  { label: 'You’ll earn', value: p.value.credential },
])
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const SCHEDULED = { programId: 'core-threadbare' }
const WAITLIST = { programId: 'explore-godot' }
const TRAINING = { programId: 'facilitators', intent: 'teach' as const }

export const system = frame()

export const states = [
  { title: 'Cohort scheduled', props: { preset: SCHEDULED }, system: frame(SCHEDULED) },
  { title: 'No cohort, waitlist', props: { preset: WAITLIST }, system: frame(WAITLIST) },
  { title: 'Educator training', props: { preset: TRAINING }, system: frame(TRAINING) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <template #hero>
        <div class="flex flex-col gap-4">
          <UButton :to="href('Programs')" color="neutral" variant="link" icon="i-lucide-arrow-left" :label="$t('programs')" class="self-start px-0 no-underline" />
          <section class="relative flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-inverted p-6 md:p-8">
            <img :src="p.art" alt="" class="absolute inset-0 size-full object-cover opacity-50" :class="p.pixel ? '[image-rendering:pixelated]' : ''" />
            <div class="relative flex max-w-2xl flex-col gap-2">
              <UBadge color="secondary" variant="solid" :label="educator ? 'Educator training' : p.format.join(' · ')" class="self-start" />
              <h1 class="text-3xl leading-tight text-inverted md:text-4xl">{{ p.name }}</h1>
              <p class="text-lg text-inverted">{{ p.tagline }}</p>
            </div>
          </section>
        </div>
      </template>

      <div class="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div class="flex min-w-0 flex-1 flex-col gap-8">
          <UCard variant="bordered">
            <dl class="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div v-for="f in FACTS" :key="f.label" class="flex flex-col gap-0.5">
                <dt class="text-xs text-muted">{{ f.label }}</dt>
                <dd class="text-sm font-medium text-highlighted">{{ f.value }}</dd>
              </div>
            </dl>
          </UCard>
          <section class="flex flex-col gap-3" aria-labelledby="sessions">
            <h2 id="sessions" class="text-xl text-highlighted">{{ educator ? 'Playbooks' : 'Sessions' }}</h2>
            <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
              <ol class="divide-y divide-default">
                <li v-for="x in SESSIONS" :key="x.n" class="flex items-center gap-4 px-4 py-3">
                  <span class="flex size-8 flex-none items-center justify-center rounded-full bg-elevated text-sm font-semibold text-highlighted">{{ x.n }}</span>
                  <span class="flex flex-col"><span class="text-sm font-medium text-highlighted">{{ x.title }}</span><span class="text-xs text-muted">{{ x.tasks.join(' · ') }}</span></span>
                </li>
              </ol>
            </UCard>
          </section>
        </div>

        <UCard as="aside" class="w-full flex-none lg:sticky lg:top-8 lg:w-80" aria-label="Join">
          <div class="flex flex-col gap-4">
            <template v-if="p.cohorts.length">
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-lg text-highlighted">{{ educator ? 'Join the training' : 'Join a cohort' }}</h2>
                <UBadge color="neutral" variant="outline" size="sm" label="Proposed" />
              </div>
              <UCard v-for="(c, i) in p.cohorts" :key="c.id" variant="soft">
                <div class="flex flex-col gap-3">
                  <div class="flex flex-col">
                    <span class="text-sm font-semibold text-highlighted">{{ c.label }}</span>
                    <span class="text-xs text-muted">{{ c.schedule }}</span>
                    <span v-if="c.seats" class="pt-1 text-xs font-medium text-secondary">{{ c.seats }}</span>
                  </div>
                  <UButton block :color="i === 0 ? 'primary' : 'neutral'" :variant="i === 0 ? 'solid' : 'outline'" :label="`Join · starts ${c.starts}`" @click="join(c.id)" />
                </div>
              </UCard>
            </template>
            <template v-else>
              <h2 class="text-lg text-highlighted">No cohort scheduled yet</h2>
              <p class="text-sm text-muted">Leave your email and we’ll tell you when the next one opens. No account needed.</p>
              <UAlert v-if="waitlisted" color="success" variant="subtle" icon="i-lucide-circle-check" title="You’re on the waitlist." />
              <UForm v-else :state="waitForm" :validate="validateEmail" :validate-on="[]" class="flex flex-col gap-3" @submit="waitlist">
                <UFormField name="email" :label="$t('email')"><UInput v-model="waitForm.email" type="email" placeholder="you@example.com" size="lg" class="w-full" /></UFormField>
                <UButton type="submit" block label="Join the waitlist" icon="i-lucide-bell" />
              </UForm>
            </template>
            <template v-if="p.selfGuided || !p.cohorts.length">
              <USeparator />
              <div class="flex items-center gap-3 text-sm text-muted">
                <UIcon name="i-lucide-compass" class="size-5 flex-none" />
                <span><span class="font-medium text-highlighted">Self-guided</span> · coming soon</span>
              </div>
            </template>
          </div>
        </UCard>
      </div>

      <ConsentModal :open="consentFor !== null" reason="Join a live cohort" unlocks="Live cohorts run by Endless need a parent’s yes before you take part." @update:open="(v) => !v && (consentFor = null)" @granted="consented" />
    </AppSimplePage>
  </Screen>
</template>
