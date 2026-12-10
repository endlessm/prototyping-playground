<!-- @studio-id td9bvchwm55z05hd -->
<!-- @studio-state ftjcwcag7w6fqfqc Date of birth · Before -->
<!-- @studio-state mqjj4y4q92x2zrgx Date of birth · After -->
<!-- @studio-state vb70fpskfwrm24sr Date of birth · After · Spanish -->
<!-- @studio-state 734baks4p3pked6h How to sign up · Before -->
<!-- @studio-state w2ppd06q44q96m0j How to sign up · After -->
<!-- @studio-state q3wde2smc376v90x How to sign up · After · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import HaveAccount from './_parts/HaveAccount.vue'
import Notes from './_parts/Notes.vue'
import house from './_parts/art/threadbare-blue-house.svg'
import tree from './_parts/art/threadbare_tree_patches.svg'
import google from './_parts/art/google.svg'
import microsoft from './_parts/art/microsoft.svg'
import github from './_parts/art/github.svg'
import { AFTER, BEFORE, pick, type L } from './_parts/copy'

// The first two sign-up pages. Today: the date of birth, then how to sign up. After swaps them (how to sign up first,
// then the date of birth), adds "Already have an account? Log in" to both, and takes the doc's copy for the rest.
const props = withDefaults(defineProps<{ screen?: 'dob' | 'options'; after?: boolean; lines?: string[] }>(), {
  screen: 'dob',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const dob = ref('')
const providers = computed(() => [
  { img: google, before: BEFORE.options.google, after: AFTER.options.google },
  { img: microsoft, before: BEFORE.options.microsoft, after: AFTER.options.microsoft },
  { img: github, before: BEFORE.options.github, after: AFTER.options.github },
])
</script>

<script lang="ts">
const OPT = { screen: 'options', after: false, lines: ['Today: the second sign-up page, after the date of birth. It ends with the provider buttons.'] }
const OPT_AFTER = {
  screen: 'options',
  after: true,
  lines: [
    'Proposed order: this is now the first sign-up page. Already have an account? Log in, under the options. The buttons say Continue with, as on log-in.',
  ],
}
const DOB = { screen: 'dob', after: false, lines: ['Today: the first sign-up page. It ends at Continue.'] }
const DOB_AFTER = {
  screen: 'dob',
  after: true,
  lines: [
    'Proposed order: the second page, after choosing how to sign up. The heading names the step, the line under the date says it can’t change later, and Already have an account? Log in sits under Continue.',
  ],
}

export const states = [
  { title: 'How to sign up · Before', props: OPT },
  { title: 'How to sign up · After', props: OPT_AFTER },
  { title: 'How to sign up · After · Spanish', props: OPT_AFTER, system: { locale: 'es' } },
  { title: 'Date of birth · Before', props: DOB },
  { title: 'Date of birth · After', props: DOB_AFTER },
  { title: 'Date of birth · After · Spanish', props: DOB_AFTER, system: { locale: 'es' } },
]
</script>

<template>
  <AccountFrame>
    <template v-if="props.screen === 'dob'">
      <AccountScreen
        v-if="!after"
        :image="house"
        :heading="BEFORE.age.heading"
        :lines="[BEFORE.age.intro, BEFORE.age.desc]"
      >
        <UFormField :label="BEFORE.age.dobLabel" name="birthday">
          <UInput v-model="dob" type="date" icon="i-lucide-calendar" class="w-full" />
        </UFormField>
        <UButton block size="lg" :label="BEFORE.continue" />
      </AccountScreen>
      <AccountScreen v-else :image="house" :heading="t(AFTER.age.heading)" :lines="[t(AFTER.age.desc)]">
        <UFormField :label="t(AFTER.age.dobLabel)" name="birthday" :help="t(AFTER.age.dobHint)">
          <UInput v-model="dob" type="date" icon="i-lucide-calendar" class="w-full" />
        </UFormField>
        <UButton block size="lg" :label="t(AFTER.continue)" />
        <template #footer><HaveAccount /></template>
      </AccountScreen>
    </template>

    <template v-else>
      <AccountScreen v-if="!after" :image="tree" :heading="BEFORE.options.title">
        <UButton block size="lg" icon="i-lucide-mail" :label="BEFORE.options.email" />
        <USeparator />
        <UButton v-for="p in providers" :key="p.before" block size="lg" color="neutral" variant="outline" :label="p.before">
          <template #leading><img :src="p.img" alt="" class="size-5" /></template>
        </UButton>
      </AccountScreen>
      <AccountScreen v-else :image="tree" :heading="t(AFTER.options.title)">
        <UButton block size="lg" icon="i-lucide-mail" :label="t(AFTER.options.email)" />
        <USeparator />
        <UButton v-for="p in providers" :key="p.before" block size="lg" color="neutral" variant="outline" :label="t(p.after)">
          <template #leading><img :src="p.img" alt="" class="size-5" /></template>
        </UButton>
        <template #footer><HaveAccount /></template>
      </AccountScreen>
    </template>
  </AccountFrame>
  <Notes view="loginLink" :title="after ? 'After' : 'Before'" :lines="lines" />
</template>
