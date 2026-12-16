<!-- @studio-id gq936b2atmc39cke -->
<!-- @studio-state 665t6mp6mpc1r3jp 1a Restricted school learner -->
<!-- @studio-state axyegwg5fwhpa28x 1b Partner club, closed cohort -->
<!-- @studio-state tz9xw7h07x1gy32k 1c Partner, open cohort, no consent yet -->
<!-- @studio-state 9g91qnzhkw33q0vt 2a Cold arrival, adult -->
<!-- @studio-state 03mwsc37yywnyek0 First win done, young learner -->
<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { computed, ref, watch } from 'vue'
import { PrototypeLink, usePrototypeNavigate } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import Celebration from './_parts/Celebration.vue'
import Checklist from './_parts/Checklist.vue'
import ConductModal from './_parts/ConductModal.vue'
import ConsentModal from './_parts/ConsentModal.vue'
import GatedButton from './_parts/GatedButton.vue'
import IntroModal from './_parts/IntroModal.vue'
import LiveModal from './_parts/LiveModal.vue'
import Screen from './_parts/Screen.vue'
import XpReward from './_parts/XpReward.vue'
import { RESOURCES, RESOURCE_KIND_ICON } from './_parts/content'
import { FLOW_LABEL, programById } from './_parts/data'
import { programArt, programs as finderPrograms } from './_parts/finder/programs'
import { KIND, LIVE, MILESTONES, PROGRAM_XP, TASKS, taskXp, type TaskKind } from './_parts/tasks'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'
import { avatarFor } from './_parts/avatars'

// The program page once you're in (Flows 1 and 2 land here after the wall), with the app's member tabs: Home (the
// cohort feed), Tasks, Sessions, Resources and Members. Tasks show Core: Threadbare's real milestones and task names,
// each with its kind and its XP by skill; the first task opens as a real task (Task view). A live session that
// hasn't started opens "the room isn't open yet". The checklist stays primary on Home until the first win, and home
// mirrors it. Consent never blocks anything here: what changes by account and cohort is only where the boundary
// sits, said above the feed.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const navigate = usePrototypeNavigate()
const { s, gated, complete, tick } = useOnboarding()
const p = computed(() => programById(s.programId))
const art = computed(() => programArt(finderPrograms.find((x) => x.id === p.value.id) ?? finderPrograms.find((x) => x.id === 'core-threadbare')!))
const restricted = computed(() => s.account === 'restricted')

const conduct = ref(false)
const intro = ref(false)
const celebrate = ref(false)
const consent = ref(false)
const live = ref(false)
const liveN = ref(1)
const post = ref('')

const TABS = computed<NavigationMenuItem[]>(() =>
  (
    [
      ['home', 'Home', 'i-lucide-house'],
      ['tasks', 'Tasks', 'i-lucide-list-checks'],
      ['sessions', 'Sessions', 'i-lucide-calendar'],
      ['resources', 'Resources', 'i-lucide-library'],
      ['members', 'Members', 'i-lucide-users'],
    ] as const
  ).map(([value, label, icon]) => ({ label, icon, active: s.programTab === value, onSelect: () => (s.programTab = value) })),
)

function openTask(id: string) {
  s.taskId = id
  navigate('Task')
}
function act(id: string) {
  if (id === 'conduct') conduct.value = true
  else if (id === 'intro') intro.value = true
  else if (id === 'task') openTask('play-threadbare')
  else if (id === 'live') openLive(1)
}
function openLive(n: number) {
  liveN.value = n
  live.value = true
}
function posted(text: string, kind: 'intro' | 'task') {
  s.feed.unshift({ who: s.name, avatar: s.avatar, text, kind })
  tick(kind)
}
function share() {
  if (!post.value.trim()) return
  s.feed.unshift({ who: s.name, avatar: s.avatar, text: post.value.trim(), kind: 'intro' })
  post.value = ''
}
watch(complete, (v) => v && !s.celebrated && (celebrate.value = true))

