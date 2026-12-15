<!-- @studio-id a9hsmsf2aczxf0yk -->
<!-- @studio-state xz89fvzb6ykpq43a Guest -->
<!-- @studio-state rydkax2g8kpdggyv New member -->
<!-- @studio-state qgy3wawkxxt7e3rp In a program -->
<!-- @studio-state az3eyrbqaagsd3r6 Program completed -->
<!-- @studio-state jxxy159n0j92v0rg Contributor -->
<!--
  Alternative B, "Wall": the home is the community's games. One spotlight holds the game that matters most to the
  learner right now, and a wall mixes finished games, games in the making, requests for help and paid bounties. The
  stage changes what the spotlight is, what leads the wall and which tiles carry a way to take part.
-->
<script setup lang="ts">
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import EventsCard from '../_home/EventsCard.vue'
import {
  at,
  bounties,
  enrollment,
  gamesFor,
  helpWanted,
  kindIcons,
  myBounties,
  openBounties,
  programs,
  type Game,
  type Stage,
} from '../_home/world'

const props = withDefaults(defineProps<{ stage?: Stage }>(), { stage: 'learning' })

const games = computed(() => gamesFor(props.stage))

interface Tile {
  id: string
  type: 'finished' | 'making' | 'help' | 'bounty' | 'empty'
  title: string
  line: string
  art?: string
  face?: string
  percent?: number
  plays?: number
  kind?: string
  amount?: number
  mine?: boolean
}

const gameTile = (game: Game): Tile => ({
  id: game.id,
  type: game.percent ? 'making' : 'finished',
  title: game.title,
  line: `${game.by.name} · ${game.program}`,
  art: game.art,
  face: game.by.face,
  percent: game.percent,
  plays: game.plays,
  mine: game.mine,
})

const helpTiles = helpWanted.map<Tile>((request) => ({
  id: request.id,
  type: 'help',
  title: request.title,
  line: `${request.game.title} · ${request.time}`,
  art: request.game.art,
  face: request.game.by.face,
  kind: request.kind,
}))

const bountyTiles = openBounties.map<Tile>((bounty) => ({
  id: bounty.id,
  type: 'bounty',
  title: bounty.title,
  line: bounty.game,
  art: bounty.art,
  kind: bounty.kind,
  amount: bounty.amount,
}))

const emptyTile: Tile = { id: 'empty', type: 'empty', title: 'Your game goes here', line: '' }

const filters = [
  { id: 'all', label: 'All' },
  { id: 'finished', label: 'Finished' },
  { id: 'making', label: 'In the making' },
  { id: 'help', label: 'Needs a hand' },
  { id: 'bounty', label: 'Bounties' },
] as const

const filter = ref<(typeof filters)[number]['id']>('all')

const tiles = computed(() => {
  const featured = at(props.stage, 'learning') ? 0 : 1
  const finished = games.value.finished
    .filter((game) => !game.mine)
    .slice(featured)
    .map(gameTile)
  const making = games.value.making.filter((game) => !game.mine).map(gameTile)
  const mine = games.value.mine ? [gameTile(games.value.mine)] : []
  const mixed = finished.flatMap((tile, index) => (making[index] ? [tile, making[index]] : [tile]))

  const byStage: Record<Stage, Tile[]> = {
    guest: mixed,
    new: [emptyTile, ...mixed],
    learning: [...making, ...finished],
    graduate: [...helpTiles, ...mixed],
    contributor: [...bountyTiles, ...helpTiles, ...mixed],
  }
  const all = byStage[props.stage]
  const shown = filter.value === 'all' ? all : [...mine, ...all].filter((tile) => tile.type === filter.value)
  return shown.slice(0, 9)
})

const bounty = myBounties[0]!

