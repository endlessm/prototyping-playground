<script setup lang="ts">
import type { FormError } from '@nuxt/ui'
import { reactive, ref, watch } from 'vue'

// Boundary consent (M2b): asked once, at peak motivation, when work or identity is about to leave its container
// (publish a portfolio, post outward, connect GitHub, a custom username or avatar). One yes covers all of them, so
// there are no pending states to manage later. The prototype simulates the parent's answer. Like the app's consent
// challenge, it sits on the gated surface (bg-gating-gradient).
const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ reason: string; unlocks: string }>()
const emit = defineEmits<{ granted: [] }>()
const step = ref<'ask' | 'sent'>('ask')
const form = reactive({ parent: '' })
watch(open, (v) => v && (step.value = 'ask'))
const validate = (): FormError[] => (form.parent.includes('@') ? [] : [{ name: 'parent', message: 'Enter your parent or guardian’s email address.' }])
function approve() {
  emit('granted')
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" :title="props.reason" description="A parent or guardian needs to say yes, once." :ui="{ content: 'bg-gating-gradient', footer: 'justify-end' }">
    <template #body>
      <UForm v-if="step === 'ask'" id="consent" :state="form" :validate="validate" :validate-on="[]" class="flex flex-col gap-4" @submit="step = 'sent'">
        <UAlert color="neutral" variant="soft" icon="i-lucide-shield" :ui="{ icon: 'text-kids' }" :description="`${unlocks} One yes from your parent covers it all: your portfolio, posting outside your cohort, GitHub, and your own username and avatar.`" />
        <UFormField name="parent" label="Parent or guardian’s email"><UInput v-model="form.parent" type="email" placeholder="name@example.com" class="w-full" /></UFormField>
      </UForm>
      <div v-else class="flex flex-col items-center gap-2 py-4 text-center">
        <span class="flex size-12 items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-mail-check" class="size-6 text-primary" /></span>
        <p class="font-heading text-xl font-semibold text-highlighted">We emailed {{ form.parent }}</p>
        <p class="text-sm text-muted">Everything else keeps working while you wait.</p>
      </div>
    </template>
    <template #footer>
      <template v-if="step === 'ask'">
        <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="open = false" />
        <UButton type="submit" form="consent" label="Ask my parent" />
      </template>
      <UButton v-else label="Prototype: parent says yes" icon="i-lucide-flask-conical" @click="approve" />
    </template>
  </UModal>
</template>
