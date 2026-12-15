<!-- @studio-id v14czd5kkd21tjq0 -->
<!-- @studio-state dzhq4k97pqtc9h9s Guest -->
<!-- @studio-state kz6c3d32vyf1hzzh New member -->
<!-- @studio-state s96jxpm1rzhsqh8j In a program -->
<!-- @studio-state wqpn1d7pzk1hx30s Program completed -->
<!-- @studio-state 439z2va5wq1qq52t Contributor -->
<!--
  Alternative A, "Path": the home is the learner's journey. A rail of five stops (Play, Learn, Ship, Contribute, Earn)
  shows where they are, one card says what is next, and the sections below reorder around that stop. No stop is
  locked: the rail marks a position, it doesn't gate anything.
-->
<script setup lang="ts">
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import EventsCard from '../_home/EventsCard.vue'
import GameCard from '../_home/GameCard.vue'
import {
  art,
  at,
  enrollment,
  gamesFor,
  helpWanted,
  kindIcons,
  myBounties,
  openBounties,
  people,
  programs,
  type Stage,
} from '../_home/world'

const props = withDefaults(defineProps<{ stage?: Stage }>(), { stage: 'learning' })

const games = computed(() => gamesFor(props.stage))
const signedIn = computed(() => at(props.stage, 'new'))

const stops = [
  { label: 'Play', icon: 'i-lucide-gamepad-2' },
  { label: 'Learn', icon: 'i-lucide-graduation-cap' },
  { label: 'Ship', icon: 'i-lucide-rocket' },
  { label: 'Contribute', icon: 'i-lucide-hand-helping' },
  { label: 'Earn', icon: 'i-lucide-coins' },
]

const ahead = ['No account needed', 'Join a program', 'Finish your own game', 'Help on a game', 'Take a paid bounty']

const rail = computed(() => {
  const byStage: Record<Stage, { current: number; captions: string[] }> = {
    guest: { current: 0, captions: ahead },
    new: { current: 1, captions: ['Any time', 'Pick a program', ...ahead.slice(2)] },
    learning: {
      current: 1,
      captions: ['Any time', `Session ${enrollment.session} of ${enrollment.sessions}`, 'The Lantern Keeper · 45%', ...ahead.slice(3)],
    },
    graduate: {
      current: 3,
      captions: ['Any time', enrollment.program, 'The Lantern Keeper', 'Pick your first', ahead[4]!],
    },
    contributor: {
      current: 4,
      captions: ['Any time', enrollment.program, 'The Lantern Keeper', '4 contributions', '$40 in review'],
    },
  }
  return byStage[props.stage]
})

// How much of the line after a stop is coloured: all of it behind the learner, and the program's share while learning.
function fill(index: number) {
  if (index < rail.value.current) return '100%'
  if (index === rail.value.current && props.stage === 'learning') return `${enrollment.percent}%`
  return '0%'
}

const bounty = myBounties[0]!
const bountySteps = ['Claimed', 'Submitted', 'In review', 'Paid']

const now = computed(() => {
  const mine = games.value.mine
  const byStage = {
    guest: {
      image: art.hero,
      kicker: 'Start here',
      title: 'Come play.',
      text: 'Play as many games as you like, then build one yourself.',
      primary: { label: 'Play a game', icon: 'i-lucide-play' },
      secondary: { label: 'Sign up', icon: undefined },
    },
    new: null,
    learning: {
      image: mine?.art,
      kicker: `${enrollment.program} · Session ${enrollment.session} of ${enrollment.sessions}`,
      title: enrollment.task,
      text: `Milestone ${enrollment.milestoneNumber} of ${enrollment.milestones} · ${enrollment.milestone} · due ${enrollment.due}`,
      primary: { label: 'Resume', icon: 'i-lucide-play' },
      secondary: { label: 'Open my game', icon: undefined },
    },
    graduate: {
      image: mine?.art,
      kicker: 'Shipped',
      title: 'The Lantern Keeper is live.',
      text: `Everyone can play it in Threadbare. ${mine?.plays} plays so far.`,
      primary: { label: 'Play it', icon: 'i-lucide-play' },
      secondary: { label: 'Open certificate', icon: 'i-lucide-award' },
    },
    contributor: {
      image: bounty.art,
      kicker: `Bounty · ${bounty.game}`,
      title: bounty.title,
      text: '',
      primary: { label: 'Open bounty', icon: undefined },
      secondary: { label: 'See earnings', icon: undefined },
    },
  }
  return byStage[props.stage]
})

const sections = computed(() => {
  const byStage: Record<Stage, string[]> = {
    guest: ['finished', 'making', 'programs'],
    new: ['making', 'finished', 'events'],
    learning: ['making', 'finished', 'events'],
    graduate: ['help', 'finished', 'making', 'events'],
    contributor: ['bounties', 'help', 'making', 'finished', 'events'],
  }
  return byStage[props.stage]
})

