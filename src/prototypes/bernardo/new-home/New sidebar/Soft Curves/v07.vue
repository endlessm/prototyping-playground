<!-- @studio-id 8wb0da64rm38zyt3 -->
<!--
  Soft Curves: v06 with the hero and the sidebar picked in Elements, which it follows when another version is picked
  (`_home/picked.ts`). The sidebar opens and closes on a playful spring, and the page beside it moves with it, without
  the bounce.
-->
<script setup lang="ts">
import gameShot from '~/assets/images/games/game-built.png'
import AppPage from '~/components/App/AppPage.vue'
import { provideCardVariant } from '../../_home/cards'
import FeedPost from '../../_home/FeedPost.vue'
import HomeHero from '../../_home/hero/HomeHero.vue'
import { pickedHero, pickedSidebar } from '../../_home/picked'
import ProgramCard from '../../_home/ProgramCard.vue'
import Frame from '../../_shell/Frame.vue'

provideCardVariant('shaded')

const { locale } = useI18n()

const myPrograms = [
  {
    id: 42,
    name: 'Make your first platformer',
    short_description:
      'Build a small platformer over eight weeks, one mechanic at a time: running, jumping, enemies and a final level.',
    image_url: null,
    program_kind_id: 'regular',
    program_status_id: 'inprogress',
    tasks_count: 12,
    my_cohorts: [{ id: 301, name: 'Spring 2026 · Tuesdays' }],
  },
  {
    id: 43,
    name: 'Pixel art basics',
    short_description:
      'Learn palettes, shading and animation frames, then draw the sprites for a character of your own.',
    image_url: null,
    program_kind_id: 'regular',
    program_status_id: 'notstarted',
    tasks_count: 8,
    my_cohorts: [{ id: 302, name: 'Spring 2026 · Saturdays' }],
  },
]

const now = Date.now()
const ago = (hours: number) => new Date(now - hours * 3_600_000).toISOString()
const person = (id: number, username: string) => ({
  id,
  username,
  metadata: { image_url: null },
})
const likes = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: 9900 + index,
    user_id: 300 + index,
    like_type: 'THUMBS_UP',
  }))

const posts = [
  {
    id: 9801,
    object_id: 4120,
    object_feed_type_id: 'announcement',
    created_at: ago(5),
    is_pinned: true,
    description:
      '<p>Game jam this Saturday! Theme drops at 10am. Team up in your cohort or go solo.</p>',
    image_url: null,
    user: person(103, 'alex.admin'),
    related_object: { resource_name: 'page', id: 1, name: 'Main Feed' },
    comments: [],
    likes: likes(14),
    files: [],
    links: [],
    tags: null,
    flagged_by_user: null,
  },
  {
    id: 9802,
    object_id: 4120,
    object_feed_type_id: 'progress',
    created_at: ago(9),
    is_pinned: false,
    description:
      '<p>First playable level of my platformer is up. The double jump finally feels right!</p>',
    image_url: gameShot,
    user: person(307, 'BraveFalcon77'),
    related_object: {
      resource_name: 'program',
      id: 42,
      name: 'Make your first platformer',
    },
    comments: [
      {
        id: 9811,
        description: '<p>That jump arc looks great. What engine are you using?</p>',
        user: person(202, 'priya'),
        created_at: ago(8),
      },
    ],
    likes: likes(6),
    files: [],
    links: [],
    tags: 'platformer,level-design',
    flagged_by_user: null,
  },
  {
    id: 9803,
    object_id: 4120,
    object_feed_type_id: 'question',
    created_at: ago(26),
    is_pinned: false,
    description:
      '<p>How do you all keep your pixel art consistent? Do you use a fixed palette or pick colors as you go?</p>',
    image_url: null,
    user: person(302, 'SunnyOtter512'),
    related_object: { resource_name: 'page', id: 1, name: 'Main Feed' },
    comments: [],
    likes: likes(2),
    files: [],
    links: [],
    tags: null,
    flagged_by_user: null,
  },
]

// Dates count from today, so the events are always upcoming.
const inDays = (days: number, hour: number) => {
  const date = new Date(now + days * 86_400_000)
  date.setHours(hour, 0, 0, 0)
  return date
}
const events = [
  { id: 9701, title: 'Studio Live', start: inDays(3, 15) },
  { id: 9702, title: 'Game jam kickoff', start: inDays(5, 10) },
  { id: 9703, title: 'Pixel art workshop', start: inDays(9, 14) },
]
const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleString(locale.value, options)
</script>

