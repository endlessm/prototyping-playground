<!-- @studio-id s98vy36fg30caa8v -->
<!-- @studio-state 2wbtwa7x09jm1js9 Learner, under 18 (Indie7) -->
<!-- @studio-state csv4y07q9b29jdfd Learner, adult (Crafter7) -->
<!-- @studio-state 8yamwernfdjs1p32 Mentor (Sarayasky) -->
<!-- @studio-state r0cfy4n6ksy2b318 Educator training (Sam Okafor) -->
<script setup lang="ts">
import { computed } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppPage from '~/components/App/AppPage.vue'
import PrototypeBar from '../_parts/PrototypeBar.vue'
import CredentialMedal from '../_parts/CredentialMedal.vue'
import asuLogo from '../_parts/art/asu-logo.png'
import logoMark from '../_parts/art/logo-mark.svg'
import { DISCLAIMER, ISSUER, credById, personaById } from '../_parts/data'

// What someone outside the platform sees from a shared link: a public microcredential page on Endless Studios, the
// credential as ASU CredID holds it (the system of record, with the verification link), and how it reads on LinkedIn
// for an adult. The document only names CredID and a verification link; the LinkedIn entry follows the Figma
// certificate page's "Add to LinkedIn". A standalone page (no app frame), on the app's AppPage and slate page.
const props = withDefaults(defineProps<{ persona?: string; cred?: string }>(), { persona: 'indie7', cred: 'godot' })
const href = usePrototypeArtifactHref()
const person = computed(() => personaById(props.persona))
const held = computed(() => person.value.creds.find((c) => c.id === props.cred)!)
const c = computed(() => credById(props.cred))
const earner = computed(() => person.value.displayName ?? person.value.username)
const evidence = computed(() => person.value.work.filter((w) => !w.privateToCohort && (w.status === 'canon' || w.status === 'merged' || w.status === 'curated')).slice(0, 3))
const isMinor = computed(() => person.value.account !== 'adult')
</script>

<script lang="ts">
export const states = [
  { title: 'Learner, under 18 (Indie7)', props: { persona: 'indie7', cred: 'godot' } },
  { title: 'Learner, adult (Crafter7)', props: { persona: 'crafter7', cred: 'cgm' } },
  { title: 'Mentor (Sarayasky)', props: { persona: 'sarayasky', cred: 'godot-mentor' } },
  { title: 'Educator training (Sam Okafor)', props: { persona: 'sam', cred: 'cgm-facilitator' } },
]
</script>

