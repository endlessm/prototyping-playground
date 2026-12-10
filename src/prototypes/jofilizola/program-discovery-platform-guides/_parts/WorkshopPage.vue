<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import CatalogCard from './CatalogCard.vue'
import EducatorAccountModal from './EducatorAccountModal.vue'
import KeepGoingCard from './KeepGoingCard.vue'
import Tb from './Tb.vue'
import { FOLDER, ORG, programArt, programs, type Audience } from './programs'
import { cohortStatusColor, cohortStatusKey, type CohortStatus } from './status'

// Proposed: the Workshop page (the app's Home, renamed). Laid out after the Studios AI home page
// (studios-ai.netlify.app): a hero, "What brings you here?" for guests, programs to start, a feed of what's new, and a
// right rail with events, bounties and the access code, inside the app's frame (shell) and AppSimplePage. Each
// audience sees what fits them: a learner in an organization sees the program they're in, an educator sees their
// cohort. Events, posts and bounties are samples.
const props = defineProps<{ audience: Audience }>()
const folder = computed(() => FOLDER[props.audience])
const { $auth } = useNuxtApp()
const firstName = computed(() => ($auth.user?.first_name as string | undefined) ?? '')
const teachOpen = ref(false)
const href = usePrototypeArtifactHref()
const heroHref = computed(() =>
  href(props.audience === 'org' || props.audience === 'educator' ? `${folder.value}/About Core Threadbare` : `${folder.value}/Catalogue`),
)

const byId = (id: string) => programs.find((p) => p.id === id)!
const heroArt = programArt(byId('core-threadbare'))
const cohortArt = programArt(byId('core-threadbare'))
const cohortStatus: CohortStatus = 'in_progress'

const hero = computed(() => {
  switch (props.audience) {
    case 'guest':
      return { eyebrow: 'Workshop', title: 'Come play.', line: 'Play as many games as you like, then build one yourself. We’ll show you every step. No account needed to start.', cta: 'Get started' }
    case 'educator':
      return { eyebrow: ORG, title: `Welcome back, ${firstName.value}.`, line: 'Your cohort meets on Wednesday. Session 5 is ready to run, with slides and the playbook.', cta: 'Open your cohort' }
    case 'org':
      return { eyebrow: ORG, title: `Welcome back, ${firstName.value}.`, line: 'You’re 5 workshops into Explore: Threadbare. Pick up where you left off.', cta: 'Continue learning' }
    default:
      return { eyebrow: 'Workshop', title: `Welcome back, ${firstName.value}.`, line: 'Play something new, start a program, or make your own game. Every task you finish earns XP.', cta: 'Find a program' }
  }
})

// Each reason is a link (to the catalogue, or out to the contributions site) or, for teaching, a button that opens
// the educator dialog.
const reasons = [
  { want: 'Learn to make games', line: 'Join a program or workshop and learn alongside other creators.', icon: 'i-lucide-gamepad-2', to: 'Catalogue' },
  { want: 'Teach game making', line: 'Bring game making to your learners with training, materials and fellow educators.', icon: 'i-lucide-presentation', teach: true },
  { want: 'Help make the games', line: 'Contribute to real games alongside the makers behind them.', icon: 'i-lucide-git-pull-request', href: 'https://contributions.endlessstudios.com/' },
] as const
const clickable =
  'group block h-full rounded-2xl text-start no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary'

const starters = computed(() =>
  props.audience === 'educator' ? [byId('core-threadbare'), byId('endless-access-facilitators')] : [byId('explore-threadbare'), byId('core-threadbare')],
)