const spotlight = computed(() => {
  const mine = games.value.mine
  const featured = games.value.finished.find((game) => !game.mine)!
  if (props.stage === 'contributor') {
    return {
      art: bounty.art,
      badge: { label: 'In review', color: 'warning' as const },
      title: bounty.title,
      line: `${bounty.game} · $${bounty.amount}`,
      primary: { label: 'Open bounty', icon: undefined },
      secondary: 'See earnings',
    }
  }
  if (props.stage === 'graduate') {
    return {
      art: mine!.art,
      badge: { label: 'Live in Threadbare', color: 'success' as const },
      title: mine!.title,
      line: `Your game · ${mine!.plays} plays`,
      primary: { label: 'Play it', icon: 'i-lucide-play' },
      secondary: 'Share',
    }
  }
  if (props.stage === 'learning') {
    return {
      art: mine!.art,
      badge: { label: 'In the making', color: 'secondary' as const },
      title: mine!.title,
      line: `Your game · ${enrollment.program} · Session ${enrollment.session} of ${enrollment.sessions}`,
      primary: { label: `Resume: ${enrollment.task}`, icon: 'i-lucide-play' },
      secondary: 'Share progress',
    }
  }
  return {
    art: featured.art,
    badge: { label: 'Made in Core: Threadbare', color: 'neutral' as const },
    title: featured.title,
    line: `${featured.by.name} · ${featured.plays} plays`,
    primary: { label: 'Play', icon: 'i-lucide-play' },
    secondary: props.stage === 'guest' ? 'Sign up' : 'Pick a program',
  }
})

const credits = [
  { game: 'The Lantern Keeper', art: gamesFor('contributor').mine!.art, role: 'Maker' },
  { game: 'Threadbound', art: helpWanted[0]!.game.art, role: 'Playtester' },
  { game: 'Pixel Racer', art: bounties[1]!.art, role: 'Bug fix · $25' },
  { game: 'Spooltown', art: helpWanted[1]!.game.art, role: 'Tile art' },
]