<template>
  <AppPage>
    <template #header>
      <PrototypeBar />
    </template>

    <UContainer class="mt-4 flex flex-col gap-10 md:mt-12">
      <section class="flex flex-col gap-3">
        <h2 class="text-xs font-semibold uppercase text-muted">1 · The public page the share link opens</h2>
        <UCard :ui="{ root: 'overflow-hidden', header: 'p-0 sm:p-0', body: 'p-0 sm:p-0' }">
          <template #header>
            <div class="flex flex-col items-center gap-4 bg-muted px-6 pt-6 pb-8 text-center">
              <img :src="logoMark" alt="Endless Studios" class="h-3.5 self-start" />
              <CredentialMedal :cred="c" :size="128" />
              <div class="flex flex-col gap-1">
                <span class="text-xs font-semibold uppercase text-muted">{{ c.kind === 'learner' ? 'Microcredential' : c.kind === 'mentor' ? 'Mentor microcredential' : 'Facilitator microcredential' }}</span>
                <h1 class="text-3xl font-semibold text-highlighted">{{ c.name }}</h1>
                <p class="text-base text-toned">Earned by <ULink :to="href(person.folder)" class="font-semibold text-secondary">{{ earner }}</ULink> on {{ held.date }}</p>
              </div>
              <UBadge color="success" variant="soft" size="lg" icon="i-lucide-shield-check" :label="`Verified with ASU CredID · ${held.verifyId}`" />
            </div>
          </template>
          <div class="grid grid-cols-1 gap-8 p-6 md:grid-cols-[1fr_16rem] md:p-8">
            <div class="flex flex-col gap-5">
              <p class="text-base text-default">{{ c.description }}</p>
              <div v-if="c.skills.length" class="flex flex-col gap-2">
                <h2 class="text-sm font-semibold text-highlighted">Skills</h2>
                <div class="flex flex-wrap gap-1.5"><UBadge v-for="s in c.skills" :key="s" color="neutral" variant="soft" :label="s" /></div>
              </div>
              <div class="flex flex-col gap-2">
                <h2 class="text-sm font-semibold text-highlighted">How it’s earned</h2>
                <p class="text-sm text-toned">{{ c.rule }}<span v-if="c.hours"> ({{ c.hours }}).</span></p>
              </div>
              <div v-if="evidence.length" class="flex flex-col gap-2">
                <h2 class="text-sm font-semibold text-highlighted">Work {{ earner }} chose to show</h2>
                <ul class="flex flex-col gap-2">
                  <li v-for="w in evidence" :key="w.title" class="flex items-center gap-3 rounded-xl bg-elevated p-2">
                    <img v-if="w.image" :src="w.image" alt="" class="size-12 rounded-md object-cover" />
                    <span class="flex flex-col"><span class="text-sm font-medium text-highlighted">{{ w.title }}</span><span class="text-xs text-muted">{{ w.kind }} · {{ w.game }}</span></span>
                  </li>
                </ul>
              </div>
              <p class="text-xs text-muted">{{ DISCLAIMER }}</p>
            </div>
            <aside class="flex flex-col gap-3 rounded-xl bg-elevated p-4">
              <span class="text-xs font-semibold uppercase text-muted">Issued by</span>
              <span class="text-sm text-highlighted">{{ ISSUER }}</span>
              <img :src="asuLogo" alt="ASU" class="h-7 self-start rounded-md bg-default px-2 py-1" />
              <USeparator />
              <UButton icon="i-lucide-badge-check" label="Verify in ASU CredID" class="justify-center" />
              <UButton color="neutral" variant="outline" icon="i-lucide-user-round" :label="`See ${earner}’s profile`" :to="href(person.folder)" class="justify-center no-underline" />
            </aside>
          </div>
        </UCard>
        <p class="text-sm text-toned">
          <template v-if="isMinor">{{ earner }} is under 18: the page shows their username, never the preferred name on the credential, and only work they published with their guardian’s consent.</template>
          <template v-else>Anyone with the link can open this page. It shows only what’s already public on the profile.</template>
        </p>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-xs font-semibold uppercase text-muted">2 · In ASU CredID, the credential’s home</h2>
        <UCard :ui="{ body: 'grid grid-cols-1 items-center gap-6 md:grid-cols-[auto_1fr]' }">
          <CredentialMedal :cred="c" :size="160" class="mx-auto" />
          <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt class="text-sm text-muted">Credential</dt><dd class="text-sm font-medium text-highlighted">{{ c.name }}</dd>
            <dt class="text-sm text-muted">Earner</dt><dd class="text-sm text-highlighted">{{ held.preferredName }} <span class="text-xs text-muted">(the name they gave when claiming)</span></dd>
            <dt class="text-sm text-muted">Issuer</dt><dd class="text-sm text-highlighted">ASU Endless Games and Learning Lab x Endless Access</dd>
            <dt class="text-sm text-muted">Issued</dt><dd class="text-sm text-highlighted">{{ held.date }}</dd>
            <dt class="text-sm text-muted">Criteria</dt><dd class="text-sm text-highlighted">{{ c.rule }}</dd>
            <dt class="text-sm text-muted">Verification</dt><dd class="font-mono text-xs text-secondary">credid.asu.edu/verify/{{ held.verifyId }}</dd>
          </dl>
        </UCard>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-xs font-semibold uppercase text-muted">3 · On LinkedIn, Licenses & certifications</h2>
        <UCard v-if="!isMinor" :ui="{ body: 'flex items-start gap-4' }">
          <img :src="asuLogo" alt="" class="size-12 rounded-md bg-elevated object-contain p-1 ring-1 ring-default" />
          <div class="flex flex-col gap-0.5">
            <span class="text-sm font-semibold text-highlighted">{{ c.name }}</span>
            <span class="text-sm text-toned">Arizona State University · Endless Access</span>
            <span class="text-sm text-muted">Issued {{ held.date?.replace(/^(\w+) \d+, /, '$1 ') }} · Credential ID {{ held.verifyId }}</span>
            <UButton color="neutral" variant="outline" size="xs" label="Show credential" trailing-icon="i-lucide-external-link" class="mt-2 self-start" />
          </div>
        </UCard>
        <UAlert v-else color="neutral" variant="subtle" icon="i-lucide-info" title="Not offered under 18." description="Indie7 can share the link or the CredID page instead." />
      </section>
    </UContainer>
  </AppPage>
</template>
