<!-- @studio-id jf4kbw4a8272rsa2 -->
<!-- @studio-state v9gmjg49g1a92rew For educators -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Screen from './_parts/Screen.vue'

// Safety and privacy, in plain language, for parents and educators (Joana, 15 Dec 2026: a footer link to "the terms
// and conditions and all the legal stuff we've been working on in plain language"). It retells this prototype's
// consent model (the boundary model in the "Onboarding Flows (WIP)" spec): date of birth first, real names never
// asked, assigned usernames for young learners, one parent's yes when work leaves its group, restricted (NDPA) class
// accounts, k-ID for consent. Each section links to the full legal text: Terms of Use and Privacy Policy at
// about.endlessstudios.com, the Community Code of Conduct on GitHub. Proposed: the tier-2 (closed cohort) legal pass
// is still open in the spec, so this page is a draft for legal review, not the legal text.
const props = defineProps<{ tab?: 'parents' | 'educators' }>()
const who = ref<'parents' | 'educators'>(props.tab ?? 'parents')
const TABS = [
  { value: 'parents', label: 'For parents and guardians', icon: 'i-lucide-heart-handshake' },
  { value: 'educators', label: 'For educators and schools', icon: 'i-lucide-school' },
]
const LEGAL = [
  { title: 'Terms of Use', line: 'The agreement for using the Workshop.', url: 'https://about.endlessstudios.com/terms', icon: 'i-lucide-scroll-text' },
  { title: 'Privacy Policy', line: 'What we collect, why, and for how long.', url: 'https://about.endlessstudios.com/privacy', icon: 'i-lucide-lock' },
  { title: 'Community Code of Conduct', line: 'How everyone treats each other here.', url: 'https://github.com/Endless-Access-Community/.github/blob/main/CODE_OF_CONDUCT.md', icon: 'i-lucide-handshake' },
]
const PROMISES = [
  { icon: 'i-lucide-user-x', title: 'We never ask for a real name', line: 'Makers go by a username. Under 18, we pick a safe one for them.' },
  { icon: 'i-lucide-message-circle-off', title: 'No private messages', line: 'Makers talk in public comments and groups that are moderated.' },
  { icon: 'i-lucide-eye-off', title: 'Young makers’ work stays private', line: 'Until a parent says yes, it stays inside their group.' },
  { icon: 'i-lucide-shield-check', title: 'People check what’s posted', line: 'Moderators review reports, and every decision can be reversed.' },
]
const PARENTS = [
  { q: 'What does my child need to sign up?', a: 'Their date of birth, an email and a password. We ask the date of birth first, so we know which protections apply. It’s never shown on their profile. We never ask for a real name, a photo or an address.' },
  { q: 'When do you ask me for permission?', a: 'Only when your child’s work or identity would leave their group: publishing a portfolio, posting outside their cohort, connecting GitHub, or choosing their own username or picture. You say yes once, and it covers all of these. Until then, everything they make stays private.' },
  { q: 'What if my child joins a live class run by Endless?', a: 'Then we ask before they take part, because the class meets live. We send you an email. Their place is held until you answer.' },
  { q: 'How do I give or take back permission?', a: 'We use k-ID, a service that checks you’re a parent or guardian. You can change your answer at any time, and we’ll make your child’s work private again.' },
  { q: 'Can I see or delete my child’s data?', a: 'Yes. Write to help@endlessstudios.com and we’ll send you what we hold, or delete it. Deleting an account removes their name from everything they made.' },
  { q: 'Is it free?', a: 'Yes. Playing, making and learning in the Workshop are free. Paid bounties are only for adults, 18 and over, on a separate site.' },
]
const EDUCATORS = [
  { q: 'Do my students need their own accounts?', a: 'No. Under a data protection agreement (in the US, the NDPA), your school gets restricted class accounts. No student email, no consent step: the class code is all they need.' },
  { q: 'Who can see my students’ work?', a: 'Only you and their class. A restricted class is invisible to the rest of the Workshop. Nothing a student makes leaves the class unless you share it.' },
  { q: 'What about students in an open program?', a: 'Students under 18 can take part right away. Their work stays inside the cohort until a parent says yes, once.' },
  { q: 'What data do you collect, and why?', a: 'Usernames, progress, XP and the work students submit, so they can earn certificates and badges. We don’t sell data and we don’t show ads.' },
  { q: 'Can I sign a data protection agreement?', a: 'Yes. We sign state and district agreements, including the NDPA. Ask us at help@endlessstudios.com.' },
  { q: 'What if something goes wrong?', a: 'Report it from any post or comment. Our moderators review it, and you’ll hear back. For urgent safety concerns, write to help@endlessstudios.com.' },
]
const faqs = computed(() => (who.value === 'parents' ? PARENTS : EDUCATORS).map((f, i) => ({ label: f.q, content: f.a, value: `${who.value}-${i}` })))
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
export const states = [{ title: 'For educators', props: { tab: 'educators' }, system: frame() }]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-10 pb-8">
        <header class="flex max-w-3xl flex-col gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-sm font-medium text-muted">Safety and privacy</span>
            <UBadge color="neutral" variant="outline" size="sm" label="Proposed · draft for legal review" />
          </div>
          <h1 class="text-3xl text-highlighted md:text-4xl">How we keep young makers safe</h1>
          <p class="text-base text-muted">The Workshop is for makers 13 and up, and for younger ones through their school. Here’s what that means, in plain words. The full legal text is linked at the end.</p>
        </header>

        <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="p in PROMISES" :key="p.title">
            <UCard variant="bordered" class="h-full" :ui="{ body: 'flex flex-col gap-3' }">
              <span class="flex size-9 items-center justify-center rounded-md bg-kids/10"><UIcon :name="p.icon" class="size-5 text-kids" /></span>
              <div class="flex flex-col gap-1">
                <h2 class="text-base text-highlighted">{{ p.title }}</h2>
                <p class="text-sm text-muted">{{ p.line }}</p>
              </div>
            </UCard>
          </li>
        </ul>

        <section class="flex flex-col gap-4" aria-labelledby="questions">
          <h2 id="questions" class="text-lg text-highlighted">Questions people ask</h2>
          <UTabs v-model="who" :items="TABS" :content="false" color="neutral" variant="link" class="w-full" />
          <UCard variant="bordered" :ui="{ body: 'py-1 sm:py-1' }">
            <UAccordion :key="who" :items="faqs" type="multiple" :default-value="[`${who}-0`]" :ui="{ trigger: 'text-base font-medium text-highlighted', body: 'text-sm text-muted' }" />
          </UCard>
        </section>

        <section class="flex flex-col gap-4" aria-labelledby="legal">
          <div class="flex flex-col gap-1">
            <h2 id="legal" class="text-lg text-highlighted">The full legal text</h2>
            <p class="text-sm text-muted">What these pages say, in full. If anything here and there differs, the legal text is what counts.</p>
          </div>
          <ul class="grid grid-cols-1 gap-4 md:grid-cols-3">
            <li v-for="l in LEGAL" :key="l.title">
              <a :href="l.url" target="_blank" rel="noopener" class="group flex h-full items-center gap-3 rounded-xl bg-default p-4 no-underline ring-1 ring-default transition-colors duration-150 hover:ring-accented focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none">
                <span class="flex size-10 flex-none items-center justify-center rounded-lg bg-elevated"><UIcon :name="l.icon" class="size-5 text-toned" /></span>
                <span class="flex min-w-0 flex-1 flex-col">
                  <span class="text-base font-semibold text-highlighted">{{ l.title }}</span>
                  <span class="text-sm text-muted">{{ l.line }}</span>
                </span>
                <UIcon name="i-lucide-arrow-up-right" class="size-4 flex-none text-dimmed group-hover:text-highlighted" />
              </a>
            </li>
          </ul>
        </section>

        <UAlert color="neutral" variant="subtle" icon="i-lucide-mail" title="Still have a question?" description="Write to help@endlessstudios.com. A person reads every message." />
      </div>
    </AppSimplePage>
  </Screen>
</template>
