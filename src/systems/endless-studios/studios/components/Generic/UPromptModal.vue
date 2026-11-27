<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { z } from 'zod'

const schema = z.object({
  text: z.string().optional(),
})

type Schema = z.output<typeof schema>

defineProps<{
  title?: string
  label?: string
  confirmText?: string
  cancelText?: string
}>()

const emit = defineEmits(['close'])

const formId = useId()

const state = reactive<Partial<Schema>>({
  text: '',
})

const onFormSubmit = (event: FormSubmitEvent<Schema>) => {
  emit('close', event.data.text)
}
</script>

<template>
  <UModal
    :description="title"
    :ui="{
      close: 'hidden',
      footer: 'justify-end',
      description: 'text-center text-lg font-normal',
    }"
  >
    <template #title></template>
    <template #body>
      <UForm
        :id="formId"
        :schema="schema"
        :state="state"
        @submit="onFormSubmit"
      >
        <UFormField name="text" :label="label">
          <UInput v-model="state.text" class="w-full"></UInput>
        </UFormField>
      </UForm>
    </template>
    <template #footer>
      <UButton color="neutral" variant="outline" @click="$emit('close')">
        {{ cancelText || $t('cancel') }}
      </UButton>
      <UButton type="submit" :form="formId">
        {{ confirmText || $t('confirm') }}
      </UButton>
    </template>
  </UModal>
</template>