const wallTitle = computed(() => {
  const byStage: Record<Stage, string> = {
    guest: 'Made by learners',
    new: 'Made by learners',
    learning: 'Made alongside you',
    graduate: 'Games that need a hand',
    contributor: 'Open to you',
  }
  return byStage[props.stage]
})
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
    <div class="flex flex-col gap-10">
      <section class="relative h-[440px] overflow-hidden rounded-2xl bg-inverted">
        <img :src="spotlight.art" alt="" class="absolute inset-0 size-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
        <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 p-10">
          <div class="min-w-0">
            <UBadge :color="spotlight.badge.color" variant="solid" size="lg">{{ spotlight.badge.label }}</UBadge>
            <h1 class="mt-4 font-heading text-5xl font-semibold text-white">{{ spotlight.title }}</h1>
            <p class="mt-2 text-lg text-white/85">{{ spotlight.line }}</p>
            <UProgress
              v-if="stage === 'learning'"
              :model-value="enrollment.percent"
              class="mt-5 w-96"
              :ui="{ base: 'bg-white/25' }"
            />
          </div>
          <div class="flex shrink-0 items-center gap-3">
            <UButton size="xl" :icon="spotlight.primary.icon">{{ spotlight.primary.label }}</UButton>
            <UButton size="xl" color="neutral" variant="solid" class="bg-white/15 text-white hover:bg-white/25">
              {{ spotlight.secondary }}
            </UButton>
          </div>
        </div>
      </section>

      <section v-if="stage === 'contributor'">
        <h2 class="mb-4 font-heading text-2xl font-semibold text-highlighted">Your name is on</h2>
        <div class="grid grid-cols-4 gap-4">
          <UCard v-for="credit in credits" :key="credit.game" variant="bordered" :ui="{ body: 'p-3 sm:p-3' }">
            <div class="flex items-center gap-3">
              <img :src="credit.art" alt="" class="size-14 rounded-xl object-cover" />
              <div class="min-w-0">
                <p class="truncate font-heading text-base font-semibold text-highlighted">{{ credit.game }}</p>
                <p class="truncate text-sm text-muted">{{ credit.role }}</p>
              </div>
            </div>
          </UCard>
        </div>
      </section>

      <section>
        <div class="mb-5 flex items-center justify-between gap-6">
          <h2 class="font-heading text-2xl font-semibold text-highlighted">{{ wallTitle }}</h2>
          <div class="flex items-center gap-2">
            <UButton
              v-for="option in filters"
              :key="option.id"
              size="sm"
              color="neutral"
              :variant="filter === option.id ? 'solid' : 'outline'"
              @click="filter = option.id"
            >
              {{ option.label }}
            </UButton>
          </div>
        </div>

        <div class="grid auto-rows-[230px] grid-cols-4 gap-4">
          <article
            v-for="(tile, index) in tiles"
            :key="tile.id"
            class="relative overflow-hidden rounded-2xl"
            :class="[
              index === 0 ? 'col-span-2 row-span-2' : '',
              tile.type === 'empty' ? 'border-2 border-dashed border-accented bg-default' : 'bg-inverted',
            ]"
          >
            <div v-if="tile.type === 'empty'" class="flex size-full flex-col items-center justify-center gap-4 p-8">
              <div class="flex size-16 items-center justify-center rounded-full bg-elevated">
                <UIcon name="i-lucide-plus" class="size-7 text-primary" />
              </div>
              <h3 class="font-heading text-2xl font-semibold text-highlighted">{{ tile.title }}</h3>
              <UButton size="lg">Pick a program</UButton>
            </div>

            <template v-else>
              <img :src="tile.art" alt="" class="absolute inset-0 size-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              <div class="absolute left-3 top-3 flex items-center gap-2">
                <UBadge v-if="tile.mine" color="primary" variant="solid">Yours</UBadge>
                <UBadge v-if="tile.type === 'bounty'" color="success" variant="solid" class="font-semibold">
                  ${{ tile.amount }}
                </UBadge>
                <UBadge v-if="tile.type === 'help'" color="secondary" variant="solid" icon="i-lucide-hand-helping" />
                <UBadge
                  v-if="tile.kind"
                  color="neutral"
                  variant="solid"
                  class="whitespace-nowrap"
                  :icon="kindIcons[tile.kind]"
                >
                  {{ tile.kind }}
                </UBadge>
              </div>

              <div class="absolute inset-x-0 bottom-0 p-4">
                <h3
                  class="font-heading font-semibold text-white"
                  :class="index === 0 ? 'text-3xl' : 'line-clamp-2 text-lg leading-snug'"
                >
                  {{ tile.title }}
                </h3>
                <div class="mt-1 flex items-center gap-1.5">
                  <UAvatar v-if="tile.face" :src="tile.face" alt="" size="2xs" />
                  <span class="truncate text-sm text-white/80">{{ tile.line }}</span>
                </div>
                <UProgress
                  v-if="tile.type === 'making'"
                  :model-value="tile.percent"
                  size="xs"
                  class="mt-3"
                  :ui="{ base: 'bg-white/25' }"
                />
                <div v-else-if="tile.type === 'finished'" class="mt-3 flex items-center justify-between">
                  <span class="flex items-center gap-1 text-xs text-white/80">
                    <UIcon name="i-lucide-gamepad-2" class="size-3.5" />{{ tile.plays }} plays
                  </span>
                  <UButton size="xs" color="neutral" variant="solid" icon="i-lucide-play" class="bg-white text-highlighted hover:bg-white/90">
                    {{ $t('play') }}
                  </UButton>
                </div>
                <UButton
                  v-else
                  size="sm"
                  color="neutral"
                  variant="solid"
                  class="mt-3 bg-white text-highlighted hover:bg-white/90"
                >
                  {{ tile.type === 'bounty' ? 'Claim' : 'Lend a hand' }}
                </UButton>
              </div>
            </template>
          </article>
        </div>
      </section>

      <section v-if="!at(stage, 'learning')">
        <h2 class="mb-4 font-heading text-2xl font-semibold text-highlighted">Make your own</h2>
        <div class="grid grid-cols-3 gap-4">
          <UCard
            v-for="program in programs"
            :key="program.id"
            variant="bordered"
            class="overflow-hidden"
            :ui="{ body: 'p-0 sm:p-0' }"
          >
            <img :src="program.banner" alt="" class="aspect-[4/1] w-full object-cover" />
            <div class="flex items-center justify-between gap-3 p-4">
              <div class="min-w-0">
                <h3 class="font-heading text-lg font-semibold text-highlighted">{{ program.name }}</h3>
                <p class="truncate text-sm text-muted">{{ program.shape }} · {{ program.makes }}</p>
              </div>
              <UButton color="neutral" variant="outline" class="shrink-0">{{ stage === 'guest' ? 'See' : 'Join' }}</UButton>
            </div>
          </UCard>
        </div>
      </section>

      <EventsCard v-if="at(stage, 'new')" row />
    </div>
  </AppSimplePage>
</template>
