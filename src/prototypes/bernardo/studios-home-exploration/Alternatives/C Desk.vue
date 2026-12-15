<!-- @studio-id stagpxwmg4cqqnmr -->
<!-- @studio-state fbp1pcge1txb67j2 Guest -->
<!-- @studio-state sv5v73x3d8wgt7b7 New member -->
<!-- @studio-state 22ges6myc31z95ja In a program -->
<!-- @studio-state 1avr21tf7szxj3jz Program completed -->
<!-- @studio-state y7dgp5vn41matz8q Contributor -->
<!--
  Alternative C, "Desk": the home is the learner's workbench. A row of numbers, then a main column with whatever
  needs them now (a session, tasks, a certificate, bounties) and a side column where other members' games keep
  moving. The stage swaps the modules on the desk; the two columns stay put.
-->
<script setup lang="ts">
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import EventsCard from '../_home/EventsCard.vue'
import GameRow from '../_home/GameRow.vue'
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
  recognition,
  tasks,
  type Stage,
} from '../_home/world'

const props = withDefaults(defineProps<{ stage?: Stage }>(), { stage: 'learning' })

const games = computed(() => gamesFor(props.stage))

const paths = [
  { title: 'Learn to make games', image: art.pathLearn, tint: 'from-rose-700/90' },
  { title: 'Teach game making', image: art.pathTeach, tint: 'from-violet-700/90' },
  { title: 'Help make the games', image: art.pathBuild, tint: 'from-sky-700/90' },
]

const numbers = computed(() => {
  const byStage: Record<Stage, { label: string; value: string; icon: string }[]> = {
    guest: [],
    new: [
      { label: 'XP', value: '0', icon: 'i-lucide-zap' },
      { label: 'Programs', value: '0', icon: 'i-lucide-graduation-cap' },
      { label: 'Games', value: '0', icon: 'i-lucide-gamepad-2' },
      { label: 'Contributions', value: '0', icon: 'i-lucide-hand-helping' },
    ],
    learning: [
      { label: 'XP', value: '1,250', icon: 'i-lucide-zap' },
      { label: 'Sessions', value: `${enrollment.session} of ${enrollment.sessions}`, icon: 'i-lucide-graduation-cap' },
      { label: 'Tasks open', value: '3', icon: 'i-lucide-list-checks' },
      { label: 'Contributions', value: '0', icon: 'i-lucide-hand-helping' },
    ],
    graduate: [
      { label: 'XP', value: '3,400', icon: 'i-lucide-zap' },
      { label: 'Certificates', value: '1', icon: 'i-lucide-award' },
      { label: 'Plays of your game', value: '37', icon: 'i-lucide-gamepad-2' },
      { label: 'Contributions', value: '0', icon: 'i-lucide-hand-helping' },
    ],
    contributor: [
      { label: 'XP', value: '4,150', icon: 'i-lucide-zap' },
      { label: 'Contributions', value: '4', icon: 'i-lucide-hand-helping' },
      { label: 'In review', value: '$40', icon: 'i-lucide-hourglass' },
      { label: 'Earned', value: '$25', icon: 'i-lucide-coins' },
    ],
  }
  return byStage[props.stage]
})

const milestones = ['Ideation', 'Intro & outro', 'Mini-game', 'Playtesting', 'Launch']

const checklist = [
  { label: 'Create your account', done: true },
  { label: 'Read the code of conduct', done: true },
  { label: 'Join your first program', done: false },
  { label: 'Play a community game', done: false },
]

const next = [
  { title: 'Explore: Godot', line: 'Build a platformer level', icon: 'i-lucide-graduation-cap', action: 'Join' },
  { title: 'Lend a hand', line: '3 games need one', icon: 'i-lucide-hand-helping', action: 'See games' },
  { title: 'Take a bounty', line: 'From $35', icon: 'i-lucide-coins', action: 'See bounties' },
]

