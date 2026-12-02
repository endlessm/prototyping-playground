<script setup lang="ts">
import { computed, ref } from 'vue'

// The app's k-ID consent challenge, an approximation since KIDChallengeModal isn't in this system's copy, built from
// its kid_challenge strings: three ways for a trusted adult to finish setup (email, QR code, or a code at k-ID's
// site), and Do this later. It takes the Modal page's shape (title and description, body, buttons in the footer) and
// sits on the gating gradient, as gated surfaces do (App conventions, Gated actions; Figma: Restricted Content, kID
// Interactions). The QR code and code are samples.
const open = defineModel<boolean>('open', { default: false })
const props = defineProps<{ action: string; pending: boolean }>()
const emit = defineEmits<{ request: []; simulate: [] }>()

const email = ref('')
const validEmail = computed(() => /.+@.+\..+/.test(email.value))

// A stand-in QR code: a fixed pattern with the three finder squares.
const QR = Array.from({ length: 21 * 21 }, (_, i) => {
  const x = i % 21
  const y = Math.floor(i / 21)
  const finder = (fx: number, fy: number) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7
  if (finder(0, 0) || finder(14, 0) || finder(0, 14)) {
    const lx = x % 14 === x ? x : x - 14
    const ly = y % 14 === y ? y : y - 14
    const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6
    const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4
    return ring || core
  }
  return (x * 7 + y * 13 + x * y) % 5 < 2
})

function send() {
  if (!validEmail.value) return
  emit('request')
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="$t('kid_challenge.title')"
    :description="$t('kid_challenge.description', { action: props.action })"
    :ui="{ content: 'max-w-2xl bg-gating-gradient', body: 'flex flex-col gap-4', footer: 'justify-end' }"
  >
    <template #body>
      <UCard v-if="pending" variant="bordered" :ui="{ body: 'flex flex-col items-center gap-2 text-center' }">
        <UIcon name="i-lucide-mail-check" class="size-6 text-kids" />
        <p class="text-sm font-semibold text-highlighted">Request sent. We’ll let you know when your trusted adult says yes.</p>
        <UButton size="xs" variant="link" color="neutral" label="(Prototype) Trusted adult approves" @click="emit('simulate')" />
      </UCard>

      <div v-else class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <UCard variant="bordered" :ui="{ body: 'flex flex-col gap-2 sm:p-4' }">
          <p class="text-xs font-semibold text-toned uppercase">{{ $t('kid_challenge.option', { number: 1 }) }}</p>
          <p class="text-sm text-default">{{ $t('kid_challenge.email_option_description') }}</p>
          <UInput v-model="email" type="email" size="sm" placeholder="name@example.com" :aria-label="$t('kid_challenge.email_option_description')" />
          <UButton size="sm" class="justify-center" label="Send" :disabled="!validEmail" @click="send" />
        </UCard>
        <UCard variant="bordered" :ui="{ body: 'flex flex-col items-center gap-2 text-center sm:p-4' }">
          <p class="self-start text-xs font-semibold text-toned uppercase">{{ $t('kid_challenge.option', { number: 2 }) }}</p>
          <p class="text-sm text-default">{{ $t('kid_challenge.qr_code_option_description') }}</p>
          <svg viewBox="0 0 21 21" class="size-24 text-highlighted" shape-rendering="crispEdges" role="img" aria-label="QR code">
            <template v-for="(on, i) in QR" :key="i"><rect v-if="on" :x="i % 21" :y="Math.floor(i / 21)" width="1" height="1" fill="currentColor" /></template>
          </svg>
        </UCard>
        <UCard variant="bordered" :ui="{ body: 'flex flex-col gap-2 sm:p-4' }">
          <p class="text-xs font-semibold text-toned uppercase">{{ $t('kid_challenge.option', { number: 3 }) }}</p>
          <p class="text-sm text-default">{{ $t('kid_challenge.code_option_description', { url: 'k-id.com/consent' }) }}</p>
          <p class="rounded-lg bg-elevated py-2 text-center font-mono text-lg font-bold tracking-widest text-highlighted">K7P-4QX</p>
        </UCard>
      </div>
    </template>
    <template #footer>
      <UButton color="neutral" variant="outline" :label="$t('kid_challenge.do_this_later')" @click="open = false" />
    </template>
  </UModal>
</template>
