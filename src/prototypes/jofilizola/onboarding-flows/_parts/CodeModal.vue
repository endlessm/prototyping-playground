<script setup lang="ts">
import type { FormError } from '@nuxt/ui'
import { reactive } from 'vue'
import { usePrototypeNavigate } from '#studio/prototype'
import { CODES, type Code } from './data'
import { useOnboarding } from './useOnboarding'

// Join with a partner code (Flows 1a and 1b): the wall is the invite. A restricted (NDPA) learner is pre-provisioned
// by the institution, so the code goes straight to the cohort with no sign-up form. A non-restricted learner signs up
// (M1) and comes back to the cohort. Neither needs parental consent: the partner placed them there.
const open = defineModel<boolean>('open', { required: true })
const navigate = usePrototypeNavigate()
const { s, joinRestricted, resume } = useOnboarding()
const form = reactive({ code: '' })
const key = () => form.code.trim().toUpperCase() as Code

const validate = (): FormError[] => {
  if (!form.code.trim()) return [{ name: 'code', message: 'Enter the code you were given.' }]
  if (!(key() in CODES)) return [{ name: 'code', message: 'We don’t know that code. Check it with whoever gave it to you.' }]
  return []
}

function join() {
  const k = key()
  open.value = false
  if (CODES[k].kind === 'restricted') {
    joinRestricted(k)
    navigate('Cohort')
  } else if (s.signedIn) navigate(resume({ kind: 'code', code: k }))
  else s.wall = { kind: 'code', code: k }
}
</script>

<template>
  <UModal v-model:open="open" title="Join with a code" description="Your teacher, school or club gives you this code." :ui="{ footer: 'justify-end' }">
    <template #body>
      <UForm id="join-code" :state="form" :validate="validate" :validate-on="[]" class="flex flex-col gap-4" @submit="join">
        <UFormField name="code" label="Join code">
          <UInput v-model="form.code" placeholder="ABCD-1234" class="w-full" size="lg" />
        </UFormField>
        <UCard variant="soft">
          <div class="flex flex-col gap-2">
            <span class="text-xs font-semibold text-highlighted">Prototype codes</span>
            <button
              v-for="(c, k) in CODES"
              :key="k"
              type="button"
              class="flex items-center justify-between gap-3 rounded-md border border-default bg-default px-3 py-2 text-left hover:bg-accented/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              @click="form.code = k"
            >
              <span class="font-mono text-sm text-highlighted">{{ k }}</span>
              <span class="text-xs text-muted">{{ c.kind === 'restricted' ? 'Restricted school account (1a)' : 'Partner club, closed cohort (1b)' }}</span>
            </button>
          </div>
        </UCard>
      </UForm>
    </template>
    <template #footer>
      <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="open = false" />
      <UButton type="submit" form="join-code" :label="$t('join')" />
    </template>
  </UModal>
</template>