const visibility = computed(() => {
  if (restricted.value) return { icon: 'i-lucide-lock', text: `Only ${s.cohortName} can see this feed. Nothing here leaves ${s.org ?? 'your school'}.` }
  if (s.flow === 'closed') return { icon: 'i-lucide-lock', text: 'This group is private: only its members see the feed.' }
  if (gated.value) return { icon: 'i-lucide-shield', text: 'This group is open, but your posts stay inside it until a parent says yes.' }
  return { icon: 'i-lucide-globe', text: 'Open group: the community can see this feed.' }
})

// Task status, from what the learner has done: the first task follows the task flow; the rest are ahead.
const statusOf = (id: string) => (id === 'play-threadbare' ? s.taskStatus : 'not_started')
const STATUS = {
  not_started: { label: 'Not started', color: 'neutral' as const, icon: 'i-lucide-circle-dashed' },
  in_progress: { label: 'In progress', color: 'info' as const, icon: 'i-lucide-pencil-line' },
  in_review: { label: 'In review', color: 'warning' as const, icon: 'i-lucide-hourglass' },
  approved: { label: 'Approved', color: 'success' as const, icon: 'i-lucide-check' },
}
const earned = computed(() => (s.taskStatus === 'in_review' || s.taskStatus === 'approved' ? taskXp(TASKS[0]!) : 0))
const byMilestone = computed(() => MILESTONES.map((m) => ({ ...m, tasks: TASKS.filter((x) => x.milestone === m.n) })))
const kindFilter = ref<TaskKind | 'all'>('all')
const KIND_LIST = Object.entries(KIND) as [TaskKind, (typeof KIND)[TaskKind]][]
const programResources = computed(() => RESOURCES.filter((r) => r.program === 'Core: Threadbare' || r.program === p.value.name).slice(0, 8))
const MEMBERS = ['luna_builds', 'mateo.k', 'BrightFox', 'pip_makes', 'Rosmery', 'indie7', 'arizagadd', 'sun-otter-17']
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const BASE = { signedIn: true, done: ['account'], programId: 'core-threadbare' }
const RESTRICTED = { ...BASE, flow: 'restricted' as const, account: 'restricted' as const, consent: false, name: 'sun-otter-17', programId: 'explorers', cohortName: 'Ms. Cho’s class', org: 'Maple Ridge Middle School' }
const CLOSED = { ...BASE, flow: 'closed' as const, account: 'youth' as const, consent: false, name: 'BrightFox482', cohortName: 'Brightwater Saturday club', org: 'Brightwater Library' }
const OPEN_YOUTH = { ...BASE, flow: 'open' as const, account: 'youth' as const, consent: false, name: 'BrightFox482', cohortName: 'Brightwater open cohort', org: 'Brightwater Library' }
const ADULT = { ...BASE, flow: 'open' as const, cohortName: 'January cohort' }
const WON = { ...OPEN_YOUTH, done: ['account', 'conduct', 'intro', 'live', 'task'], celebrated: true, taskStatus: 'in_review' as const }

export const system = frame()