<script lang="ts">
import { notificationQueries } from '../../_shell/notifications'

export const system = {
  user: pickedSidebar.user,
  shell: false,
  sample: { queries: notificationQueries },
}
</script>

<template>
  <Frame
    floating
    clay
    playful
    :peek="pickedSidebar.peek"
    class="home"
    :style="{ '--mosaic-grey': pickedHero.grey, '--mosaic-opacity': pickedHero.opacity / 100 }"
  >
    <AppPage>
      <HomeHero :backdrop="pickedHero.backdrop" :learn="pickedHero.learn" :featured="pickedHero.featured" :bright="pickedHero.bright" />
      <UContainer class="mt-8 flex flex-col gap-10">
        <section class="flex flex-col gap-4">
          <div class="flex items-center justify-between gap-4">
            <h2 class="text-lg font-semibold text-highlighted">{{ $t('current_programs') }}</h2>
            <UButton
              to="/programs/"
              color="neutral"
              variant="ghost"
              size="sm"
              trailing-icon="i-lucide-arrow-right"
              class="no-underline"
              :label="$t('see_all')"
            />
          </div>
          <div class="grid gap-6 lg:grid-cols-2">
            <ProgramCard v-for="program in myPrograms" :key="program.id" :program="program" />
          </div>
        </section>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <aside class="lg:order-2 lg:pt-11">
            <div class="flex flex-col gap-6 lg:sticky lg:top-6">
              <UCard variant="shaded" :ui="{ body: 'flex flex-col gap-4' }">
                <div class="flex flex-col gap-1">
                  <h2 class="text-base font-semibold text-highlighted">{{ $t('access_code') }}</h2>
                  <p class="text-sm text-muted">
                    {{ $t('access_code_if_you_are_part_of_a_program') }}
                  </p>
                </div>
                <UButton
                  color="neutral"
                  variant="outline"
                  icon="i-lucide-ticket"
                  block
                  :label="$t('i_have_a_code')"
                />
              </UCard>

              <UCard variant="shaded" :ui="{ body: 'flex flex-col gap-3' }">
                <h2 class="text-base font-semibold text-highlighted">
                  {{ $t('events.upcoming_events') }}
                </h2>
                <ul class="-mx-2 flex flex-col">
                  <li v-for="event in events" :key="event.id">
                    <NuxtLink
                      :to="`/live-event/${event.id}/`"
                      class="flex items-center gap-3 rounded-xl p-2 no-underline hover:bg-elevated/50 hover:no-underline focus-visible:outline-2 focus-visible:outline-secondary"
                    >
                      <span
                        class="flex size-11 shrink-0 flex-col items-center justify-center rounded-lg bg-elevated"
                      >
                        <span class="text-xs text-muted">{{
                          format(event.start, { month: 'short' })
                        }}</span>
                        <span class="text-sm font-semibold text-highlighted tabular-nums">{{
                          format(event.start, { day: 'numeric' })
                        }}</span>
                      </span>
                      <span class="flex min-w-0 flex-col">
                        <span class="truncate text-sm font-medium text-highlighted">{{
                          event.title
                        }}</span>
                        <span class="text-xs text-muted">{{
                          format(event.start, {
                            weekday: 'long',
                            hour: 'numeric',
                            minute: '2-digit',
                          })
                        }}</span>
                      </span>
                    </NuxtLink>
                  </li>
                </ul>
              </UCard>
            </div>
          </aside>

          <section class="flex min-w-0 flex-col gap-4 lg:order-1 lg:col-span-2">
            <h2 class="text-lg font-semibold text-highlighted">{{ $t('feed') }}</h2>
            <div class="flex flex-col gap-6">
              <FeedPost v-for="post in posts" :key="post.id" :post="post" />
            </div>
          </section>
        </div>
      </UContainer>
    </AppPage>
  </Frame>
</template>

<style scoped>
/* Links and focus take the page's black. */
.home {
  --ui-secondary: var(--color-slate-900);
}

/* The field starts at the edge of the screen; the words stay centred beside the sidebar. */
.home :deep(.hero) {
  margin-inline-start: calc(-1 * var(--sidebar-room));
  padding-inline-start: var(--sidebar-room);
  transition:
    margin var(--room-move),
    padding var(--room-move);
}

@media (prefers-reduced-motion: reduce) {
  .home :deep(.hero) {
    transition: none;
  }
}
</style>