type Kind = 'announcements' | 'updates' | 'boards'
const feedTab = ref<'all' | Kind>('all')
const feedTabs = [
  { label: 'All', value: 'all' },
  { label: 'Announcements', value: 'announcements' },
  { label: 'Game updates', value: 'updates' },
  { label: 'Program boards', value: 'boards' },
]
const posts: { author: string; initials: string; role?: string; when: string; kind: Kind; text: string; likes: number; reply?: { author: string; text: string } }[] = [
  { author: 'Endless Studios', initials: 'ES', when: 'Today', kind: 'announcements', text: 'Creator Jam 2026 registration is open! Team up, build a game in 48 hours, and demo it at the summer showcase. Spots are limited.', likes: 132, reply: { author: 'mika.builds', text: 'Count me in! Anyone looking for an artist teammate?' } },
  { author: 'Threadbare team', initials: 'TB', when: 'Yesterday', kind: 'updates', text: 'v0.9 “Loom” is live: the weaving minigame ships today, plus smoother sheep pathfinding and 12 community-made quilt patterns.', likes: 87, reply: { author: 'Endstar team', text: 'Loom minigame looks great, congrats on the ship!' } },
  { author: 'Mx. Rivera', initials: 'MR', role: 'Mentor', when: 'Yesterday', kind: 'boards', text: 'Week 3 brief is up: block out one core mechanic in grey boxes before Friday’s playtest. Bring one question about your game loop to the session.', likes: 24, reply: { author: 'creator', text: 'Does grey-boxing mean no textures at all?' } },
  { author: 'Endstar team', initials: 'EN', when: '3 days ago', kind: 'updates', text: 'Endstar 1.4 adds remixable sample worlds: open any featured world, press Remix, and make it yours.', likes: 63 },
]
const shownPosts = computed(() => posts.filter((p) => feedTab.value === 'all' || p.kind === feedTab.value))

const events = [
  { month: 'Jul', day: '22', title: 'Creator Jam kickoff', meta: 'Community event · 4:00 PM' },
  { month: 'Jul', day: '24', title: 'Playtest build due', meta: 'Core: Threadbare · task deadline' },
  { month: 'Jul', day: '28', title: 'Threadbare v1.0 milestone', meta: 'GitHub · threadbare' },
  { month: 'Aug', day: '01', title: 'Summer Show & Tell', meta: 'Community event · live demos' },
]
const bounties = [
  { title: 'Design a boss intro cutscene', game: 'Ink Drinker', pay: '$40' },
  { title: 'Fix double-jump collision bug', game: 'Pixel Racer', pay: '$25' },
  { title: 'Compose a 30s title theme', game: 'Star Weaver', pay: '$60' },
]

const eyebrow = 'text-xs font-semibold tracking-wide text-muted uppercase'
</script>