export const states = [
  { title: '1a Restricted school learner', props: { preset: RESTRICTED }, system: frame(RESTRICTED) },
  { title: '1b Partner club, closed cohort', props: { preset: CLOSED }, system: frame(CLOSED) },
  { title: '1c Partner, open cohort, no consent yet', props: { preset: OPEN_YOUTH }, system: frame(OPEN_YOUTH) },
  { title: '2a Cold arrival, adult', props: { preset: ADULT }, system: frame(ADULT) },
  { title: 'First win done, young learner', props: { preset: WON }, system: frame(WON) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <template #hero>
        <div class="relative overflow-hidden rounded-2xl bg-stone-900">
          <img v-if="art" :src="art.src" alt="" class="absolute inset-0 size-full object-cover opacity-80 [image-rendering:pixelated]" :style="{ objectPosition: art.position }" />
          <div class="absolute inset-0 bg-linear-to-t from-stone-950/90 via-stone-950/40 to-transparent" aria-hidden="true" />
          <div class="relative flex min-h-56 flex-wrap items-end justify-between gap-4 p-6 md:p-8">
            <div class="flex flex-col gap-1">
              <span class="text-sm font-medium text-white/80">{{ s.org ?? 'Endless Access' }}</span>
              <h1 class="text-3xl md:text-4xl text-white">{{ p.name }}</h1>
              <span class="text-base text-stone-200">{{ s.cohortName }} · {{ restricted ? 'Mondays in class' : 'Tue & Thu · 4pm' }} · 14 learners · 1 facilitator</span>
            </div>
            <UBadge color="neutral" variant="solid" :icon="s.flow === 'open' ? 'i-lucide-globe' : 'i-lucide-lock'" :label="s.flow === 'open' ? 'Open group' : 'Private group'" class="bg-white/15 text-white" />
          </div>
        </div>
      </template>

      <div class="flex flex-col gap-6 pb-8">
        <UNavigationMenu :items="TABS" color="neutral" variant="pill" :ui="{ link: 'no-underline' }" class="-mx-1 overflow-x-auto" aria-label="Program sections" />
        <USeparator />

        <div class="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div class="flex min-w-0 flex-1 flex-col gap-8">
            <!-- HOME: checklist until the first win, what's next, the feed. -->
            <template v-if="s.programTab === 'home'">
              <UCard v-if="complete && s.celebrated && !restricted">
                <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div class="flex flex-col gap-1">
                    <span class="text-sm font-medium text-muted">Next</span>
                    <h2 class="text-lg text-highlighted">{{ s.portfolioPublished ? 'Your portfolio is live' : 'Show your first task to the world' }}</h2>
                    <p class="text-sm text-muted">{{ s.portfolioPublished ? 'Anyone on the Workshop can now see your work.' : 'Publish it to your portfolio, outside the group.' }}</p>
                  </div>
                  <GatedButton v-if="!s.portfolioPublished" :gated="gated" label="Publish to my portfolio" icon="i-lucide-globe" size="md" class="flex-none" @click="gated ? (consent = true) : (s.portfolioPublished = true)" />
                </div>
              </UCard>

              <Checklist v-if="!complete || !s.celebrated" @act="act" />

              <section class="flex flex-col gap-3" aria-labelledby="up-next">
                <h2 id="up-next" class="text-lg text-highlighted">Up next</h2>
                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <button type="button" class="group flex items-center gap-4 rounded-2xl bg-default p-4 text-left ring-1 ring-default transition-colors duration-150 hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" @click="openLive(1)">
                    <span class="flex size-12 flex-none flex-col items-center justify-center rounded-xl bg-secondary/10 text-secondary"><span class="text-[10px] font-semibold uppercase">Jan</span><span class="font-heading text-lg leading-none font-semibold">12</span></span>
                    <span class="flex min-w-0 flex-1 flex-col"><span class="text-xs text-muted">Live session 1 · 4:00 pm</span><span class="text-sm font-semibold text-highlighted">{{ LIVE[0]!.title }}</span></span>
                    <UBadge color="neutral" variant="soft" icon="i-lucide-door-closed" label="Opens Jan 12" />
                  </button>
                  <button type="button" class="group flex items-center gap-4 rounded-2xl bg-default p-4 text-left ring-1 ring-default transition-colors duration-150 hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" @click="openTask('play-threadbare')">
                    <span class="flex size-12 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary"><UIcon :name="KIND.play.icon" class="size-6" /></span>
                    <span class="flex min-w-0 flex-1 flex-col"><span class="text-xs text-muted">Task · due Thu, Jan 14</span><span class="text-sm font-semibold text-highlighted">Play <em>Threadbare</em></span></span>
                    <span class="text-sm font-semibold text-secondary tabular-nums">+{{ taskXp(TASKS[0]!) }} XP</span>
                  </button>
                </div>
              </section>

              <section class="flex flex-col gap-3" aria-labelledby="cohort-feed">
                <h2 id="cohort-feed" class="text-lg text-highlighted">Group feed</h2>
                <UAlert color="neutral" variant="subtle" :icon="visibility.icon" :description="visibility.text" />
                <UCard v-if="s.signedIn" :ui="{ body: 'p-4 sm:p-4' }">
                  <div class="flex items-start gap-3">
                    <UserAvatar :src="s.avatar || avatarFor(s.name)" :alt="s.name" size="sm" class="flex-none" />
                    <div class="flex flex-1 flex-col gap-2">
                      <UTextarea v-model="post" :rows="2" autoresize placeholder="Share something with your group: a screenshot, a question, a win." class="w-full" />
                      <div class="flex items-center justify-between gap-2">
                        <UButton color="neutral" variant="ghost" icon="i-lucide-image-plus" label="Add image" size="sm" class="-ms-2" />
                        <UButton size="sm" label="Post" :disabled="!post.trim()" @click="share" />
                      </div>
                    </div>
                  </div>
                </UCard>
                <UCard v-for="(f, i) in s.feed" :key="i" variant="bordered" :class="f.who === s.name ? 'border-secondary' : ''" :ui="{ body: 'p-4 sm:p-4' }">
                  <article class="flex flex-col gap-2">
                    <header class="flex items-center gap-2">
                      <UserAvatar :src="f.avatar || avatarFor(f.who)" :alt="f.who" size="xs" />
                      <span class="text-sm font-semibold text-highlighted">{{ f.who }}</span>
                      <span class="text-xs text-muted">· {{ f.who === s.name ? 'just now' : '1 day ago' }}</span>
                      <UBadge color="neutral" variant="soft" size="sm" :label="f.kind === 'intro' ? 'Post' : 'Task · Play Threadbare'" :icon="f.kind === 'task' ? KIND.play.icon : undefined" class="ms-auto" />
                    </header>
                    <p class="text-sm whitespace-pre-line text-default">{{ f.text }}</p>
                    <footer class="flex items-center gap-4 text-xs text-muted">
                      <span class="flex items-center gap-1"><UIcon name="i-lucide-heart" class="size-3.5" />{{ f.who === s.name ? 2 : 4 }}</span>
                      <span class="flex items-center gap-1"><UIcon name="i-lucide-message-circle" class="size-3.5" />Reply</span>
                    </footer>
                  </article>
                </UCard>
              </section>
            </template>

            <!-- TASKS: by milestone, each with its kind and its XP. -->
            <template v-else-if="s.programTab === 'tasks'">
              <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by kind of task">
                <UButton size="sm" color="neutral" :variant="kindFilter === 'all' ? 'solid' : 'outline'" label="All tasks" :aria-pressed="kindFilter === 'all'" @click="kindFilter = 'all'" />
                <UButton v-for="[k, v] in KIND_LIST" :key="k" size="sm" color="neutral" :variant="kindFilter === k ? 'solid' : 'outline'" :icon="v.icon" :label="v.label" :aria-pressed="kindFilter === k" @click="kindFilter = k" />
              </div>
              <section v-for="m in byMilestone" :key="m.n" class="flex flex-col gap-3" :aria-labelledby="`m${m.n}`">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 :id="`m${m.n}`" class="text-lg text-highlighted">Milestone {{ m.n }} · {{ m.name }}</h2>
                  <span class="text-xs text-muted">Sessions {{ m.sessions }} · {{ m.makes }}</span>
                </div>
                <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
                  <ul class="divide-y divide-default">
                    <template v-for="x in m.tasks" :key="x.id">
                      <li v-if="kindFilter === 'all' || x.kind === kindFilter">
                        <button type="button" class="flex w-full items-center gap-4 px-4 py-3 text-left transition-colors duration-150 hover:bg-elevated/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" @click="openTask(x.id)">
                          <span class="flex size-9 flex-none items-center justify-center rounded-lg bg-elevated text-muted" :title="KIND[x.kind].label"><UIcon :name="KIND[x.kind].icon" class="size-5" /></span>
                          <span class="flex min-w-0 flex-1 flex-col gap-1">
                            <span class="flex flex-wrap items-center gap-2">
                              <span class="text-sm font-medium text-highlighted">{{ x.title }}</span>
                              <UBadge v-if="x.optional" color="neutral" variant="outline" size="sm" label="Optional" />
                            </span>
                            <span class="flex flex-wrap items-center gap-1.5">
                              <span class="text-xs text-muted">{{ KIND[x.kind].label }}</span>
                              <XpReward v-for="rw in x.rewards" :key="rw.subdomain" :subdomain="rw.subdomain" :xp="rw.xp" size="xs" />
                            </span>
                          </span>
                          <span class="hidden text-sm font-semibold whitespace-nowrap text-secondary tabular-nums sm:block">+{{ taskXp(x) }} XP</span>
                          <UBadge :color="STATUS[statusOf(x.id)].color" variant="soft" :icon="STATUS[statusOf(x.id)].icon" :label="STATUS[statusOf(x.id)].label" class="flex-none" />
                        </button>
                      </li>
                    </template>
                  </ul>
                </UCard>
              </section>
            </template>

            <!-- SESSIONS: live sessions; none has started yet. -->
            <template v-else-if="s.programTab === 'sessions'">
              <section class="flex flex-col gap-3" aria-labelledby="live-h">
                <h2 id="live-h" class="text-lg text-highlighted">Live sessions</h2>
                <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
                  <ul class="divide-y divide-default">
                    <li v-for="l in LIVE" :key="l.n">
                      <button type="button" class="flex w-full items-center gap-4 px-4 py-3 text-left hover:bg-elevated/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary" @click="openLive(l.n)">
                        <span class="flex size-9 flex-none items-center justify-center rounded-full bg-elevated text-sm font-semibold text-highlighted">{{ l.n }}</span>
                        <span class="flex min-w-0 flex-1 flex-col"><span class="text-sm font-medium text-highlighted">{{ l.title }}</span><span class="text-xs text-muted">{{ l.when }} · with {{ l.with }}</span></span>
                        <UBadge color="neutral" variant="soft" icon="i-lucide-door-closed" :label="`In ${l.inDays} days`" />
                      </button>
                    </li>
                  </ul>
                </UCard>
              </section>
              <section class="flex flex-col gap-3" aria-labelledby="ms-h">
                <h2 id="ms-h" class="text-lg text-highlighted">18 sessions in 5 milestones</h2>
                <ol class="grid grid-cols-1 gap-3 md:grid-cols-5">
                  <li v-for="m in MILESTONES" :key="m.n" class="flex flex-col gap-1 rounded-xl bg-default p-4 ring-1 ring-default">
                    <span class="text-xs font-semibold text-secondary">Milestone {{ m.n }}</span>
                    <span class="text-sm font-semibold text-highlighted">{{ m.name }}</span>
                    <span class="text-xs text-muted">Sessions {{ m.sessions }}</span>
                  </li>
                </ol>
              </section>
            </template>

            <!-- RESOURCES: this program's, then the library. -->
            <template v-else-if="s.programTab === 'resources'">
              <div class="flex flex-wrap items-end justify-between gap-3">
                <h2 class="text-lg text-highlighted">From this program</h2>
                <PrototypeLink to="Resources" class="no-underline"><UButton as="span" color="neutral" variant="outline" size="sm" label="The whole library" trailing-icon="i-lucide-arrow-right" /></PrototypeLink>
              </div>
              <ul class="grid grid-cols-1 gap-3 md:grid-cols-2">
                <li v-for="r in programResources" :key="r.title" class="flex items-start gap-3 rounded-xl bg-default p-4 ring-1 ring-default">
                  <span class="flex size-9 flex-none items-center justify-center rounded-lg bg-elevated text-muted"><UIcon :name="RESOURCE_KIND_ICON[r.kind]" class="size-5" /></span>
                  <span class="flex min-w-0 flex-col gap-0.5"><span class="text-sm font-medium text-highlighted">{{ r.title }}</span><span class="text-xs text-muted">{{ r.kind }}<template v-if="r.minutes"> · {{ r.minutes }} min</template> · {{ r.lang.join(' / ') }}</span></span>
                </li>
              </ul>
            </template>

            <!-- MEMBERS. -->
            <template v-else>
              <h2 class="text-lg text-highlighted">{{ s.cohortName }}</h2>
              <ul class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <li class="flex flex-col items-center gap-2 rounded-xl bg-default p-4 ring-1 ring-default"><UserAvatar :src="avatarFor('Ms. Rivera')" alt="Ms. Rivera" size="lg" /><span class="text-sm font-medium text-highlighted">Ms. Rivera</span><UBadge color="secondary" variant="soft" size="sm" label="Facilitator" /></li>
                <li v-for="m in [s.name, ...MEMBERS]" :key="m" class="flex flex-col items-center gap-2 rounded-xl bg-default p-4 ring-1 ring-default"><UserAvatar :src="m === s.name ? s.avatar || avatarFor(m) : avatarFor(m)" :alt="m" size="lg" /><span class="text-sm font-medium text-highlighted">{{ m }}</span><span class="text-xs text-muted">{{ m === s.name ? 'You' : 'Learner' }}</span></li>
              </ul>
            </template>
          </div>

          <!-- XP, beside every tab. -->
          <aside class="flex w-full flex-none flex-col gap-4 lg:sticky lg:top-8 lg:w-80" aria-label="Your XP">
            <UCard :ui="{ body: 'flex flex-col gap-3' }">
              <div class="flex items-baseline justify-between gap-2">
                <h2 class="text-sm text-highlighted">Your XP in this program</h2>
                <span class="text-xs text-muted">Level 0</span>
              </div>
              <p class="flex items-baseline gap-1.5"><span class="font-heading text-4xl font-semibold text-highlighted tabular-nums">{{ earned }}</span><span class="text-sm text-muted">of {{ PROGRAM_XP.toLocaleString() }} XP</span></p>
              <UProgress :model-value="earned" :max="PROGRAM_XP" size="sm" :aria-label="`${earned} of ${PROGRAM_XP} XP`" />
              <p class="text-xs text-muted">{{ s.taskStatus === 'in_review' ? '+100 XP counts now; it stays when Ms. Rivera approves.' : 'XP counts when you submit a task. Each skill levels up every 1,000 XP.' }}</p>
            </UCard>
            <UCard :ui="{ body: 'flex flex-col gap-2' }">
              <h2 class="text-sm text-highlighted">Kinds of tasks</h2>
              <ul class="flex flex-col gap-2">
                <li v-for="[k, v] in KIND_LIST" :key="k" class="flex items-start gap-2.5">
                  <UIcon :name="v.icon" class="mt-0.5 size-4 flex-none text-muted" />
                  <span class="flex flex-col"><span class="text-sm font-medium text-highlighted">{{ v.label }}</span><span class="text-xs text-muted">{{ v.hint }}</span></span>
                </li>
              </ul>
            </UCard>
          </aside>
        </div>

        <p class="text-xs text-muted">{{ s.flow ? FLOW_LABEL[s.flow] : '' }}</p>
      </div>

      <ConductModal v-model:open="conduct" @agree="tick('conduct')" />
      <IntroModal v-model:open="intro" @posted="(t) => posted(t, 'intro')" @skipped="tick('intro')" />
      <LiveModal v-model:open="live" :n="liveN" :added="s.done.includes('live')" @add="tick('live')" />
      <Celebration v-model:open="celebrate" />
      <ConsentModal v-model:open="consent" reason="Publish your portfolio" unlocks="Your portfolio is seen outside your group." @granted="(s.consent = true), (s.portfolioPublished = true)" />
    </AppSimplePage>
  </Screen>
</template>
