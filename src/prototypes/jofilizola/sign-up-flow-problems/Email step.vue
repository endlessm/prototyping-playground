<!-- @studio-id f6qaxjanmg9n03xk -->
<!-- @studio-state ppmcvghptt7wfz8k Before -->
<!-- @studio-state 8phk3psptz74q7j1 After -->
<!-- @studio-state wfqzrh443kbmnndx After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import Notes from './_parts/Notes.vue'
import key from './_parts/art/set-password.svg'
import { AFTER, BEFORE, pick, type L } from './_parts/copy'

// The email and password step. After says a code is coming and gives each field a label above its placeholder.
const props = withDefaults(defineProps<{ after?: boolean; lines?: string[] }>(), { after: false, lines: () => [] })
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const form = reactive({ email: '', password: '', confirm: '' })
const show = ref(false)
</script>

<script lang="ts">
const BEF = { after: false, lines: ['Today: the fields have placeholders and aria-labels only.'] }
const AFT = { after: true, lines: ['Labels above the fields; the subtitle says a code will be sent to this email.'] }

export const states = [
  { title: 'Before', props: BEF },
  { title: 'After', props: AFT },
  { title: 'After · Spanish', props: AFT, system: { locale: 'es' } },
]
</script>

<template>
  <AccountFrame>
    <AccountScreen v-if="!props.after" :image="key" :heading="BEFORE.email.title" :lines="[BEFORE.email.subtitle]">
      <UInput v-model="form.email" type="email" icon="i-lucide-mail" :placeholder="BEFORE.email.emailPlaceholder" class="w-full" />
      <UInput v-model="form.password" :type="show ? 'text' : 'password'" icon="i-lucide-lock" :placeholder="BEFORE.email.passwordPlaceholder" class="w-full" />
      <UInput v-model="form.confirm" :type="show ? 'text' : 'password'" icon="i-lucide-lock" :placeholder="BEFORE.email.confirmPlaceholder" class="w-full" />
      <div class="flex flex-col gap-1">
        <p class="text-sm font-medium text-default">{{ BEFORE.email.reqHeading }}</p>
        <p v-for="r in BEFORE.email.reqs" :key="r" class="flex items-center gap-2 text-sm text-muted">
          <UIcon name="i-lucide-circle" class="size-3" />{{ r }}
        </p>
      </div>
      <UButton block size="lg" :label="BEFORE.continue" />
    </AccountScreen>

    <AccountScreen v-else :image="key" :heading="t(AFTER.email.title)" :lines="[t(AFTER.email.subtitle)]">
      <UFormField :label="t(AFTER.email.email)" name="email">
        <UInput v-model="form.email" type="email" icon="i-lucide-mail" :placeholder="t(AFTER.email.emailPlaceholder)" class="w-full" />
      </UFormField>
      <UFormField :label="t(AFTER.email.password)" name="password">
        <UInput v-model="form.password" :type="show ? 'text' : 'password'" icon="i-lucide-lock" class="w-full" />
      </UFormField>
      <UFormField :label="t(AFTER.email.confirm)" name="confirm">
        <UInput v-model="form.confirm" :type="show ? 'text' : 'password'" icon="i-lucide-lock" class="w-full" />
      </UFormField>
      <div class="flex flex-col gap-1">
        <p class="text-sm font-medium text-default">{{ t(AFTER.email.reqHeading) }}</p>
        <p v-for="r in AFTER.email.reqs" :key="r.en" class="flex items-center gap-2 text-sm text-muted">
          <UIcon name="i-lucide-circle" class="size-3" />{{ t(r) }}
        </p>
      </div>
      <UButton block size="lg" :label="t(AFTER.continue)" />
    </AccountScreen>
  </AccountFrame>
  <Notes view="emailStep" :title="props.after ? 'After' : 'Before'" :lines="lines" />
</template>
