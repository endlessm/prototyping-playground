<!-- @studio-id ty3vr3ee7xgeg5va -->
<!-- @studio-state 7qj4wkjbjcyc606a Guest, comment box -->
<!-- @studio-state 9d58575eq703z4z9 Back from sign-up, comment kept -->
<!-- @studio-state aha0vkr5qy7nyn6y Contribute, guest -->
<!-- @studio-state kcbxrybcm94q43rc Contribute, young learner gated -->
<!-- @studio-state nt7pmm1x7d9fgrn2 Contribute, adult -->
<!-- @studio-state 3vxheqwd9wk2rc6d Roadmap, new maker -->
<!-- @studio-state 77wpc4re3e9jeea6 Roadmap, 225 XP -->
<!-- @studio-state 8whdkws0y2tstgcb Bounties -->
<script setup lang="ts">
import type { FormError, NavigationMenuItem } from '@nuxt/ui'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { usePrototypeArtifactHref, usePrototypeNavigate } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import AssetGallery from './_parts/AssetGallery.vue'
import ChallengesJams from './_parts/ChallengesJams.vue'
import GameGallery from './_parts/GameGallery.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import AvatarPicker from './_parts/AvatarPicker.vue'
import Celebration from './_parts/Celebration.vue'
import CheckIcon from './_parts/CheckIcon.vue'
import ConductModal from './_parts/ConductModal.vue'
import ConsentModal from './_parts/ConsentModal.vue'
import GatedButton from './_parts/GatedButton.vue'
import Roadmap from './_parts/Roadmap.vue'
import TbBounties from './_parts/TbBounties.vue'
import Screen from './_parts/Screen.vue'
import { GITHUB_TASKS, gameById } from './_parts/data'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'
import { avatarFor } from './_parts/avatars'

// The game page, guest view, with Flows 4 and 6. Play happens here, inside the platform, and never hits a wall.
// The comment box is the wall (Flow 4): a guest types, presses Post, signs up and comes back to the same box with the
// draft kept and the avatar pick beside it (M3, the first visibility moment); posting is the first win and makes them
// a follower. Threadbare also has a Contribute tab (Flow 6): adults and consented youth connect GitHub and claim a
// task; a young learner without consent meets the VPC gate, which says what's behind it and offers the ungated exits.
// Threadbare also has Roadmap (from its GitHub, with issues suggested by the person's XP) and Bounties (rewards of
// recognition, not money). The tabs are named states of this view, drawn as the app's page tabs (a neutral pill navigation menu).
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const navigate = usePrototypeNavigate()
const href = usePrototypeArtifactHref()
const { s, gated, items, complete, tick } = useOnboarding()
const g = computed(() => gameById(s.gameId))
const threadbare = computed(() => g.value.id === 'threadbare')
const tab = computed(() => (threadbare.value ? s.gameTab : 'comments'))
const TABS = computed<NavigationMenuItem[]>(() => [
  { label: 'Comments', icon: 'i-lucide-message-circle', active: tab.value === 'comments', onSelect: () => (s.gameTab = 'comments') },
  ...(threadbare.value
    ? [
        { label: 'Roadmap', icon: 'i-lucide-map', active: tab.value === 'roadmap', onSelect: () => (s.gameTab = 'roadmap') },
        { label: 'Bounties', icon: 'i-lucide-trophy', active: tab.value === 'bounties', onSelect: () => (s.gameTab = 'bounties') },
        { label: 'Contribute', icon: 'i-lucide-git-pull-request', active: tab.value === 'contribute', onSelect: () => (s.gameTab = 'contribute') },
      ]
    : []),
])

const playing = ref(false)
const conduct = ref(false)
const celebrate = ref(false)
const consent = ref(false)
const github = ref(false)
let afterConduct: (() => void) | null = null
let pendingClaim: number | null = null
// Back from the wall, the person lands on the box they were typing in, not at the top of the page.
const composer = ref<{ $el: HTMLElement } | null>(null)
onMounted(() => nextTick(() => s.composerOpen && composer.value?.$el.scrollIntoView({ block: 'center' })))

const following = computed(() => s.done.includes('comment'))
const inFlow = computed(() => s.flow === 'comment' || s.flow === 'contributor')
watch(complete, (v) => v && inFlow.value && !s.celebrated && (celebrate.value = true))

