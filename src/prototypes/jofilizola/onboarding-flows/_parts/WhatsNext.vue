<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import OnboardingCard from '~/components/Dashboard/OnboardingCard.vue'
import Checklist from './Checklist.vue'
import CodeModal from './CodeModal.vue'
import IntentCards from './IntentCards.vue'
import { GITHUB_TASKS, gameById, programById } from './data'
import { useOnboarding } from './useOnboarding'

// The What's Next slot: one persistent place on home with one job, the single most relevant next action. Never
// empty, never two things at once. It's a state machine (useOnboarding's `slot`), in the spec's order of precedence:
// guest choice → checklist mirror → the program's next step → "Have you made a game before?" in a next-step vacuum
// → the recommendation, which stays until acted on or dismissed. It's the only home surface that asks anything,
// and it never asks for profile housekeeping.
const href = usePrototypeArtifactHref()
const { s, slot, next } = useOnboarding()
const codeOpen = ref(false)

const program = computed(() => programById(s.programId))
const game = computed(() => gameById(s.gameId))
const task = computed(() => GITHUB_TASKS.find((t) => t.id === s.claimed) ?? GITHUB_TASKS[0]!)
const inGame = computed(() => s.flow === 'comment' || s.flow === 'contributor')
const card = computed(() =>
  inGame.value
    ? { art: game.value.art, pixel: game.value.pixel, title: game.value.title, line: s.flow === 'contributor' ? 'Contribute to the open-source game' : 'You’re about to join the conversation', cta: 'Go to the game', to: 'Game' }
    : {
        art: program.value.art,
        pixel: program.value.pixel,
        title: program.value.name,
        line: s.flow === 'educator' ? 'Your training starts Jan 14' : `${s.cohortName} · starts ${program.value.cohorts[0]?.starts ?? 'soon'}`,
        cta: 'Go to program',
        to: s.flow === 'educator' ? 'Educator cohort' : 'Cohort',
      },
)

const ANSWERS = [
  { id: 'no' as const, label: 'No, never' },
  { id: 'little' as const, label: 'A little' },
  { id: 'yes' as const, label: 'Yes' },
]
const answer = (id: 'no' | 'little' | 'yes') => {
  s.experience = id
  s.recDismissed = false
}
const dismiss = () => {
  s.recDismissed = true
  s.experience = null
}

const eyebrow = 'text-xs font-semibold text-muted uppercase'
</script>

