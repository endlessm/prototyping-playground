<!-- @studio-id x2aptst1gjgyy0v1 -->
<!-- @studio-state 3g1jv6hh0c53x5hx Adult · Before -->
<!-- @studio-state 4bgwy04gqy3whc97 Adult · After -->
<!-- @studio-state hcmy9bag9xwzpk41 Adult · After · Spanish -->
<!-- @studio-state 4aab3g0wv60d36s5 Teen · Before -->
<!-- @studio-state n5nrbebhyvch3bzm Teen · After -->
<!-- @studio-state 9frbcgckywg902pq Teen · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import Notes from './_parts/Notes.vue'
import knitwitch from './_parts/art/knitwitch_idle.svg'
import shield from './_parts/art/shield.svg'
import { AFTER, BEFORE, SAMPLE, pick, type L } from './_parts/copy'

// The page right after the date of birth. Adults confirm their age; teens go straight to the safety notice. After
// states the real consequence (the date can't change later), and the teen page gets an example, Continue and a way to
// fix the date, like the adult page already has.
const props = withDefaults(defineProps<{ who?: 'adult' | 'teen'; after?: boolean; lines?: string[] }>(), {
  who: 'adult',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
</script>

<script lang="ts">
const ADULT = { who: 'adult', after: false, lines: ['Today: an adult, after entering the date of birth.'] }
const ADULT_AFTER = {
  who: 'adult',
  after: true,
  lines: ['Adult: says what the date is used for and that it can’t change later. Change date of birth replaces Back.'],
}
const TEEN = { who: 'teen', after: false, lines: ['Today: a teen, after entering the date of birth. There is no way back to fix it.'] }
const TEEN_AFTER = {
  who: 'teen',
  after: true,
  lines: ['Teen: an example of what is limited, Continue instead of OK!, and Change date of birth to fix a mistake.'],
}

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
    <template v-if="props.who === 'adult'">
      <AccountScreen
        v-if="!after"
        :image="knitwitch"
        :heading="BEFORE.confirmAge.heading"
        :lines="[BEFORE.confirmAge.description.join(String(SAMPLE.adultAge)), BEFORE.confirmAge.question]"
      >
        <div class="flex gap-3">
          <UButton class="flex-1 justify-center" size="lg" color="neutral" variant="outline" :label="BEFORE.back" />
          <UButton class="flex-1 justify-center" size="lg" :label="BEFORE.confirmAge.confirm" />
        </div>
      </AccountScreen>
      <AccountScreen v-else :image="knitwitch" :heading="t(AFTER.confirmAge.heading)" :lines="[t(AFTER.confirmAge.description)]">
        <UButton block size="lg" :label="t(AFTER.confirmAge.confirm)" />
        <UButton block size="lg" color="neutral" variant="ghost" :label="t(AFTER.changeDob)" />
      </AccountScreen>
    </template>

    <template v-else>
      <AccountScreen
        v-if="!after"
        :image="shield"
        :heading="BEFORE.safety.heading"
        :lines="[BEFORE.safety.body1, BEFORE.safety.body2]"
      >
        <UButton block size="lg" :label="BEFORE.safety.button" />
        <UButton class="self-center" color="neutral" variant="link" :label="BEFORE.safety.learnMore" trailing-icon="i-lucide-external-link" />
      </AccountScreen>
      <AccountScreen
        v-else
        :image="shield"
        :heading="t(AFTER.safety.heading)"
        :lines="[t(AFTER.safety.body1), t(AFTER.safety.example), t(AFTER.safety.body2)]"
      >
        <UButton block size="lg" :label="t(AFTER.continue)" />
        <UButton block size="lg" color="neutral" variant="ghost" :label="t(AFTER.changeDob)" />
        <UButton class="self-center" color="neutral" variant="link" :label="t(AFTER.safety.learnMore)" trailing-icon="i-lucide-external-link" />
      </AccountScreen>
    </template>
  </AccountFrame>
  <Notes view="dob" :title="after ? 'After' : 'Before'" :lines="lines" />
</template>
