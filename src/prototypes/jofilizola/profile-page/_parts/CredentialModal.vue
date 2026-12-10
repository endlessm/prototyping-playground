<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import CredentialMedal from './CredentialMedal.vue'
import { DISCLAIMER, ISSUER, credById } from './data'
import { useProfile } from './useProfile'

// An issued microcredential, opened from the profile (Iteration 2: name, issue date and verification link pulled from
// CredID). The owner gets the share actions; a visitor gets the same facts and the verification link.
const p = useProfile()
const href = usePrototypeArtifactHref()
const open = computed({ get: () => !!p.viewing.value, set: (v) => { if (!v) p.viewing.value = null } })
const held = computed(() => p.creds.find((c) => c.id === p.viewing.value))
const cred = computed(() => (held.value ? credById(held.value.id) : undefined))
const link = computed(() => `endlessstudios.com/u/${p.persona.username.toLowerCase()}/credentials/${cred.value?.id}`)
const copied = ref(false)
function copy() {
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}
</script>

<template>
  <UModal v-model:open="open" :title="cred?.name" :ui="{ content: 'sm:max-w-xl' }">
    <template #body>
      <div v-if="cred && held" class="flex flex-col gap-5">
        <div class="flex items-center gap-4">
          <CredentialMedal :cred="cred" :size="88" />
          <div class="flex flex-col gap-1 text-sm">
            <span class="text-lg font-semibold text-highlighted">{{ cred.name }}</span>
            <span class="text-sm text-toned">Issued {{ held.date }} to {{ p.isSelf.value ? held.preferredName : p.persona.displayName ?? p.persona.username }}</span>
            <span class="flex items-center gap-1 text-sm text-toned"><UIcon name="i-lucide-shield-check" class="size-4 text-success" />Verified by ASU CredID · {{ held.verifyId }}</span>
          </div>
        </div>
        <p class="text-sm text-default">{{ cred.description }}</p>
        <div v-if="cred.skills.length" class="flex flex-wrap gap-1.5">
          <UBadge v-for="s in cred.skills" :key="s" color="neutral" variant="soft" :label="s" />
        </div>
        <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
          <dt class="text-sm text-muted">Criteria</dt><dd class="text-sm text-highlighted">{{ cred.rule }}</dd>
          <dt class="text-sm text-muted">Issued by</dt><dd class="text-sm text-highlighted">{{ ISSUER }}</dd>
        </dl>
        <div v-if="p.isSelf.value" class="flex flex-col gap-2 rounded-xl bg-elevated p-3">
          <span class="text-xs font-semibold uppercase text-muted">Share it</span>
          <div class="flex items-center gap-2">
            <code class="min-w-0 flex-1 truncate rounded-md bg-default px-2 py-1.5 text-xs text-toned ring-1 ring-default">{{ link }}</code>
            <UButton size="sm" color="neutral" variant="outline" :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'" :label="copied ? 'Copied' : 'Copy link'" @click="copy" />
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton v-if="!p.isMinor" size="sm" icon="i-lucide-linkedin" label="Add to LinkedIn" />
            <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-external-link" label="Open in ASU CredID" />
          </div>
          <p v-if="p.isMinor" class="text-xs text-muted">LinkedIn is for 18 and over, so we don’t offer it here.</p>
        </div>
        <p class="text-xs text-muted">{{ DISCLAIMER }}</p>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-between gap-2">
        <UButton color="neutral" variant="link" icon="i-lucide-globe" label="See the public page" :to="href('4 Shared outside/Microcredential page')" class="no-underline" />
        <UButton color="neutral" variant="outline" :label="$t('close')" @click="open = false" />
      </div>
    </template>
  </UModal>
</template>