const work = [
  {
    title: myBounties[0]!.title,
    line: `${myBounties[0]!.game} · Bounty`,
    art: myBounties[0]!.art,
    status: 'In review',
    color: 'warning',
    value: `$${myBounties[0]!.amount}`,
  },
  {
    title: helpWanted[0]!.title,
    line: `${helpWanted[0]!.game.title} · ${helpWanted[0]!.game.by.name}`,
    art: helpWanted[0]!.game.art,
    status: 'In progress',
    color: 'success',
    value: '',
  },
  {
    title: myBounties[1]!.title,
    line: `${myBounties[1]!.game} · Bounty`,
    art: myBounties[1]!.art,
    status: 'Paid',
    color: 'neutral',
    value: `$${myBounties[1]!.amount}`,
  },
] as const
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
    <div class="flex flex-col gap-6">
      <template v-if="stage === 'guest'">
        <div class="flex items-end justify-between gap-6">
          <h1 class="font-heading text-4xl font-semibold text-highlighted">What brings you here?</h1>
          <UButton color="neutral" variant="outline" icon="i-lucide-key-round">{{ $t('i_have_a_code') }}</UButton>
        </div>
        <div class="grid grid-cols-3 gap-6">
          <article v-for="path in paths" :key="path.title" class="relative h-64 overflow-hidden rounded-2xl bg-inverted">
            <img :src="path.image" alt="" class="absolute inset-0 size-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t to-transparent" :class="path.tint" />
            <div class="absolute inset-x-0 bottom-0 p-6">
              <p class="text-sm text-white/85">I want to</p>
              <h2 class="font-heading text-2xl font-semibold text-white">{{ path.title }}</h2>
            </div>
          </article>
        </div>
      </template>

      <template v-else>
        <div class="flex items-center gap-4">
          <UAvatar :src="people.ana.face" :alt="people.ana.name" size="3xl" />
          <h1 class="font-heading text-4xl font-semibold text-highlighted">
            {{ stage === 'new' ? 'Welcome' : 'Hi' }}, {{ people.ana.name }}
          </h1>
        </div>
        <div class="grid grid-cols-4 gap-6">
          <UCard v-for="number in numbers" :key="number.label" variant="bordered">
            <div class="flex items-center justify-between gap-3">
              <div>
                <p class="text-sm text-muted">{{ number.label }}</p>
                <p class="mt-1 font-heading text-3xl font-semibold text-highlighted">{{ number.value }}</p>
              </div>
              <div class="flex size-11 items-center justify-center rounded-full bg-elevated">
                <UIcon :name="number.icon" class="size-5 text-primary" />
              </div>
            </div>
          </UCard>
        </div>
      </template>

      <div class="grid grid-cols-12 items-start gap-6">
        <div class="col-span-8 flex flex-col gap-6">
          <UCard v-if="stage === 'guest'" variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
            <div class="flex items-center justify-between px-4 pb-2 pt-4">
              <h2 class="font-heading text-xl font-semibold text-highlighted">Finished games</h2>
              <UButton color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-arrow-right">
                {{ $t('see_all') }}
              </UButton>
            </div>
            <ul class="divide-y divide-default">
              <GameRow v-for="game in games.finished" :key="game.id" :game="game" />
            </ul>
          </UCard>

          <template v-if="stage === 'new'">
            <UCard>
              <div class="flex items-center gap-4">
                <div
                  class="flex size-14 shrink-0 items-center justify-center rounded-full"
                  style="background: conic-gradient(var(--ui-primary) 180deg, var(--ui-bg-accented) 180deg)"
                >
                  <div class="flex size-11 items-center justify-center rounded-full bg-default text-sm font-semibold text-highlighted">
                    2/4
                  </div>
                </div>
                <h2 class="font-heading text-2xl font-semibold text-highlighted">Get started</h2>
              </div>
              <ul class="mt-5 flex flex-col gap-1">
                <li v-for="item in checklist" :key="item.label" class="flex items-center gap-3 rounded-lg px-2 py-2">
                  <span
                    class="flex size-5 shrink-0 items-center justify-center rounded-full"
                    :class="item.done ? 'bg-success text-inverted' : 'border-2 border-dashed border-accented'"
                  >
                    <UIcon v-if="item.done" name="i-lucide-check" class="size-3" />
                  </span>
                  <span class="text-base" :class="item.done ? 'text-dimmed line-through' : 'text-default'">
                    {{ item.label }}
                  </span>
                </li>
              </ul>
            </UCard>

            <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
              <h2 class="px-4 pb-2 pt-4 font-heading text-xl font-semibold text-highlighted">Pick a program</h2>
              <ul class="divide-y divide-default">
                <li v-for="program in programs" :key="program.id" class="flex items-center gap-4 px-4 py-3">
                  <img :src="program.banner" alt="" class="h-12 w-28 shrink-0 rounded-lg object-cover" />
                  <div class="min-w-0 flex-1">
                    <p class="flex items-center gap-2 text-sm font-semibold text-highlighted">
                      {{ program.name }}
                      <UBadge v-if="program.first" color="secondary" variant="soft" size="sm">Start here</UBadge>
                    </p>
                    <p class="truncate text-xs text-muted">{{ program.shape }} · {{ program.makes }}</p>
                  </div>
                  <UButton :color="program.first ? 'primary' : 'neutral'" :variant="program.first ? 'solid' : 'outline'">
                    Join
                  </UButton>
                </li>
              </ul>
            </UCard>
          </template>

          <template v-if="stage === 'learning'">
            <UCard :ui="{ body: 'p-0 sm:p-0' }" class="overflow-hidden">
              <div class="flex items-stretch">
                <img :src="enrollment.banner" alt="" class="w-56 shrink-0 object-cover object-left" />
                <div class="flex flex-1 items-center justify-between gap-6 p-6">
                  <div class="min-w-0">
                    <UBadge color="success" variant="soft" icon="i-lucide-radio">{{ enrollment.nextSession }}</UBadge>
                    <h2 class="mt-3 font-heading text-2xl font-semibold text-highlighted">
                      Session {{ enrollment.session }} · {{ enrollment.milestone }}
                    </h2>
                    <p class="mt-1 text-sm text-muted">{{ enrollment.program }} · {{ enrollment.percent }}%</p>
                    <UProgress :model-value="enrollment.percent" class="mt-3 w-72" />
                  </div>
                  <UButton size="xl" icon="i-lucide-play" class="shrink-0">Resume</UButton>
                </div>
              </div>
            </UCard>

            <UCard v-if="games.mine" variant="bordered">
              <div class="flex items-center gap-4">
                <img :src="games.mine.art" alt="" class="size-16 shrink-0 rounded-xl object-cover" />
                <div class="min-w-0 flex-1">
                  <p class="text-sm text-muted">Your game</p>
                  <h2 class="truncate font-heading text-xl font-semibold text-highlighted">{{ games.mine.title }}</h2>
                </div>
                <UButton color="neutral" variant="outline" class="shrink-0">Open my game</UButton>
              </div>
              <ol class="mt-5 grid grid-cols-5 gap-2">
                <li v-for="(milestone, index) in milestones" :key="milestone">
                  <div
                    class="h-1.5 rounded-full"
                    :class="
                      index < enrollment.milestoneNumber - 1
                        ? 'bg-success'
                        : index === enrollment.milestoneNumber - 1
                          ? 'bg-primary'
                          : 'bg-accented'
                    "
                  />
                  <p
                    class="mt-2 truncate text-xs"
                    :class="
                      index === enrollment.milestoneNumber - 1 ? 'font-semibold text-highlighted' : 'text-muted'
                    "
                  >
                    {{ milestone }}
                  </p>
                </li>
              </ol>
            </UCard>

            <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
              <div class="flex items-center justify-between px-4 pb-2 pt-4">
                <h2 class="font-heading text-xl font-semibold text-highlighted">Your tasks</h2>
                <UButton color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-arrow-right">
                  {{ $t('see_all') }}
                </UButton>
              </div>
              <ul class="divide-y divide-default">
                <li v-for="task in tasks" :key="task.title" class="flex items-center gap-4 px-4 py-3">
                  <p class="min-w-0 flex-1 truncate text-sm font-semibold text-highlighted">{{ task.title }}</p>
                  <UBadge :color="task.color" variant="soft">{{ task.status }}</UBadge>
                  <span class="w-20 text-right text-sm text-muted">{{ task.due }}</span>
                  <span class="w-20 text-right text-sm font-semibold text-secondary">+ {{ task.xp }} XP</span>
                </li>
              </ul>
            </UCard>
          </template>

          <template v-if="stage === 'graduate'">
            <UCard :ui="{ body: 'p-0 sm:p-0' }" class="overflow-hidden">
              <div class="flex items-stretch">
                <img :src="enrollment.banner" alt="" class="w-56 shrink-0 object-cover object-left" />
                <div class="flex flex-1 items-center justify-between gap-6 p-6">
                  <div>
                    <UBadge color="success" variant="soft" icon="i-lucide-check">Completed</UBadge>
                    <h2 class="mt-3 font-heading text-2xl font-semibold text-highlighted">{{ enrollment.program }}</h2>
                    <p class="mt-1 text-sm text-muted">18 of 18 sessions · The Lantern Keeper shipped</p>
                  </div>
                  <UButton size="lg" color="neutral" variant="outline" icon="i-lucide-award" class="shrink-0">
                    {{ $t('open_certificate') }}
                  </UButton>
                </div>
              </div>
            </UCard>

            <section>
              <h2 class="mb-3 font-heading text-xl font-semibold text-highlighted">What's next</h2>
              <div class="grid grid-cols-3 gap-6">
                <UCard v-for="option in next" :key="option.title" variant="bordered">
                  <div class="flex size-11 items-center justify-center rounded-full bg-elevated">
                    <UIcon :name="option.icon" class="size-5 text-primary" />
                  </div>
                  <h3 class="mt-4 font-heading text-lg font-semibold text-highlighted">{{ option.title }}</h3>
                  <p class="text-sm text-muted">{{ option.line }}</p>
                  <UButton block color="neutral" variant="outline" class="mt-4">{{ option.action }}</UButton>
                </UCard>
              </div>
            </section>
          </template>

          <template v-if="stage === 'contributor'">
            <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
              <h2 class="px-4 pb-2 pt-4 font-heading text-xl font-semibold text-highlighted">Your work</h2>
              <ul class="divide-y divide-default">
                <li v-for="item in work" :key="item.title" class="flex items-center gap-4 px-4 py-3">
                  <img :src="item.art" alt="" class="size-11 shrink-0 rounded-lg object-cover" />
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-sm font-semibold text-highlighted">{{ item.title }}</p>
                    <p class="truncate text-xs text-muted">{{ item.line }}</p>
                  </div>
                  <UBadge :color="item.color" variant="soft">{{ item.status }}</UBadge>
                  <span class="w-14 text-right font-heading text-base font-semibold text-highlighted">{{ item.value }}</span>
                </li>
              </ul>
            </UCard>

            <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
              <div class="flex items-center justify-between px-4 pb-2 pt-4">
                <h2 class="font-heading text-xl font-semibold text-highlighted">Open bounties</h2>
                <UButton color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-arrow-right">
                  {{ $t('see_all') }}
                </UButton>
              </div>
              <ul class="divide-y divide-default">
                <li v-for="bounty in openBounties" :key="bounty.id" class="flex items-center gap-4 px-4 py-3">
                  <img :src="bounty.art" alt="" class="size-11 shrink-0 rounded-lg object-cover" />
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-sm font-semibold text-highlighted">{{ bounty.title }}</p>
                    <p class="truncate text-xs text-muted">{{ bounty.game }}</p>
                  </div>
                  <UBadge color="neutral" variant="subtle" :icon="kindIcons[bounty.kind]">{{ bounty.kind }}</UBadge>
                  <span class="w-14 text-right font-heading text-base font-semibold text-highlighted">${{ bounty.amount }}</span>
                  <UButton size="sm" color="neutral" variant="outline">Claim</UButton>
                </li>
              </ul>
            </UCard>
          </template>

          <UCard v-if="at(stage, 'graduate')" variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
            <h2 class="px-4 pb-2 pt-4 font-heading text-xl font-semibold text-highlighted">Games that need a hand</h2>
            <ul class="divide-y divide-default">
              <li v-for="request in helpWanted" :key="request.id" class="flex items-center gap-4 px-4 py-3">
                <img :src="request.game.art" alt="" class="size-11 shrink-0 rounded-lg object-cover" />
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-semibold text-highlighted">{{ request.title }}</p>
                  <p class="truncate text-xs text-muted">{{ request.game.title }} · {{ request.game.by.name }}</p>
                </div>
                <UBadge color="neutral" variant="subtle" :icon="kindIcons[request.kind]">{{ request.kind }}</UBadge>
                <span class="w-14 text-right text-sm text-muted">{{ request.time }}</span>
                <UButton size="sm" color="neutral" variant="outline">Lend a hand</UButton>
              </li>
            </ul>
          </UCard>
        </div>

        <aside class="col-span-4 flex flex-col gap-6">
          <UCard v-if="stage === 'contributor'" variant="bordered">
            <h2 class="font-heading text-lg font-semibold text-highlighted">Recognition</h2>
            <ul class="mt-4 flex flex-col gap-3">
              <li v-for="badge in recognition" :key="badge.kind" class="flex items-center gap-3">
                <div class="flex size-9 items-center justify-center rounded-full bg-elevated">
                  <UIcon :name="kindIcons[badge.kind]" class="size-4 text-primary" />
                </div>
                <span class="flex-1 text-sm text-default">{{ badge.kind }}</span>
                <span class="text-sm font-semibold text-highlighted">x{{ badge.count }}</span>
              </li>
            </ul>
          </UCard>

          <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
            <h2 class="px-4 pb-2 pt-4 font-heading text-lg font-semibold text-highlighted">Games in the making</h2>
            <ul class="divide-y divide-default">
              <GameRow v-for="game in games.making.slice(0, 4)" :key="game.id" :game="game" />
            </ul>
          </UCard>

          <UCard v-if="stage !== 'guest'" variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
            <h2 class="px-4 pb-2 pt-4 font-heading text-lg font-semibold text-highlighted">Finished games</h2>
            <ul class="divide-y divide-default">
              <GameRow v-for="game in games.finished.slice(0, 3)" :key="game.id" :game="game" />
            </ul>
          </UCard>

          <EventsCard v-if="stage !== 'guest'" />
        </aside>
      </div>
    </div>
  </AppSimplePage>
</template>
