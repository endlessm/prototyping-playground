<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import CredentialMedal from './CredentialMedal.vue'
import { DISCLAIMER, ISSUER, credById } from './data'
import { useProfile } from './useProfile'

// Iteration 1 of the Microcredential Infrastructure flow: eligibility → consent → request. The data that leaves the
// platform is the CSV row the document lists: preferred name, email, and the date the threshold was met. Adults consent
// themselves; anyone under 18 needs a parent or guardian through k-ID first, asked once.
const p = useProfile()
const open = computed({ get: () => !!p.claiming.value, set: (v) => { if (!v) p.claiming.value = null } })
const held = computed(() => p.creds.find((c) => c.id === p.claiming.value))
const cred = computed(() => (held.value ? credById(held.value.id) : undefined))

type Step = 'intro' | 'guardian' | 'waiting' | 'details' | 'done'
const step = ref<Step>('intro')
const name = ref('')
const agreed = ref(false)
watch(p.claiming, () => {
  step.value = held.value?.status === 'guardian' ? 'waiting' : held.value?.status === 'requested' ? 'done' : 'intro'
  name.value = p.persona.displayName ?? ''
  agreed.value = false
})

const maskedEmail = computed(() => `${p.persona.username.slice(0, 1).toLowerCase()}•••••@${p.persona.track === 'educator' ? 'brightwaterschools.org' : 'gmail.com'}`)
const steps = computed(() => (p.isMinor ? ['Eligible', 'Guardian', 'Your details', 'Requested'] : ['Eligible', 'Your details', 'Requested']))
const at = computed(() => ({ intro: 0, guardian: 1, waiting: 1, details: p.isMinor ? 2 : 1, done: p.isMinor ? 3 : 2 })[step.value])

function next() {
  if (step.value === 'intro') step.value = p.isMinor ? 'guardian' : 'details'
}
function askGuardian() {
  p.setStatus(held.value!.id, { status: 'guardian' })
  step.value = 'waiting'
}
function submit() {
  p.setStatus(held.value!.id, { status: 'requested', preferredName: name.value })
  step.value = 'done'
}
</script>

