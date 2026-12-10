<script setup lang="ts">
import { computed } from 'vue'
import CertificateCard from '../CertificateCard.vue'
import MilestoneCard from '../MilestoneCard.vue'
import { credById, microcredentials } from '../data'
import { useProfile } from '../useProfile'

// Certificates with the microcredentials they come with, as the Figma Certificate Cards lay them out: the program
// certificate on the left, its microcredentials stacked on the right (granted by completing the program or by its XP).
// Then the microcredentials no certificate on the profile grants yet, in progress nearest to done first. Educators see
// their facilitator paths first.
const p = useProfile()
const groups = computed(() => {
  const list = p.certGroups.value
  if (p.persona.track !== 'educator') return list
  return [...list.filter((g) => g.cert.kind === 'Facilitator path'), ...list.filter((g) => g.cert.kind !== 'Facilitator path')]
})
const training = computed(() => p.looseCreds.value.filter((c) => credById(c.id).kind !== 'learner'))
const learning = computed(() => p.looseCreds.value.filter((c) => credById(c.id).kind === 'learner'))
const soon = computed(() => microcredentials.filter((m) => m.comingSoon).map((m) => ({ m, xp: p.creds.find((c) => c.id === m.id)?.xp })))
</script>

<template>
  <div class="flex flex-col gap-8">
    <section v-if="groups.length" class="flex flex-col gap-4">
      <div class="flex flex-col gap-0.5">
        <h2 class="text-lg font-semibold text-highlighted">Certificates</h2>
        <p class="text-sm text-toned">Each program certificate with the microcredentials it comes with, from finishing the program or earning its XP.</p>
      </div>
      <div v-for="g in groups" :key="g.cert.program" class="grid grid-cols-1 gap-6 @3xl:grid-cols-2">
        <CertificateCard :cert="g.cert" />
        <div class="flex flex-col gap-6">
          <MilestoneCard v-for="h in g.creds" :key="h.id" :held="h" />
          <UCard v-if="!g.creds.length" variant="soft" class="flex-1" :ui="{ body: 'flex h-full items-center justify-center py-6 text-center' }">
            <p class="text-sm text-muted">No microcredential with this certificate.</p>
          </UCard>
        </div>
      </div>
    </section>

    <section v-if="training.length" class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">Training in progress</h2>
      <div class="grid grid-cols-1 gap-6 @3xl:grid-cols-2">
        <MilestoneCard v-for="h in training" :key="h.id" :held="h" />
      </div>
    </section>

    <section v-if="learning.length" class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">{{ p.isSelf.value ? 'Microcredentials in progress' : 'Microcredentials' }}</h2>
      <div class="grid grid-cols-1 gap-6 @3xl:grid-cols-2">
        <MilestoneCard v-for="h in learning" :key="h.id" :held="h" />
      </div>
    </section>

    <section v-if="p.isSelf.value && p.persona.track !== 'educator'" class="flex flex-col gap-3">
      <div class="flex flex-col gap-0.5">
        <h2 class="text-lg font-semibold text-highlighted">Coming soon</h2>
        <p class="text-sm text-toned">Domain microcredentials at 2,000 XP in one domain. Your XP already counts.</p>
      </div>
      <div class="grid grid-cols-1 gap-6 @3xl:grid-cols-2">
        <MilestoneCard v-for="s in soon" :key="s.m.id" :held="{ id: s.m.id, status: 'progress', xp: s.xp ?? 0 }" />
      </div>
    </section>

    <UCard v-if="!groups.length && !p.looseCreds.value.length" variant="soft" :ui="{ body: 'py-6 text-center' }"><p class="text-sm text-toned">No certificates yet.</p></UCard>
  </div>
</template>
