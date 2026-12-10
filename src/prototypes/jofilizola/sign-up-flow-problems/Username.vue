<!-- @studio-id qjctnrn75r69cet7 -->
<!-- @studio-state 5byc7j57jsermjkd Adult · Before -->
<!-- @studio-state k9m1sgn0rsvs1w83 Adult · After -->
<!-- @studio-state x5k4j4fvtpdyzt2k Adult · After · Spanish -->
<!-- @studio-state 5p1t5h13sx992bys Teen · Before -->
<!-- @studio-state wqy9mb7va6ewyqr2 Teen · After -->
<!-- @studio-state vehva308m9zbmn9a Teen · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import Notes from './_parts/Notes.vue'
import house from './_parts/art/threadbare-blue-house.svg'
import { AFTER, BEFORE, pick, SAMPLE, type L } from './_parts/copy'

// The profile step. Today it shows the base (BraveBadger) and the account gets a number added later (BraveBadger426).
// After shows the final username, says what it's for, and tells teens why they can't type their own.
const props = withDefaults(defineProps<{ teen?: boolean; after?: boolean; lines?: string[] }>(), {
  teen: false,
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const form = reactive({
  username: props.after ? SAMPLE.username : SAMPLE.base,
  first: '',
  last: '',
})
</script>

<script lang="ts">
const ADULT = {
  teen: false,
  after: false,
  lines: ['Today, adult: the field shows BraveBadger. Keep it and the account is BraveBadger426, which this step never shows.'],
}
const ADULT_AFTER = { teen: false, after: true, lines: ['Adult: the final username, with what it’s for. They can still type their own.'] }
const TEEN = {
  teen: true,
  after: false,
  lines: ['Today, teen: the same field, read-only, with no reason. The account is BraveBadger426.'],
}
const TEEN_AFTER = { teen: true, after: true, lines: ['Teen: the final username, read-only, and why. Get another picks a new one.'] }

export const states = [
  { title: 'Adult · Before', props: ADULT },
  { title: 'Adult · After', props: ADULT_AFTER },
  { title: 'Adult · After · Spanish', props: ADULT_AFTER, system: { locale: 'es' } },
  { title: 'Teen · Before', props: TEEN },
  { title: 'Teen · After', props: TEEN_AFTER },
  { title: 'Teen · After · Spanish', props: TEEN_AFTER, system: { locale: 'es' } },
]
</script>

<template>
  <AccountFrame>
    <AccountScreen v-if="!props.after" :image="house" :heading="BEFORE.profile.title" :lines="[BEFORE.profile.subtitle]">
      <div class="flex gap-2">
        <UInput
          v-model="form.username"
          icon="i-lucide-user"
          :placeholder="BEFORE.profile.usernamePlaceholder"
          :readonly="props.teen"
          class="flex-1"
        />
        <UButton color="neutral" variant="outline" icon="i-lucide-refresh-cw" :label="BEFORE.profile.generate" />
      </div>
      <UInput v-model="form.first" :placeholder="BEFORE.profile.first" class="w-full" />
      <UInput v-model="form.last" :placeholder="BEFORE.profile.last" class="w-full" />
      <UButton block size="lg" :label="BEFORE.continue" />
    </AccountScreen>

    <AccountScreen v-else :image="house" :heading="t(AFTER.profile.title)" :lines="[t(AFTER.profile.subtitle)]">
      <UFormField
        :label="t(AFTER.profile.username)"
        name="username"
        :help="t(props.teen ? AFTER.profile.teenHint : AFTER.profile.usernameHint)"
      >
        <div class="flex gap-2">
          <UInput
            v-model="form.username"
            icon="i-lucide-user"
            :readonly="props.teen"
            :trailing-icon="props.teen ? 'i-lucide-lock' : undefined"
            class="flex-1"
          />
          <UButton color="neutral" variant="outline" icon="i-lucide-refresh-cw" :label="t(AFTER.profile.getAnother)" />
        </div>
      </UFormField>
      <UFormField :label="t(AFTER.profile.first)" name="first">
        <UInput v-model="form.first" class="w-full" />
      </UFormField>
      <UFormField :label="t(AFTER.profile.last)" name="last">
        <UInput v-model="form.last" class="w-full" />
      </UFormField>
      <UButton block size="lg" :label="t(AFTER.continue)" />
    </AccountScreen>
  </AccountFrame>
  <Notes view="username" :title="props.after ? 'After' : 'Before'" :lines="lines" />
</template>
