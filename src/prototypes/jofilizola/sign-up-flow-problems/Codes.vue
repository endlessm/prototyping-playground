<!-- @studio-id hazswsmtfjj9sb6z -->
<!-- @studio-state 6sn40a93f9mk9x56 I have a code, signed out · Before -->
<!-- @studio-state v3gf2d24h9j1dt62 I have a code, signed out · After -->
<!-- @studio-state b8xtwgqc5pg0je7s I have a code, signed out · After · Spanish -->
<!-- @studio-state waj26949ppy9dr20 Mistyped code in a sign-up link · Before -->
<!-- @studio-state enhgp2w13zdqe0t9 Mistyped code in a sign-up link · After -->
<!-- @studio-state qnvtsr2gn72f9ac8 Mistyped code in a sign-up link · After · Spanish -->
<!-- @studio-state ys4aq9a6rr3cddye Code link, signed in · Before -->
<!-- @studio-state 89fzg8tnc8n50x3g Code link, signed in · After, joined -->
<!-- @studio-state rt281xyxwws5eqq7 Code link, signed in · After, joined · Spanish -->
<!-- @studio-state xdqjhfsgsfzvc1b2 Code link, signed in · After, didn’t work -->
<!-- @studio-state pgfatfskg4dd88mq Code link, signed in · After, didn’t work · Spanish -->
<script setup lang="ts">
import AccountFrame from './_parts/AccountFrame.vue'
import AccountScreen from './_parts/AccountScreen.vue'
import AppError from './_parts/AppError.vue'
import HaveAccount from './_parts/HaveAccount.vue'
import HomeStandIn from './_parts/HomeStandIn.vue'
import Notes from './_parts/Notes.vue'
import tree from './_parts/art/threadbare_tree_patches.svg'
import google from './_parts/art/google.svg'
import microsoft from './_parts/art/microsoft.svg'
import github from './_parts/art/github.svg'
import { AFTER, BEFORE, pick, SAMPLE, type L } from './_parts/copy'

// Three ways a code gets lost. Signed out, I have a code goes straight to log-in; After asks for the code first and
// keeps it. A mistyped code in a sign-up link stops sign-up; After carries on without it and says so. Signed in, a code
// link says nothing; After says whether it worked.
type Case = 'signedOut' | 'badLink' | 'joined' | 'failed' | 'linkToday'
const props = withDefaults(defineProps<{ case?: Case; after?: boolean; lines?: string[] }>(), {
  case: 'signedOut',
  after: false,
  lines: () => [],
})
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const open = ref(props.case === 'signedOut' && props.after)
const code = ref(SAMPLE.code)
const providers = [
  { img: google, label: AFTER.options.google },
  { img: microsoft, label: AFTER.options.microsoft },
  { img: github, label: AFTER.options.github },
]

const toast = useToast()
onMounted(() => {
  if (!props.after) return
  if (props.case === 'joined') toast.add({ title: t(AFTER.codes.joined), color: 'success', icon: 'i-lucide-circle-check', duration: 600000 })
  if (props.case === 'failed') toast.add({ title: t(AFTER.codes.failed), color: 'error', icon: 'i-lucide-circle-x', duration: 600000 })
})
</script>

<script lang="ts">
const OUT = {
  case: 'signedOut',
  after: false,
  lines: ['Today, signed out: I have a code goes straight to log-in. Nothing asks for the code again afterwards.'],
}
const OUT_AFTER = {
  case: 'signedOut',
  after: true,
  lines: ['Signed out: I have a code asks for the code first, then offers Log in and Sign up, and keeps the code through either.'],
}
const BAD = {
  case: 'badLink',
  after: false,
  lines: ['Today: a sign-up link with a mistyped code (TB7K24) ends on the app’s log-in error page, and sign-up never starts.'],
}
const BAD_AFTER = {
  case: 'badLink',
  after: true,
  lines: ['A mistyped code: sign-up starts anyway, and the first page (How to sign up, in the proposed order) says the code didn’t work.'],
}
const LINK = { case: 'linkToday', after: false, lines: ['Today, signed in: a code link brings you home with no message, whether it worked or not.'] }
const JOINED = { case: 'joined', after: true, lines: ['Signed in, the code worked: a toast names what you joined.'] }
const FAILED = { case: 'failed', after: true, lines: ['Signed in, the code didn’t work: a toast says so and what to do.'] }
const SIGNED_OUT = { shell: true, user: null }
const BELL = { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } }
const SIGNED_IN = { shell: true, sample: BELL }

export const states = [
  { title: 'I have a code, signed out · Before', props: OUT, system: SIGNED_OUT },
  { title: 'I have a code, signed out · After', props: OUT_AFTER, system: SIGNED_OUT },
  { title: 'I have a code, signed out · After · Spanish', props: OUT_AFTER, system: { ...SIGNED_OUT, locale: 'es' } },
  { title: 'Mistyped code in a sign-up link · Before', props: BAD },
  { title: 'Mistyped code in a sign-up link · After', props: BAD_AFTER },
  { title: 'Mistyped code in a sign-up link · After · Spanish', props: BAD_AFTER, system: { locale: 'es' } },
  { title: 'Code link, signed in · Before', props: LINK, system: SIGNED_IN },
  { title: 'Code link, signed in · After, joined', props: JOINED, system: SIGNED_IN },
  { title: 'Code link, signed in · After, joined · Spanish', props: JOINED, system: { ...SIGNED_IN, locale: 'es' } },
  { title: 'Code link, signed in · After, didn’t work', props: FAILED, system: SIGNED_IN },
  { title: 'Code link, signed in · After, didn’t work · Spanish', props: FAILED, system: { ...SIGNED_IN, locale: 'es' } },
]
</script>

<template>
  <template v-if="props.case === 'badLink'">
    <AppError v-if="!after" :heading="BEFORE.callback.failed" :message="BEFORE.callback.badCode" :button="BEFORE.callback.tryAgain" />
    <AccountFrame v-else>
      <AccountScreen :image="tree" :heading="t(AFTER.options.title)">
        <UAlert color="warning" variant="subtle" icon="i-lucide-ticket-x" :title="t(AFTER.age.badCode)" />
        <UButton block size="lg" icon="i-lucide-mail" :label="t(AFTER.options.email)" />
        <USeparator />
        <UButton v-for="p in providers" :key="p.img" block size="lg" color="neutral" variant="outline" :label="t(p.label)">
          <template #leading><img :src="p.img" alt="" class="size-5" /></template>
        </UButton>
        <template #footer><HaveAccount /></template>
      </AccountScreen>
    </AccountFrame>
  </template>

  <template v-else>
    <HomeStandIn :after="props.after" @open="open = props.after" />
    <UModal v-model:open="open" :title="t(AFTER.codes.modalTitle)" :description="t(AFTER.codes.modalBody)">
      <template #body>
        <UFormField :label="t(AFTER.codes.modalLabel)" name="code">
          <UInput v-model="code" class="w-full" />
        </UFormField>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-3">
          <UButton color="neutral" variant="outline" :label="t(AFTER.codes.signUp)" />
          <UButton :label="t(AFTER.logIn)" />
        </div>
      </template>
    </UModal>
  </template>
  <Notes view="codes" :title="props.after ? 'After' : 'Before'" :lines="lines" />
</template>
