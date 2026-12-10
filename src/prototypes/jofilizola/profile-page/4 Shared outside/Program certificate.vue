<!-- @studio-id d6edqd5ek103zmrm -->
<!-- @studio-state a0m8zxbh9fkxkr59 Learner, adult (Crafter7) -->
<!-- @studio-state 06985mg42h1dgggk Educator (Sam Okafor) -->
<script setup lang="ts">
import { computed } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppPage from '~/components/App/AppPage.vue'
import PrototypeBar from '../_parts/PrototypeBar.vue'
import CredentialMedal from '../_parts/CredentialMedal.vue'
import { credById, personaById } from '../_parts/data'

// The program certificate page (Figma 4879:18608, Certificates / Credential Page): a participation certificate for a
// program, with the microcredential it led to beside it. Participation certificates come from the facilitator and are
// separate from microcredentials, so the page links to the microcredential rather than merging them. The certificate
// itself is content (the issued document's own art and colours); the page around it uses the app's components.
const props = withDefaults(defineProps<{ persona?: string }>(), { persona: 'indie7' })
const href = usePrototypeArtifactHref()
const person = computed(() => personaById(props.persona))
const cert = computed(() => person.value.certs.find((c) => c.program === 'Core: Threadbare') ?? person.value.certs[0])
const linked = computed(() => person.value.creds.find((c) => c.id === 'cgm'))
const isMinor = computed(() => person.value.account !== 'adult')
</script>

<script lang="ts">
export const states = [
  { title: 'Learner, adult (Crafter7)', props: { persona: 'crafter7' } },
  { title: 'Educator (Sam Okafor)', props: { persona: 'sam' } },
]
</script>

<template>
  <AppPage>
    <template #header>
      <PrototypeBar />
    </template>
    <UContainer class="mt-4 flex flex-col gap-6 md:mt-12">
      <h1 class="text-2xl font-semibold text-highlighted">{{ person.displayName ?? person.username }}’s program certificate: {{ cert.program }}</h1>
      <UCard :ui="{ body: 'flex flex-col gap-4' }">
        <div class="grid grid-cols-1 overflow-hidden rounded-xl bg-orange-50 md:grid-cols-[1fr_14rem]">
          <div class="flex flex-col gap-4 p-8">
            <span class="flex items-center gap-2 text-xl font-semibold text-slate-900"><span class="text-2xl text-orange-500" aria-hidden="true">∞</span>ENDLESS <span class="font-normal">Access</span></span>
            <span class="text-xs font-semibold uppercase text-slate-600">{{ cert.kind }}</span>
            <span class="font-heading text-5xl font-semibold text-orange-600">{{ person.displayName ?? person.username }}</span>
            <span class="text-2xl text-slate-900">{{ cert.program }}</span>
            <p class="max-w-md text-sm text-slate-700">Thank you for playing, creating, reflecting and sharing with us. This certificate says {{ person.displayName ?? person.username }} has participated in the program.</p>
            <span class="text-xs text-slate-600">{{ cert.date }}</span>
            <div class="mt-4 flex items-end justify-between gap-4">
              <span class="flex flex-col"><span class="text-sm font-semibold text-slate-900">Stephen Reid</span><span class="text-sm text-slate-600">Vice President of Learning, Endless Access</span></span>
              <CredentialMedal v-if="linked?.status === 'issued'" :cred="credById('cgm')" :size="64" />
            </div>
          </div>
          <img :src="cert.image" alt="" class="h-48 w-full border-s-8 border-orange-500 object-cover md:h-full" />
        </div>
        <div class="flex flex-wrap gap-3">
          <UButton v-if="!isMinor" icon="i-lucide-linkedin" label="Add to LinkedIn" />
          <UButton color="neutral" variant="outline" icon="i-lucide-download" label="Download certificate" />
          <UButton color="neutral" variant="ghost" label="View program curriculum" />
        </div>
      </UCard>
      <UCard v-if="linked?.status === 'issued'" :ui="{ body: 'flex flex-wrap items-center gap-4' }">
        <CredentialMedal :cred="credById('cgm')" :size="56" />
        <div class="flex min-w-0 flex-1 flex-col">
          <p class="text-sm font-semibold text-highlighted">This program also led to the Community Game Making microcredential</p>
          <p class="text-sm text-toned">Skill-based, issued with ASU and verified in CredID.</p>
        </div>
        <UButton color="neutral" variant="outline" label="See the microcredential" :to="href('4 Shared outside/Microcredential page')" class="no-underline" />
      </UCard>
    </UContainer>
  </AppPage>
</template>
