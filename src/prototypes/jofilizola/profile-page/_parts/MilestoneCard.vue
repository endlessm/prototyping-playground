<script setup lang="ts">
import { computed } from 'vue'
import CredentialMedal from './CredentialMedal.vue'
import asuLogo from './art/asu-logo.png'
import { credById, type HeldCred } from './data'
import { useProfile } from './useProfile'

// The microcredential card from the Figma Components page ("Milestone 1" and "Milestone 2", 4910:27563): medal on the
// left, MICROCREDENTIAL, its name, the date or an XP bar, and the ASU logo on the right. Not-completed cards are a
// shade darker. The claim states (eligible, waiting for a guardian, requested) follow Microcredential Infrastructure.
// A soft UCard (an inset panel); a claimable one adds a secondary outline for emphasis that isn't the page's main
// action. The XP bar is a UProgress with its number beside it.
const props = defineProps<{ held: HeldCred }>()
const p = useProfile()
const cred = computed(() => credById(props.held.id))
const pct = computed(() => Math.min(100, Math.round(((props.held.xp ?? 0) / cred.value.threshold) * 100)))
const label = computed(() => ({ learner: 'Microcredential', mentor: 'Mentor microcredential', facilitator: 'Facilitator microcredential' })[cred.value.kind])
const notDone = computed(() => props.held.status === 'progress')
const claimable = computed(() => props.held.status === 'eligible' || props.held.status === 'guardian')
</script>

<template>
  <UCard variant="soft" class="relative" :class="claimable ? 'ring-1 ring-secondary/40' : notDone ? 'bg-accented' : ''" :ui="{ body: 'flex items-center gap-5 p-6 sm:p-6' }">
    <span class="absolute end-4 top-4 flex h-[33px] w-[61px] items-center justify-center rounded-md bg-default"><img :src="asuLogo" alt="ASU" class="h-[25px] w-[45px] object-contain" /></span>
    <CredentialMedal :cred="cred" :size="70" :muted="notDone" />
    <div class="flex min-w-0 flex-1 flex-col gap-2">
      <div class="flex min-w-0 flex-col pe-16">
        <span class="text-xs font-medium uppercase text-toned">{{ label }}</span>
        <span class="text-base font-semibold text-highlighted">{{ cred.name }}</span>
      </div>

      <template v-if="held.status === 'progress'">
        <UProgress :model-value="pct" color="secondary" size="sm" aria-hidden="true" />
        <span class="text-xs text-toned tabular-nums">{{ (held.xp ?? 0).toLocaleString('en') }}/{{ cred.threshold.toLocaleString('en') }} XP</span>
      </template>
      <template v-else-if="held.status === 'eligible'">
        <span class="text-xs text-secondary">You reached {{ cred.threshold.toLocaleString('en') }} XP on {{ held.date }}.</span>
        <UButton label="Claim microcredential" icon="i-lucide-sparkles" color="secondary" size="sm" class="self-start" @click="p.claiming.value = held.id" />
      </template>
      <template v-else-if="held.status === 'guardian'">
        <span class="flex items-center gap-1 text-xs text-toned"><UIcon name="i-lucide-hourglass" class="size-3.5 text-warning" />Waiting for your parent or guardian</span>
        <UButton label="See request" color="neutral" variant="outline" size="sm" class="self-start" @click="p.claiming.value = held.id" />
      </template>
      <template v-else-if="held.status === 'requested'">
        <span class="flex items-center gap-1 text-xs text-toned"><UIcon name="i-lucide-mail" class="size-3.5" />Requested. Check your email from ASU.</span>
        <UButton v-if="p.isSelf.value" color="neutral" variant="link" size="xs" label="Prototype: ASU issues it" class="self-start px-0" @click="p.simulateIssue(held.id)" />
      </template>
      <UButton v-else color="neutral" variant="link" size="xs" :label="`Achieved in ${held.date} · View`" class="self-start px-0" @click="p.viewing.value = held.id" />
    </div>
  </UCard>
</template>
