<!-- @studio-id tsa17v4wf336k3rb -->
<!-- @studio-state awdkj2xszhbth018 Signed in -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import Screen from './_parts/Screen.vue'
import { DOMAIN_TINT, LOOKING, OPEN_PROJECTS, SUBDOMAIN, type Domain } from './_parts/content'
import { useOnboarding } from './_parts/useOnboarding'
import { avatarFor } from './_parts/avatars'
import { JAMS } from './_parts/gallery'

// Collaborate: find people to make something with (Joana, 15 Dec 2026: "don't forget about the collaborate space").
// Three ways in: people looking for teammates, projects that need a hand, and the next jams. Posting yourself is the
// main action. Proposed: the app has no space like this. Who can post and message, and how a young learner's posts
// stay inside the boundary, follow the same consent rules as the feed (posts by under-18s without consent stay in
// their group) and are open for the spec.
const { s, gated } = useOnboarding()
const tab = ref<'people' | 'projects' | 'jams'>('people')
const role = ref<Domain | 'All'>('All')
const posted = ref(false)
const posting = ref(false)
const want = ref('A coder for my sheep-herding game')
const TABS = [
  { value: 'people', label: 'Looking for a team', icon: 'i-lucide-hand' },
  { value: 'projects', label: 'Projects that need help', icon: 'i-lucide-hammer' },
  { value: 'jams', label: 'Jams', icon: 'i-lucide-flame' },
]
const people = computed(() => [
  ...(posted.value ? [{ who: s.name, role: 'You', wants: want.value, tags: ['Godot'], domain: 'Game Design' as Domain }] : []),
  ...LOOKING,
  { who: 'BrightFox', role: 'Artist', wants: 'Anyone making a spooky game', tags: ['Pixel art', 'Aseprite'], domain: 'Art' as Domain },
  { who: 'sun-otter-17', role: 'Producer', wants: 'A team that wants to ship by spring', tags: ['Planning', 'GitHub'], domain: 'Management & Production' as Domain },
  { who: 'arizagadd', role: 'Programmer', wants: 'Artists for a racing StoryQuest', tags: ['GDScript', 'Spanish'], domain: 'Engineering' as Domain },
  { who: 'pip_makes', role: 'Marketer', wants: 'A finished game to make a trailer for', tags: ['Video', 'itch.io'], domain: 'Go to Market' as Domain },
].filter((p) => role.value === 'All' || p.domain === role.value))
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const SIGNED_IN = { signedIn: true, done: ['account'] }
export const system = frame()
export const states = [{ title: 'Signed in', system: frame(SIGNED_IN) }]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-8 pb-8">
        <header class="flex flex-wrap items-end justify-between gap-6">
          <div class="flex max-w-2xl flex-col gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-sm font-medium text-muted">Collaborate</span>
              <UBadge color="secondary" variant="soft" size="sm" label="Proposed" />
            </div>
            <h1 class="text-3xl md:text-4xl text-highlighted">Games are better made together.</h1>
            <p class="text-base text-muted">Find an artist for your quest, a coder for your idea, or a team for the next jam.</p>
          </div>
          <UButton size="lg" icon="i-lucide-plus" label="Post that you’re looking" @click="posting = true" />
        </header>

        <UTabs v-model="tab" :items="TABS" :content="false" color="neutral" variant="link" class="w-full" />

        <!-- People looking for teammates. -->
        <template v-if="tab === 'people'">
          <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by role">
            <UButton size="sm" color="neutral" :variant="role === 'All' ? 'solid' : 'outline'" label="Everyone" @click="role = 'All'" />
            <UButton v-for="d in Object.keys(DOMAIN_TINT) as Domain[]" :key="d" size="sm" color="neutral" :variant="role === d ? 'solid' : 'outline'" :aria-pressed="role === d" @click="role = d"><span class="size-2.5 rounded-full" :class="DOMAIN_TINT[d].dot" />{{ d }}</UButton>
          </div>
          <ul class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <li v-for="p in people" :key="p.who">
              <UCard variant="bordered" class="h-full" :class="p.role === 'You' ? 'border-secondary' : ''" :ui="{ body: 'flex h-full flex-col gap-4' }">
                <div class="flex items-center gap-3">
                  <UserAvatar :src="p.role === 'You' ? s.avatar || avatarFor(p.who) : avatarFor(p.who)" :alt="p.who" size="md" />
                  <div class="flex min-w-0 flex-col">
                    <span class="text-sm font-semibold text-highlighted">{{ p.who }}</span>
                    <span class="text-xs font-medium" :class="DOMAIN_TINT[p.domain].ink">{{ p.role }}</span>
                  </div>
                </div>
                <h3 class="text-base text-highlighted">Looking for {{ p.wants.charAt(0).toLowerCase() + p.wants.slice(1) }}</h3>
                <div class="mt-auto flex flex-wrap items-center justify-between gap-2">
                  <span class="flex flex-wrap gap-1.5"><UBadge v-for="t in p.tags" :key="t" color="neutral" variant="soft" size="sm" :label="t" /></span>
                  <UButton v-if="p.role !== 'You'" size="sm" color="neutral" variant="outline" icon="i-lucide-message-circle" label="Say hi" />
                </div>
              </UCard>
            </li>
          </ul>
        </template>

        <!-- Projects that need a hand. -->
        <ul v-else-if="tab === 'projects'" class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <li v-for="pr in OPEN_PROJECTS" :key="pr.title">
            <UCard variant="bordered" class="h-full overflow-hidden" :ui="{ body: 'flex flex-col p-0 sm:p-0' }">
              <img :src="pr.art" alt="" class="h-40 w-full object-cover [image-rendering:pixelated]" />
              <div class="flex flex-col gap-3 p-4">
                <div class="flex flex-col gap-0.5">
                  <h3 class="text-base text-highlighted">{{ pr.title }}</h3>
                  <span class="text-xs text-muted">by {{ pr.by }}</span>
                </div>
                <p class="text-sm text-muted">{{ pr.line }}</p>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="flex flex-wrap items-center gap-1.5">
                    <span class="text-xs text-muted">Needs</span>
                    <span v-for="n in pr.needs" :key="n" class="rounded-md px-1.5 py-0.5 text-xs font-medium" :class="[DOMAIN_TINT[SUBDOMAIN[n] ?? 'Game Design'].soft, DOMAIN_TINT[SUBDOMAIN[n] ?? 'Game Design'].ink]">{{ n }}</span>
                  </span>
                  <UButton size="sm" label="Offer to help" />
                </div>
              </div>
            </UCard>
          </li>
        </ul>

        <!-- Jams: the same jams and covers as Home and the game page. -->
        <ul v-else class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <li v-for="j in JAMS" :key="j.id">
            <UCard variant="bordered" class="h-full overflow-hidden" :ui="{ body: 'flex h-full flex-col p-0 sm:p-0' }">
              <img :src="j.art" alt="" class="aspect-[16/9] w-full object-cover" />
              <div class="flex flex-1 flex-col gap-2 p-4">
                <div class="flex items-center gap-2">
                  <h3 class="text-base text-highlighted">{{ j.name }}</h3>
                  <UBadge v-if="j.status === 'Open'" color="success" variant="soft" size="sm" label="Open" />
                </div>
                <p class="text-sm text-muted">{{ j.when }} · {{ j.theme }}</p>
                <span class="text-xs text-muted">{{ j.who }}<template v-if="j.teams"> · {{ j.teams }} teams so far</template></span>
                <div class="mt-auto flex gap-2 pt-3">
                  <UButton v-if="j.url" :href="j.url" target="_blank" size="sm" color="neutral" variant="outline" label="Visit" trailing-icon="i-lucide-arrow-up-right" class="no-underline" />
                  <template v-else>
                    <UButton size="sm" label="Find a team" @click="tab = 'people'" />
                    <UButton size="sm" color="neutral" variant="outline" label="Join solo" />
                  </template>
                </div>
              </div>
            </UCard>
          </li>
        </ul>
      </div>

      <UModal v-model:open="posting" title="Post that you're looking" description="Say what you'd like to make and who you need." :ui="{ footer: 'justify-end' }">
        <template #body>
          <div class="flex flex-col gap-4">
            <UFormField label="I'm looking for…"><UInput v-model="want" class="w-full" /></UFormField>
            <UAlert v-if="gated" color="neutral" variant="subtle" icon="i-lucide-shield" description="Until a parent says yes, your post stays inside your group." />
          </div>
        </template>
        <template #footer>
          <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="posting = false" />
          <UButton label="Post" :disabled="!want.trim()" @click="(posted = true), (posting = false), (tab = 'people'), (role = 'All')" />
        </template>
      </UModal>
    </AppSimplePage>
  </Screen>
</template>