<template>
  <section class="flex flex-col gap-4" aria-label="What’s next">
    <!-- Guest: the intent cards. -->
    <template v-if="slot === 'guest'">
      <h2 class="text-xl text-highlighted">What brings you here?</h2>
      <IntentCards />
    </template>

    <!-- Signed in with no entry context: the app's own onboarding card, then the intent cards, which the spec leaves open. -->
    <template v-else-if="slot === 'choose'">
      <h1 class="text-2xl text-highlighted md:text-4xl">Hi, {{ s.name }}. What brings you here?</h1>
      <OnboardingCard @open-enrollment-modal="codeOpen = true" />
      <IntentCards />
      <UAlert color="neutral" variant="subtle" icon="i-lucide-circle-help" title="Open in the spec" description="What replaces the intent cards per persona once signed in. For now they navigate; a lens comes later." />
      <CodeModal v-model:open="codeOpen" />
    </template>

    <!-- During onboarding: the checklist mirror, linking into the page where each step happens. -->
    <template v-else-if="slot === 'checklist'">
      <h1 class="text-2xl text-highlighted md:text-4xl">Hi, {{ s.name }}</h1>
      <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img :src="card.art" alt="" class="h-24 w-full flex-none object-cover sm:w-40" :class="card.pixel ? '[image-rendering:pixelated]' : ''" />
          <div class="flex min-w-0 flex-1 flex-col px-4 sm:px-0 sm:py-3">
            <span class="font-heading text-lg font-semibold text-highlighted">{{ card.title }}</span>
            <span class="text-sm text-muted">{{ card.line }}</span>
          </div>
          <UButton :to="href(card.to)" :label="card.cta" trailing-icon="i-lucide-arrow-right" class="mx-4 mb-4 flex-none self-start no-underline sm:mb-0 sm:ms-0 sm:self-center" />
        </div>
      </UCard>
      <Checklist mirror />
      <p v-if="next" class="sr-only">Next: {{ next.label }}</p>
    </template>

    <!-- Activated, inside an ongoing program: the program is the what's-next. -->
    <template v-else-if="slot === 'program' && s.flow === 'contributor'">
      <span :class="eyebrow">Your contribution</span>
      <UCard>
        <div class="flex flex-col gap-3">
          <span class="text-xs text-muted">{{ task.repo }} · #{{ task.id }}</span>
          <span class="font-heading text-lg font-semibold text-highlighted">{{ task.title }}</span>
          <div class="flex flex-wrap gap-2">
            <UButton href="https://github.com/endlessm/threadbare" target="_blank" label="Open on GitHub" icon="i-lucide-github" trailing-icon="i-lucide-external-link" class="no-underline" />
            <UButton :to="href('Contribute')" color="neutral" variant="outline" label="More tasks" class="no-underline" />
          </div>
        </div>
      </UCard>
    </template>

    <template v-else-if="slot === 'program'">
      <span :class="eyebrow">Continue learning</span>
      <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img :src="program.art" alt="" class="h-24 w-full flex-none object-cover sm:w-40" :class="program.pixel ? '[image-rendering:pixelated]' : ''" />
          <div class="flex min-w-0 flex-1 flex-col px-4 sm:px-0 sm:py-3">
            <span class="font-heading text-lg font-semibold text-highlighted">{{ program.name }}</span>
            <span class="text-sm text-muted">{{ s.flow === 'educator' ? 'Playbook 2 · Running your first session' : 'Session 3 · Tiles and maps' }}</span>
          </div>
          <UButton
            :to="href(s.flow === 'educator' ? 'Educator cohort' : 'Cohort')"
            :label="s.flow === 'educator' ? 'Resume training' : 'Resume program'"
            icon="i-lucide-play"
            class="mx-4 mb-4 flex-none self-start no-underline sm:mb-0 sm:ms-0 sm:self-center"
          />
        </div>
      </UCard>
      <span :class="eyebrow" class="pt-2">What’s next</span>
      <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
        <ul class="divide-y divide-default">
          <li class="flex items-center justify-between gap-3 px-4 py-3">
            <span class="flex flex-col"><span class="text-xs text-muted">{{ program.name }}</span><span class="text-sm font-medium text-highlighted">Session 5 · Friday at 3pm</span></span>
            <UButton size="xs" color="neutral" variant="outline" icon="i-lucide-calendar-plus" :label="$t('add_to_calendar')" />
          </li>
          <li class="flex items-center justify-between gap-3 px-4 py-3">
            <span class="flex flex-col"><span class="text-xs text-muted">{{ program.name }}</span><span class="text-sm font-medium text-highlighted">Task · Paint a new room</span></span>
            <UBadge color="warning" variant="soft" label="Due in 4 days" />
          </li>
        </ul>
      </UCard>
    </template>

    <!-- Next-step vacuum (M5): program finished, or the comment route's return. One question, beside its use. -->
    <template v-else-if="slot === 'vacuum'">
      <UCard>
        <div class="flex flex-col gap-4">
          <span :class="eyebrow">{{ s.phase === 'complete' ? `You finished ${program.name}` : 'What’s next for you' }}</span>
          <h2 class="text-2xl text-highlighted">Have you made a game before?</h2>
          <div class="flex flex-wrap gap-2">
            <UButton v-for="a in ANSWERS" :key="a.id" size="lg" color="neutral" variant="outline" :label="a.label" @click="answer(a.id)" />
          </div>
        </div>
      </UCard>
    </template>

    <!-- The recommendation, which persists until acted on or dismissed. -->
    <template v-else>
      <UCard>
        <div class="flex flex-col gap-4">
          <div class="flex items-start justify-between gap-3">
            <span :class="eyebrow">Recommended for you</span>
            <UButton size="xs" color="neutral" variant="ghost" icon="i-lucide-x" aria-label="Dismiss" @click="dismiss" />
          </div>
          <template v-if="s.experience === 'no'">
            <h2 class="text-2xl text-highlighted">Start with a workshop</h2>
            <p class="text-base text-default">Explore: Threadbare’s winter workshops start Dec 15. One hour on Saturdays, and you’ll change your first level in the first session.</p>
            <UButton :to="href('Program')" label="See the workshops" trailing-icon="i-lucide-arrow-right" class="self-start no-underline" @click="s.programId = 'explore-threadbare'" />
          </template>
          <template v-else>
            <h2 class="text-2xl text-highlighted">Help make Threadbare</h2>
            <p class="text-base text-default">Threadbare is open source. Pick a good first issue: art, sound, code or translation.</p>
            <UButton :to="href('Game')" label="See contribution tasks" trailing-icon="i-lucide-arrow-right" class="self-start no-underline" @click="(s.gameId = 'threadbare'), (s.gameTab = 'contribute')" />
          </template>
        </div>
      </UCard>
    </template>
  </section>
</template>
