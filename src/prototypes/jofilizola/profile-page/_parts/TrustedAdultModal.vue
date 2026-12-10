<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useProfile } from './useProfile'

// The app's k-ID challenge ("kid_challenge" strings): a gated learner asks a trusted adult to complete setup by email,
// QR code or a code. In the prototype, a link stands in for the adult approving.
const p = useProfile()
const open = computed({ get: () => !!p.gate.value, set: (v) => { if (!v) p.gate.value = null } })
const email = ref('')
const sent = ref(false)
watch(p.gate, () => {
  email.value = ''
  sent.value = p.consent.value === 'requested'
})
function send() {
  sent.value = true
  p.consent.value = 'requested'
}
function approve() {
  p.consent.value = 'granted'
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" :title="$t('kid_challenge.title')" :description="$t('kid_challenge.description', { action: p.gate.value ?? '' })" :ui="{ content: 'sm:max-w-3xl' }">
    <template #content>
      <div class="bg-gating-gradient flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-start gap-3">
            <UIcon name="i-lucide-shield" class="mt-1 size-7 flex-none text-kids" />
            <div class="flex flex-col gap-1">
              <h2 class="text-xl font-semibold text-highlighted">{{ $t('kid_challenge.title') }}</h2>
              <p class="text-sm text-toned">{{ $t('kid_challenge.description', { action: p.gate.value ?? '' }) }}</p>
            </div>
          </div>
          <UButton color="neutral" variant="ghost" icon="i-lucide-x" :aria-label="$t('close')" @click="open = false" />
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div class="flex flex-col gap-3 rounded-xl border border-dashed border-default bg-default/70 p-4">
            <span class="text-xs font-semibold uppercase text-toned">{{ $t('kid_challenge.option', { number: 1 }) }}</span>
            <span class="text-sm text-highlighted">{{ $t('kid_challenge.email_option_description') }}</span>
            <UInput v-model="email" type="email" placeholder="name@example.com" :disabled="sent" />
            <UButton :label="sent ? 'Request sent' : 'Send'" :icon="sent ? 'i-lucide-check' : 'i-lucide-send'" size="sm" class="self-start" :disabled="sent || !email.includes('@')" @click="send" />
          </div>
          <div class="flex flex-col gap-3 rounded-xl border border-dashed border-default bg-default/70 p-4">
            <span class="text-xs font-semibold uppercase text-toned">{{ $t('kid_challenge.option', { number: 2 }) }}</span>
            <span class="text-sm text-highlighted">{{ $t('kid_challenge.qr_code_option_description') }}</span>
            <div class="flex size-24 items-center justify-center self-center rounded-xl bg-default ring-1 ring-default"><UIcon name="i-lucide-qr-code" class="size-16 text-highlighted" /></div>
          </div>
          <div class="flex flex-col gap-3 rounded-xl border border-dashed border-default bg-default/70 p-4">
            <span class="text-xs font-semibold uppercase text-toned">{{ $t('kid_challenge.option', { number: 3 }) }}</span>
            <span class="text-sm text-highlighted">{{ $t('kid_challenge.code_option_description', { url: 'k-id.com/approve' }) }}</span>
            <span class="self-center rounded-md bg-default px-4 py-2 font-mono text-lg font-semibold tracking-widest text-highlighted ring-1 ring-default">K7Q-4ZP</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <UButton color="neutral" variant="link" size="xs" label="Prototype: the trusted adult approves" @click="approve" />
          <UButton color="neutral" variant="ghost" :label="$t('kid_challenge.do_this_later')" @click="open = false" />
        </div>
      </div>
    </template>
  </UModal>
</template>