const titles: Record<string, string> = {
  finished: 'Finished games',
  making: 'Games in the making',
  programs: 'Make your own',
  help: 'Games that need a hand',
  bounties: 'Open bounties',
}
</script>

<script lang="ts">
export const system = {
  user: 'learner',
  shell: true,
  sample: { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 2 } } } },
}

export const states = [
  { title: 'Guest', props: { stage: 'guest' }, system: { user: null } },
  { title: 'New member', props: { stage: 'new' } },
  { title: 'In a program', props: { stage: 'learning' } },
  { title: 'Program completed', props: { stage: 'graduate' } },
  { title: 'Contributor', props: { stage: 'contributor' } },
]
</script>

<template>
  <AppSimplePage>
    <div class="flex flex-col gap-8">
      <UCard variant="bordered" :ui="{ body: 'px-4 py-8 sm:px-4 sm:py-8' }">
        <ol class="grid grid-cols-5">
          <li v-for="(stop, index) in stops" :key="stop.label" class="relative flex flex-col items-center text-center">
            <div v-if="index < stops.length - 1" class="absolute left-1/2 top-6 h-1 w-full -translate-y-1/2 bg-accented">
              <div class="h-full bg-primary" :style="{ width: fill(index) }" />
            </div>
            <div
              class="relative flex size-12 items-center justify-center rounded-full"
              :class="
                index === rail.current
                  ? 'bg-default text-primary outline-4 outline-primary'
                  : index < rail.current
                    ? 'bg-primary text-inverted'
                    : 'border-2 border-accented bg-default text-dimmed'
              "
            >
              <UAvatar
                v-if="index === rail.current && signedIn"
                :src="people.ana.face"
                :alt="people.ana.name"
                class="size-12"
              />
              <UIcon v-else :name="stop.icon" class="size-5" />
            </div>
            <p
              class="mt-4 font-heading text-lg font-semibold"
              :class="index <= rail.current ? 'text-highlighted' : 'text-muted'"
            >
              {{ stop.label }}
            </p>
            <p class="px-2 text-sm text-muted">{{ rail.captions[index] }}</p>
          </li>
        </ol>
      </UCard>

      <UCard v-if="now" class="overflow-hidden" :ui="{ body: 'p-0 sm:p-0' }">
        <div class="grid grid-cols-12">
          <img :src="now.image" alt="" class="col-span-5 h-full min-h-80 w-full object-cover" />
          <div class="col-span-7 flex flex-col justify-center gap-5 p-10">
            <div class="flex items-center gap-2">
              <UBadge v-if="stage === 'graduate'" color="success" variant="soft" icon="i-lucide-check">
                {{ now.kicker }}
              </UBadge>
              <p v-else class="text-sm font-medium text-muted">{{ now.kicker }}</p>
              <UBadge v-if="stage === 'contributor'" color="success" variant="soft">${{ bounty.amount }}</UBadge>
            </div>
            <h1 class="font-heading text-4xl font-semibold text-highlighted">{{ now.title }}</h1>
            <p v-if="now.text" class="text-base text-toned">{{ now.text }}</p>

            <div v-if="stage === 'learning'" class="flex items-center gap-3">
              <UProgress :model-value="enrollment.percent" class="flex-1" />
              <span class="text-sm text-muted">{{ enrollment.percent }}%</span>
            </div>

            <ol v-if="stage === 'contributor'" class="flex items-center gap-2">
              <li v-for="(step, index) in bountySteps" :key="step" class="flex items-center gap-2">
                <span
                  class="flex size-6 items-center justify-center rounded-full text-xs font-semibold"
                  :class="index < 2 ? 'bg-success text-inverted' : index === 2 ? 'bg-inverted text-inverted' : 'bg-elevated text-muted'"
                >
                  <UIcon v-if="index < 2" name="i-lucide-check" class="size-3.5" />
                  <template v-else>{{ index + 1 }}</template>
                </span>
                <span class="text-sm" :class="index === 2 ? 'font-semibold text-highlighted' : 'text-muted'">
                  {{ step }}
                </span>
                <span v-if="index < bountySteps.length - 1" class="h-px w-6 bg-accented" />
              </li>
            </ol>

            <div class="flex items-center gap-3">
              <UButton size="xl" :icon="now.primary.icon">{{ now.primary.label }}</UButton>
              <UButton size="xl" color="neutral" variant="outline" :icon="now.secondary.icon">
                {{ now.secondary.label }}
              </UButton>
            </div>
          </div>
        </div>
      </UCard>

      <UCard v-else :ui="{ body: 'p-8 sm:p-10' }">
        <div class="flex items-end justify-between gap-4">
          <div>
            <p class="text-sm font-medium text-muted">Welcome, {{ people.ana.name }}</p>
            <h1 class="mt-2 font-heading text-4xl font-semibold text-highlighted">Pick your first program</h1>
          </div>
          <UButton color="neutral" variant="outline" icon="i-lucide-key-round">{{ $t('i_have_a_code') }}</UButton>
        </div>
        <div class="mt-8 grid grid-cols-3 gap-6">
          <UCard
            v-for="program in programs"
            :key="program.id"
            variant="bordered"
            class="overflow-hidden"
            :ui="{ body: 'p-0 sm:p-0' }"
          >
            <img :src="program.banner" alt="" class="h-28 w-full object-cover" />
            <div class="flex flex-col gap-3 p-4">
              <div class="flex items-center justify-between gap-2">
                <h2 class="font-heading text-lg font-semibold text-highlighted">{{ program.name }}</h2>
                <UBadge v-if="program.first" color="secondary" variant="soft">Start here</UBadge>
              </div>
              <p class="text-sm text-muted">{{ program.shape }} · {{ program.makes }}</p>
              <UButton block :color="program.first ? 'primary' : 'neutral'" :variant="program.first ? 'solid' : 'outline'">
                Join
              </UButton>
            </div>
          </UCard>
        </div>
      </UCard>

      <template v-for="section in sections" :key="section">
        <EventsCard v-if="section === 'events'" row />

        <section v-else>
          <div class="mb-4 flex items-center justify-between">
            <h2 class="font-heading text-2xl font-semibold text-highlighted">{{ titles[section] }}</h2>
            <UButton color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-arrow-right">
              {{ $t('see_all') }}
            </UButton>
          </div>

          <div v-if="section === 'finished' || section === 'making'" class="grid grid-cols-4 gap-6">
            <GameCard v-for="game in games[section].slice(0, 4)" :key="game.id" :game="game" />
          </div>

          <div v-else-if="section === 'programs'" class="grid grid-cols-3 gap-6">
            <UCard
              v-for="program in programs"
              :key="program.id"
              variant="bordered"
              class="overflow-hidden"
              :ui="{ body: 'p-0 sm:p-0' }"
            >
              <img :src="program.banner" alt="" class="h-28 w-full object-cover" />
              <div class="p-4">
                <h3 class="font-heading text-lg font-semibold text-highlighted">{{ program.name }}</h3>
                <p class="mt-1 text-sm text-muted">{{ program.shape }} · {{ program.makes }}</p>
              </div>
            </UCard>
          </div>

          <div v-else-if="section === 'help'" class="grid grid-cols-3 gap-6">
            <UCard v-for="request in helpWanted" :key="request.id" variant="bordered">
              <div class="flex items-center gap-3">
                <img :src="request.game.art" alt="" class="size-12 rounded-lg object-cover" />
                <div class="min-w-0">
                  <p class="truncate text-sm font-medium text-default">{{ request.game.title }}</p>
                  <div class="flex items-center gap-1.5">
                    <UAvatar :src="request.game.by.face" :alt="request.game.by.name" size="2xs" />
                    <span class="text-sm text-muted">{{ request.game.by.name }}</span>
                  </div>
                </div>
              </div>
              <h3 class="mt-4 font-heading text-lg font-semibold text-highlighted">{{ request.title }}</h3>
              <div class="mt-4 flex items-center justify-between gap-3">
                <UBadge color="neutral" variant="subtle" :icon="kindIcons[request.kind]">{{ request.kind }}</UBadge>
                <span class="text-sm text-muted">{{ request.time }}</span>
              </div>
              <UButton block color="neutral" variant="outline" class="mt-4">Lend a hand</UButton>
            </UCard>
          </div>

          <UCard v-else variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
            <ul class="divide-y divide-default">
              <li v-for="open in openBounties" :key="open.id" class="flex items-center gap-4 px-6 py-4">
                <img :src="open.art" alt="" class="size-12 rounded-lg object-cover" />
                <div class="min-w-0 flex-1">
                  <h3 class="truncate font-heading text-base font-semibold text-highlighted">{{ open.title }}</h3>
                  <p class="text-sm text-muted">{{ open.game }}</p>
                </div>
                <UBadge color="neutral" variant="subtle" :icon="kindIcons[open.kind]">{{ open.kind }}</UBadge>
                <span class="w-16 text-right font-heading text-xl font-semibold text-highlighted">${{ open.amount }}</span>
                <UButton color="neutral" variant="outline">Claim</UButton>
              </li>
            </ul>
          </UCard>
        </section>
      </template>
    </div>
  </AppSimplePage>
</template>
