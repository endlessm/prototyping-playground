<!-- @studio-id 2cdr86dr7e6x2vpd -->
<!--
  Today's desktop home (../Home.vue) with the sidebar proposed in Onboarding Flows instead of the app's. Everything
  beside the sidebar is unchanged.
-->
<script setup lang="ts">
import gameShot from '~/assets/images/games/game-built.png'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Hero from '~/components/Dashboard/Hero.vue'
import UpcomingEvents from '~/components/Dashboard/UpcomingEvents.vue'
import PostCard from '~/components/CommunityFeed/PostCard.vue'
import UserProfile from '~/components/Profile/UserProfile.vue'
import ProgramTile from '~/components/Program/ProgramTile.vue'
import AccessCode from '~/components/shared/AccessCode.vue'
import Frame from '../../_shell/Frame.vue'

const { $auth } = useNuxtApp()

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
</script>

<script lang="ts">
import { notificationQueries } from '../../_shell/notifications'

const upcomingEventInstances = [
  {
    id: '9701-2026-12-12',
    title: 'Studio Live',
    start: '2026-12-12T18:00:00.000Z',
    event: { id: 9701 },
  },
  {
    id: '9702-2026-12-13',
    title: 'Game jam kickoff',
    start: '2026-12-13T13:00:00.000Z',
    event: { id: 9702 },
  },
  {
    id: '9703-2026-12-17',
    title: 'Pixel art workshop',
    start: '2026-12-17T17:00:00.000Z',
    event: { id: 9703 },
  },
]

export const system = {
  user: 'learner',
  shell: false,
  sample: {
    queries: { ...notificationQueries, UpcomingEventInstances: { upcomingEventInstances } },
  },
}

</script>

<template>
  <Frame>
    <AppSimplePage>
      <template #hero>
        <Hero class="mb-14" :logged-in="$auth.loggedIn" />
      </template>

      <div class="grid grid-cols-12 gap-6 md:mx-8">
        <section
          class="relative order-1 col-span-12 h-full lg:order-1 lg:col-span-3"
        >
          <UserProfile />
        </section>
        <section class="order-3 col-span-12 max-xl:pr-0 lg:order-2 lg:col-span-6">
          <div class="max-sm:mr-0">
            <section class="mb-12 w-full">
              <section class="mb-3 flex justify-between">
                <p class="text-gray-light text-xs uppercase">
                  {{ $t('current_programs') }}
                </p>
                <NuxtLink
                  to="/programs/"
                  class="rounded-lg border-0 text-xs text-[#979797] no-underline"
                  >{{ $t('see_all') }}&nbsp;&#8594;
                </NuxtLink>
              </section>
              <section class="mb-6 flex flex-col gap-y-6">
                <ProgramTile
                  v-for="program in myPrograms"
                  :key="`user-program-${program.id}`"
                  :test-attr-data="program.name"
                  :program="program"
                  :cohorts="program.my_cohorts"
                  :is-mine="true"
                />
              </section>
            </section>

            <PostCard
              v-for="post in posts"
              :id="`post-${post.id}`"
              :key="post.id"
              class="mb-10"
              :post="post"
              :enable-pinning="false"
              :show-source-link="true"
              comment-permission="allowed"
              like-permission="allowed"
            />
          </div>
        </section>
        <section
          class="relative order-2 col-span-12 h-full lg:order-3 lg:col-span-3"
        >
          <section class="sticky top-24">
            <section class="flex flex-col gap-y-6">
              <AccessCode
                :title="$t('access_code')"
                :description="$t('access_code_if_you_are_part_of_a_program')"
                :button-text="$t('i_have_a_code')"
              />
              <UpcomingEvents />
            </section>
          </section>
        </section>
      </div>
    </AppSimplePage>
  </Frame>
</template>