<template>
  <UModal v-model:open="open" :title="cred ? `Claim ${cred.name}` : 'Claim'" :ui="{ content: 'sm:max-w-xl' }">
    <template #body>
      <div v-if="cred && held" class="flex flex-col gap-5">
        <ol class="flex items-center gap-2 text-xs" aria-label="Steps">
          <li v-for="(s, i) in steps" :key="s" class="flex items-center gap-2">
            <span class="flex size-5 items-center justify-center rounded-full text-xs font-semibold" :class="i <= at ? 'bg-inverted text-inverted' : 'bg-accented text-muted'">{{ i + 1 }}</span>
            <span class="text-xs" :class="i === at ? 'font-semibold text-highlighted' : 'text-muted'">{{ s }}</span>
            <UIcon v-if="i < steps.length - 1" name="i-lucide-chevron-right" class="size-3 text-dimmed" />
          </li>
        </ol>

        <template v-if="step === 'intro'">
          <div class="flex items-center gap-4 rounded-xl bg-elevated p-4">
            <CredentialMedal :cred="cred" :size="72" />
            <div class="flex flex-col gap-1">
              <p class="text-lg font-semibold text-highlighted">You’re eligible for {{ cred.name }}.</p>
              <p class="text-sm text-toned">You reached {{ cred.threshold.toLocaleString('en') }} XP in {{ cred.program }} on {{ held.date }}.</p>
            </div>
          </div>
          <p class="text-sm text-default">{{ cred.description }}</p>
          <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
            <dt class="text-sm text-muted">Issued by</dt><dd class="text-sm text-highlighted">{{ ISSUER }}</dd>
            <dt class="text-sm text-muted">Where it lives</dt><dd class="text-sm text-highlighted">ASU CredID, with a link anyone can check</dd>
            <dt v-if="cred.hours" class="text-sm text-muted">Time</dt><dd v-if="cred.hours" class="text-sm text-highlighted">{{ cred.hours }}</dd>
          </dl>
          <p class="text-xs text-muted">{{ DISCLAIMER }}</p>
        </template>

        <template v-else-if="step === 'guardian'">
          <div class="flex items-start gap-3 rounded-xl bg-elevated p-4">
            <UIcon name="i-lucide-shield-check" class="mt-0.5 size-6 flex-none text-toned" />
            <div class="flex flex-col gap-1 text-sm">
              <p class="text-sm font-semibold text-highlighted">A parent or guardian needs to say yes</p>
              <p class="text-sm text-toned">To issue this microcredential, we need to share your name and email with ASU. Because you’re under 18, we’ll ask your parent or guardian through k-ID, the same way we asked when you joined.</p>
            </div>
          </div>
          <ul class="flex flex-col gap-2 text-sm text-toned">
            <li class="flex gap-2"><UIcon name="i-lucide-check" class="mt-0.5 size-4 text-success" />We share only a name, your email and the date you reached the XP.</li>
            <li class="flex gap-2"><UIcon name="i-lucide-check" class="mt-0.5 size-4 text-success" />Nothing goes to ASU until they agree.</li>
            <li class="flex gap-2"><UIcon name="i-lucide-check" class="mt-0.5 size-4 text-success" />Your profile still shows only your username.</li>
          </ul>
        </template>

        <template v-else-if="step === 'waiting'">
          <div class="flex flex-col items-center gap-3 py-4 text-center">
            <UIcon name="i-lucide-hourglass" class="size-10 text-primary" />
            <p class="text-lg font-semibold text-highlighted">Waiting for your parent or guardian</p>
            <p class="max-w-sm text-sm text-toned">We sent them a request through k-ID. When they agree, you’ll get a notification and can finish your claim here.</p>
            <UButton color="neutral" variant="outline" size="sm" label="Prototype: guardian agrees" @click="step = 'details'" />
          </div>
        </template>

        <UForm v-else-if="step === 'details'" id="claim-details" :state="{ name, agreed }" class="flex flex-col gap-5" @submit="submit">
          <UAlert v-if="p.isMinor" color="success" variant="soft" icon="i-lucide-check" title="Your guardian agreed through k-ID" />
          <UFormField name="name" label="Name on your microcredential" help="Shown on the credential in ASU CredID. Your profile keeps your username." required>
            <UInput v-model="name" placeholder="Your preferred name" class="w-full" />
          </UFormField>
          <div class="flex flex-col gap-1 text-sm">
            <span class="text-sm font-medium text-highlighted">Email ASU will write to</span>
            <span class="text-sm text-toned">{{ maskedEmail }} <span class="text-muted">· your account email</span></span>
          </div>
          <UCheckbox v-model="agreed" :label="p.isMinor ? 'I agree to share my name and email with ASU to issue this microcredential.' : 'To issue this microcredential, we need to share your name and email with ASU. I consent.'" />
        </UForm>

        <template v-else>
          <div class="flex flex-col items-center gap-3 py-2 text-center">
            <CredentialMedal :cred="cred" :size="72" />
            <p class="text-lg font-semibold text-highlighted">Microcredential requested</p>
            <p class="text-sm text-toned">Check your email from ASU for next steps.</p>
          </div>
          <ol class="flex flex-col gap-3 rounded-xl bg-elevated p-4 text-sm">
            <li class="flex gap-3"><UIcon name="i-lucide-circle-check" class="size-5 flex-none text-success" /><span><span class="font-medium text-highlighted">Request sent.</span> <span class="text-toned">We send requests to ASU every week.</span></span></li>
            <li class="flex gap-3"><UIcon name="i-lucide-mail" class="size-5 flex-none text-muted" /><span><span class="font-medium text-highlighted">ASU emails you.</span> <span class="text-toned">It explains how to log in to ASU CredID.</span></span></li>
            <li class="flex gap-3"><UIcon name="i-lucide-award" class="size-5 flex-none text-muted" /><span><span class="font-medium text-highlighted">It appears on your profile.</span> <span class="text-toned">With a verification link you can share.</span></span></li>
          </ol>
        </template>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full flex-wrap justify-end gap-2">
        <template v-if="step === 'intro'">
          <UButton color="neutral" variant="outline" label="Not now" @click="open = false" />
          <UButton label="Continue" @click="next" />
        </template>
        <template v-else-if="step === 'guardian'">
          <UButton color="neutral" variant="outline" :label="$t('back')" @click="step = 'intro'" />
          <UButton label="Ask my guardian" icon="i-lucide-send" @click="askGuardian" />
        </template>
        <template v-else-if="step === 'details'">
          <UButton type="submit" form="claim-details" label="Request microcredential" :disabled="!agreed || !name.trim()" @click="submit" />
        </template>
        <UButton v-else color="neutral" variant="outline" :label="$t('done')" @click="open = false" />
      </div>
    </template>
  </UModal>
</template>