<template>
  <AppSimplePage>
    <template #hero>
      <!-- Hero: the page's one primary action, beside a Threadbare scene -->
      <UCard variant="outline" class="overflow-hidden" :ui="{ body: 'grid p-0 sm:p-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]' }">
        <section class="flex flex-col items-start gap-5 p-8 md:p-10" aria-labelledby="w-hero">
          <span :class="eyebrow">{{ hero.eyebrow }}</span>
          <h1 id="w-hero" class="text-4xl font-semibold text-highlighted md:text-5xl">{{ hero.title }}</h1>
          <p class="max-w-md text-lg text-toned"><Tb :text="hero.line" /></p>
          <div class="flex flex-wrap gap-3">
            <UButton size="xl" :label="hero.cta" trailing-icon="i-lucide-arrow-right" :to="heroHref" class="no-underline" />
            <UButton v-if="audience === 'guest'" size="xl" color="neutral" variant="outline" label="I'm an educator" @click="teachOpen = true" />
          </div>
        </section>
        <img v-if="heroArt" :src="heroArt.src" alt="" class="h-56 w-full object-cover [image-rendering:pixelated] md:h-full" :style="{ objectPosition: heroArt.position }" />
      </UCard>
    </template>

    <div class="flex flex-col gap-12">
      <!-- Guests: what brings you here -->
      <section v-if="audience === 'guest'" class="flex flex-col gap-5" aria-labelledby="w-who">
        <h2 id="w-who" class="text-3xl font-semibold text-highlighted">What brings you here?</h2>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <template v-for="r in reasons" :key="r.want">
            <component
              :is="'to' in r ? PrototypeLink : 'href' in r ? 'a' : 'button'"
              v-bind="'to' in r ? { to: `${folder}/${r.to}` } : 'href' in r ? { href: r.href, target: '_blank', rel: 'noopener' } : { type: 'button' }"
              :class="clickable"
              @click="'teach' in r ? (teachOpen = true) : undefined"
            >
              <UCard variant="outline" class="h-full transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex h-full flex-col gap-2' }">
                <span class="flex size-10 items-center justify-center rounded-md bg-elevated"><UIcon :name="r.icon" class="size-5 text-primary" /></span>
                <span class="mt-3" :class="eyebrow">I want to</span>
                <span class="font-heading text-xl font-semibold text-highlighted">{{ r.want }}</span>
                <span class="mb-4 text-sm text-toned">{{ r.line }}</span>
                <UIcon
                  :name="'href' in r ? 'i-lucide-external-link' : 'i-lucide-arrow-right'"
                  class="mt-auto size-5 self-end text-highlighted transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </UCard>
            </component>
          </template>
        </div>
      </section>

      <!-- Learner in an organization: keep going -->
      <section v-if="audience === 'org'" class="flex flex-col gap-5" aria-labelledby="w-keep">
        <div class="flex flex-col gap-2">
          <span :class="eyebrow">Your path</span>
          <h2 id="w-keep" class="text-3xl font-semibold text-highlighted">Keep going</h2>
        </div>
        <KeepGoingCard :to="`${folder}/About Core Threadbare`" horizontal />
      </section>

      <!-- Educator: their cohort -->
      <section v-if="audience === 'educator'" class="flex flex-col gap-5" aria-labelledby="w-cohort">
        <div class="flex flex-col gap-2">
          <span :class="eyebrow">Teach</span>
          <h2 id="w-cohort" class="text-3xl font-semibold text-highlighted">Your cohort</h2>
        </div>
        <UCard variant="outline" class="overflow-hidden" :ui="{ body: 'flex flex-col p-0 sm:flex-row sm:p-0' }">
          <img v-if="cohortArt" :src="cohortArt.src" alt="" :style="{ objectPosition: cohortArt.position }" class="h-28 w-full object-cover [image-rendering:pixelated] sm:h-auto sm:w-72" />
          <div class="flex flex-1 flex-col gap-1 p-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-semibold tracking-wide text-secondary uppercase">Next session · Wed 3:30 pm</span>
              <UBadge :color="cohortStatusColor(cohortStatus)" variant="soft" :label="$t(cohortStatusKey[cohortStatus])" />
            </div>
            <span class="font-heading text-xl font-semibold text-highlighted">Spring cohort · Core: <em>Threadbare</em></span>
            <span class="text-sm text-toned">24 learners in 6 teams · Session 5 of 18: Build the Void Together</span>
            <span class="flex flex-wrap gap-2 pt-3">
              <UButton color="neutral" variant="outline" label="Open the session" trailing-icon="i-lucide-arrow-right" />
              <UButton color="neutral" variant="ghost" label="Facilitator playbook" icon="i-lucide-book-open" />
            </span>
          </div>
        </UCard>
      </section>

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div class="flex flex-col gap-12">
          <section class="flex flex-col gap-5" aria-labelledby="w-start">
            <div class="flex flex-wrap items-end justify-between gap-3">
              <div class="flex flex-col gap-2">
                <h2 id="w-start" class="text-3xl font-semibold text-highlighted">{{ audience === 'educator' ? 'Programs you can run' : 'Start learning' }}</h2>
                <p class="text-sm text-toned">{{ audience === 'educator' ? 'Each comes with a playbook, slides and training.' : 'Pick a program to begin your journey. Every task you finish earns XP.' }}</p>
              </div>
              <PrototypeLink :to="`${folder}/Catalogue`" class="text-sm font-medium text-secondary no-underline hover:underline">Browse all programs →</PrototypeLink>
            </div>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <CatalogCard v-for="p in starters" :key="p.id" :program="p" :to="`${folder}/About Core Threadbare`" />
            </div>
          </section>

          <section class="flex flex-col gap-5" aria-labelledby="w-new">
            <div class="flex flex-wrap items-end justify-between gap-3">
              <h2 id="w-new" class="text-3xl font-semibold text-highlighted">New &amp; noteworthy</h2>
              <UTabs v-model="feedTab" :items="feedTabs" :content="false" color="neutral" size="sm" aria-label="Show posts" />
            </div>
            <UCard v-for="post in shownPosts" :key="post.text" variant="bordered" :ui="{ body: 'flex flex-col gap-3' }">
              <div class="flex items-center gap-2.5">
                <UAvatar :text="post.initials" :alt="post.author" size="sm" />
                <span class="text-sm font-semibold text-highlighted">{{ post.author }}</span>
                <UBadge v-if="post.role" color="secondary" variant="soft" size="sm" :label="post.role" />
                <span class="ms-auto text-xs text-muted">{{ post.when }}</span>
              </div>
              <p class="text-sm text-default"><Tb :text="post.text" /></p>
              <div class="flex items-center gap-4">
                <span class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-heart" class="size-3.5" />{{ post.likes }}</span>
                <span class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-message-circle" class="size-3.5" />{{ post.reply ? 1 : 0 }}</span>
              </div>
              <p v-if="post.reply" class="rounded-md bg-elevated px-3 py-2 text-sm text-toned">
                <span class="font-semibold text-highlighted">{{ post.reply.author }}</span> {{ post.reply.text }}
              </p>
              <template v-if="audience === 'guest'">
                <USeparator />
                <div class="flex items-center justify-between gap-3">
                  <span class="text-sm text-muted">Create an account to join the conversation.</span>
                  <UButton size="xs" color="neutral" variant="outline" :label="$t('sign_up')" />
                </div>
              </template>
            </UCard>
          </section>
        </div>

        <aside class="flex flex-col gap-6 lg:sticky lg:top-8 lg:self-start">
          <UCard variant="outline" :ui="{ body: 'flex flex-col gap-3' }">
            <h2 id="w-events" class="text-lg font-semibold text-highlighted">Upcoming events</h2>
            <ul class="flex flex-col gap-3" aria-labelledby="w-events">
              <li v-for="e in events" :key="e.title" class="flex items-center gap-3">
                <span class="flex w-10 flex-none flex-col items-center rounded-md bg-elevated py-1">
                  <span class="text-xs font-semibold text-secondary uppercase">{{ e.month }}</span>
                  <span class="font-heading text-lg font-semibold text-highlighted">{{ e.day }}</span>
                </span>
                <span class="flex min-w-0 flex-col">
                  <span class="truncate text-sm font-medium text-highlighted"><Tb :text="e.title" /></span>
                  <span class="truncate text-xs text-muted"><Tb :text="e.meta" /></span>
                </span>
              </li>
            </ul>
            <ULink class="self-start text-sm font-medium text-secondary">Full calendar →</ULink>
          </UCard>

          <UCard variant="outline" :ui="{ body: 'flex flex-col gap-3' }">
            <div class="flex flex-col gap-0.5">
              <h2 id="w-bounties" class="text-lg font-semibold text-highlighted">Bounties</h2>
              <p class="text-xs text-muted">Paid tasks posted by game teams, via BountyBoard.</p>
            </div>
            <ul class="flex flex-col divide-y divide-default" aria-labelledby="w-bounties">
              <li v-for="b in bounties" :key="b.title" class="flex items-center gap-3 py-2.5">
                <span class="flex min-w-0 flex-1 flex-col">
                  <span class="text-sm font-medium text-highlighted">{{ b.title }}</span>
                  <span class="text-xs text-muted">{{ b.game }}</span>
                </span>
                <UBadge color="neutral" variant="soft" :label="b.pay" />
              </li>
            </ul>
            <ULink class="self-start text-sm font-medium text-secondary">Browse all bounties →</ULink>
          </UCard>

          <UCard v-if="audience !== 'educator'" variant="soft" :ui="{ body: 'flex flex-col gap-3 p-5 sm:p-5' }">
            <h2 class="text-lg font-semibold text-highlighted">Have an access code?</h2>
            <div class="flex gap-2">
              <UInput placeholder="e.g. QUEST-7K2P" class="flex-1" aria-label="Access code" />
              <UButton color="neutral" variant="outline" :label="$t('join')" />
            </div>
          </UCard>
        </aside>
      </div>
    </div>

    <EducatorAccountModal v-model:open="teachOpen" :signed-in="audience !== 'guest'" />
  </AppSimplePage>
</template>