function needConduct(then: () => void) {
  if (s.done.includes('conduct') || !s.signedIn) return then()
  afterConduct = then
  conduct.value = true
}
function agreed() {
  tick('conduct')
  afterConduct?.()
  afterConduct = null
}

const validateComment = (): FormError[] => (s.draft.trim() ? [] : [{ name: 'draft', message: 'Write your comment first.' }])
function post() {
  if (!s.signedIn) {
    s.wall = { kind: 'comment', gameId: g.value.id, draft: s.draft }
    return
  }
  needConduct(() => {
    s.comments.unshift({ who: s.name, avatar: s.avatar, text: s.draft, mine: true })
    s.draft = ''
    s.composerOpen = false
    if (s.flow === 'comment') tick('comment')
  })
}

function claim(id: number) {
  if (!s.signedIn) {
    s.wall = { kind: 'contribute', taskId: id }
    return
  }
  if (gated.value) {
    consent.value = true
    return
  }
  if (s.flow !== 'contributor') {
    s.flow = 'contributor'
    s.done = ['account']
    s.celebrated = false
  }
  needConduct(() => {
    if (!s.githubConnected) {
      pendingClaim = id
      github.value = true
      return
    }
    s.claimed = id
    tick('claim')
  })
}
function connectGithub() {
  s.githubConnected = true
  tick('github')
  github.value = false
  // Connecting was a step on the way to claiming, so the claim the person asked for goes through.
  if (pendingClaim) {
    s.claimed = pendingClaim
    tick('claim')
    pendingClaim = null
  }
}
const exits = [
  { label: 'Play Threadbare', icon: 'i-lucide-play', run: () => ((playing.value = true), window.scrollTo({ top: 0, behavior: 'smooth' })) },
  { label: 'Comment on it', icon: 'i-lucide-message-circle', run: () => (s.gameTab = 'comments') },
  { label: 'Join a program waitlist', icon: 'i-lucide-bell', run: () => ((s.programId = 'explore-godot'), navigate('Program')) },
]
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const DRAFT = 'How did you make the sheep flock like that?'
const GUEST_BOX = { draft: DRAFT }
const BACK = { signedIn: true, flow: 'comment' as const, done: ['account'], draft: DRAFT, composerOpen: true }
const CONTRIBUTE_GUEST = { gameTab: 'contribute' as const }
const CONTRIBUTE_YOUTH = { signedIn: true, account: 'youth' as const, consent: false, name: 'BrightFox482', flow: 'contributor' as const, done: ['account', 'conduct'], gameTab: 'contribute' as const }
const ROADMAP_NEW = { gameTab: 'roadmap' as const }
const ROADMAP_APPRENTICE = { signedIn: true, gameTab: 'roadmap' as const, xp: 225 }
const BOUNTIES = { gameTab: 'bounties' as const }
const CONTRIBUTE_ADULT = { signedIn: true, flow: 'contributor' as const, done: ['account'], gameTab: 'contribute' as const }

export const system = frame()

export const states = [
  { title: 'Guest, comment box', props: { preset: GUEST_BOX }, system: frame(GUEST_BOX) },
  { title: 'Back from sign-up, comment kept', props: { preset: BACK }, system: frame(BACK) },
  { title: 'Contribute, guest', props: { preset: CONTRIBUTE_GUEST }, system: frame(CONTRIBUTE_GUEST) },
  { title: 'Contribute, young learner gated', props: { preset: CONTRIBUTE_YOUTH }, system: frame(CONTRIBUTE_YOUTH) },
  { title: 'Contribute, adult', props: { preset: CONTRIBUTE_ADULT }, system: frame(CONTRIBUTE_ADULT) },
  { title: 'Roadmap, new maker', props: { preset: ROADMAP_NEW }, system: frame(ROADMAP_NEW) },
  { title: 'Roadmap, 225 XP', props: { preset: ROADMAP_APPRENTICE }, system: frame(ROADMAP_APPRENTICE) },
  { title: 'Bounties', props: { preset: BOUNTIES }, system: frame(BOUNTIES) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <template #hero>
        <div class="flex flex-col gap-4">
          <UButton :to="href('Games')" color="neutral" variant="link" icon="i-lucide-arrow-left" :label="$t('explore_games')" class="self-start px-0 no-underline" />
          <!-- Play, in the platform. No wall. -->
          <section class="relative flex aspect-video max-h-[480px] w-full items-center justify-center overflow-hidden rounded-2xl bg-inverted" aria-label="Game player">
            <img :src="g.art" alt="" class="absolute inset-0 size-full object-cover" :class="[g.pixel ? '[image-rendering:pixelated]' : '', playing ? 'opacity-100' : 'opacity-60']" />
            <template v-if="!playing">
              <UButton size="xl" color="neutral" variant="outline" icon="i-lucide-play" :label="`Play ${g.title}`" class="relative" @click="playing = true" />
              <span class="absolute bottom-4 text-xs text-inverted">Plays in your browser · no account needed</span>
            </template>
            <template v-else>
              <UBadge color="neutral" variant="solid" label="Prototype: the game runs here" class="absolute start-4 top-4" />
              <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-square" label="Stop" class="absolute end-4 top-4" @click="playing = false" />
            </template>
          </section>
        </div>
      </template>

      <div class="flex flex-col gap-6">
        <header class="flex flex-wrap items-end justify-between gap-4">
          <div class="flex flex-col gap-1">
            <h1 class="text-3xl md:text-4xl text-highlighted">{{ g.title }}</h1>
            <span class="text-base text-muted">by {{ g.by }} · {{ g.genre }}</span>
          </div>
          <UBadge v-if="following" color="secondary" variant="soft" icon="i-lucide-bell-ring" label="Following" />
        </header>

        <!-- The game page as the contribution hub (Figma board): what the community made with it, before the tabs. -->
        <template v-if="threadbare">
          <ChallengesJams title="Challenges and jams" />
          <AssetGallery :limit="12" />
          <GameGallery />
          <USeparator />
        </template>

        <UNavigationMenu :items="TABS" color="neutral" variant="pill" :ui="{ link: 'no-underline' }" class="self-start" aria-label="Game sections" />
        <USeparator />

        <div class="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div class="flex min-w-0 flex-1 flex-col gap-4">
            <!-- Comments. The box is the wall for guests. -->
            <template v-if="tab === 'comments'">
              <UCard ref="composer" as="section" aria-label="Write a comment">
                <UForm :state="s" :validate="validateComment" :validate-on="[]" class="flex flex-col gap-4" @submit="post">
                  <AvatarPicker v-if="s.signedIn && s.composerOpen" v-model="s.avatar" :name="s.name" :gated="gated" @consent="consent = true" />
                  <UFormField name="draft" label="Your comment" :ui="{ label: 'sr-only' }">
                    <UTextarea v-model="s.draft" :rows="3" placeholder="What did you think? Say something kind and useful." class="w-full" @focus="s.signedIn && (s.composerOpen = true)" />
                  </UFormField>
                  <div class="flex items-center justify-between gap-3">
                    <span class="text-xs text-muted">{{ s.signedIn ? (s.done.includes('conduct') ? 'Be kind: feedback on the game, never the person.' : 'You’ll agree to the house rules before your first comment.') : 'Sign up to comment. Your words stay here.' }}</span>
                    <UButton type="submit" :label="s.signedIn ? 'Post' : 'Sign up to post'" class="flex-none" />
                  </div>
                </UForm>
              </UCard>
              <UCard v-for="(c, i) in s.comments" :key="i" variant="bordered" :class="c.mine ? 'border-secondary' : ''" :ui="{ body: 'p-4 sm:p-4' }">
                <article class="flex gap-3">
                  <UserAvatar :src="c.avatar || avatarFor(c.who)" :alt="c.who" size="sm" class="flex-none" />
                  <div class="flex flex-col gap-1">
                    <span class="text-sm font-semibold text-highlighted">{{ c.who }} <span class="font-normal text-muted">· {{ c.mine ? 'just now' : '2 days ago' }}</span></span>
                    <p class="text-sm text-default">{{ c.text }}</p>
                  </div>
                </article>
              </UCard>
            </template>

            <Roadmap v-else-if="tab === 'roadmap'" />
            <TbBounties v-else-if="tab === 'bounties'" />

            <!-- Contribute (Threadbare). -->
            <template v-else>
              <UCard v-if="gated" as="section" aria-labelledby="gate">
                <div class="flex flex-col gap-4">
                  <span class="flex size-12 items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-shield" class="size-6 text-kids" /></span>
                  <h2 id="gate" class="text-lg text-highlighted">Contributing needs a parent’s yes</h2>
                  <p class="text-base text-default">Behind this door: real tasks on Threadbare’s GitHub, where your work joins the game everyone plays. GitHub is outside the Workshop, so a parent or guardian needs to say yes first. One yes also unlocks your portfolio and your own username and avatar.</p>
                  <UButton size="lg" label="Ask my parent" icon="i-lucide-mail" class="self-start" @click="consent = true" />
                  <USeparator />
                  <div class="flex flex-col gap-2">
                    <span class="text-sm font-medium text-highlighted">While you wait, you can</span>
                    <div class="flex flex-wrap gap-2">
                      <UButton v-for="e in exits" :key="e.label" color="neutral" variant="outline" :icon="e.icon" :label="e.label" @click="e.run" />
                    </div>
                  </div>
                </div>
              </UCard>
              <UCard v-for="t in GITHUB_TASKS" :key="t.id" variant="bordered" :class="s.claimed === t.id ? 'border-secondary' : ''" :ui="{ body: 'p-4 sm:p-4' }">
                <div class="flex items-center gap-4">
                  <div class="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span class="flex items-center gap-2 text-xs text-muted"><UIcon name="i-lucide-github" class="size-4" />{{ t.repo }} · #{{ t.id }}</span>
                    <span class="text-sm font-medium text-highlighted">{{ t.title }}</span>
                    <span class="flex flex-wrap gap-1.5">
                      <UBadge v-for="l in t.labels" :key="l" :color="l === 'good first issue' ? 'secondary' : 'neutral'" variant="soft" size="sm" :label="l" />
                    </span>
                  </div>
                  <UBadge v-if="s.claimed === t.id" color="success" variant="soft" icon="i-lucide-check" label="Yours" />
                  <GatedButton v-else :gated="gated" color="neutral" label="Claim" class="flex-none" :disabled="!!s.claimed" @click="claim(t.id)" />
                </div>
              </UCard>
              <UAlert color="neutral" variant="subtle" icon="i-lucide-circle-help" title="Open in the spec" description="How the Workshop learns a task was claimed or completed on GitHub: webhook, manual or honor system." />
            </template>
          </div>

          <!-- This flow's checklist, beside the thing it narrates. -->
          <UCard v-if="inFlow && s.signedIn && (!complete || !s.celebrated)" as="aside" class="w-full flex-none lg:sticky lg:top-8 lg:w-72" aria-labelledby="first-steps-game">
            <div class="flex flex-col gap-3">
              <h2 id="first-steps-game" class="text-lg text-highlighted">Your first steps</h2>
              <ol class="flex flex-col gap-3">
                <li v-for="item in items" :key="item.id" class="flex items-center gap-3">
                  <CheckIcon :done="s.done.includes(item.id)" :win="item.win" />
                  <span class="text-sm" :class="s.done.includes(item.id) ? 'text-muted line-through' : 'text-highlighted'">{{ item.label }}</span>
                </li>
              </ol>
            </div>
          </UCard>
        </div>
      </div>

      <ConductModal v-model:open="conduct" @agree="agreed" />
      <Celebration v-model:open="celebrate" />
      <ConsentModal v-model:open="consent" :reason="tab === 'contribute' ? 'Contribute on GitHub' : 'Use your own picture'" unlocks="This goes outside the Workshop." @granted="s.consent = true" />
      <UModal v-model:open="github" title="Connect GitHub" description="Threadbare’s tasks live on GitHub. Connect your account to claim one." :ui="{ footer: 'justify-end' }">
        <template #body>
          <p class="text-sm text-default">We’ll only read your username and the tasks you claim. You can disconnect any time in settings.</p>
        </template>
        <template #footer>
          <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="github = false" />
          <UButton icon="i-lucide-github" label="Prototype: connect GitHub" @click="connectGithub" />
        </template>
      </UModal>
    </AppSimplePage>
  </Screen>
</template>
