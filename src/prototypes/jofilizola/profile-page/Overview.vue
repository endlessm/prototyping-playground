<!-- @studio-id qn01bndrce3m6t4q -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import LevelAvatar from './_parts/LevelAvatar.vue'
import { educatorStageOrder, educatorStages, levelOrder, levels, personas, stageOf } from './_parts/data'

// The prototype's front page: one profile per persona, the two ladders a profile evolves along, and what's new
// against the approved Figma pages. A prototype page, laid out with the app's AppSimplePage on its slate page;
// each persona and outside page is one link around its card.
const groups = [
  { title: 'Learners', track: 'learner' },
  { title: 'Mentors', track: 'mentor' },
  { title: 'Educators', track: 'educator' },
] as const
const added = [
  { icon: 'i-lucide-users', text: 'One profile per persona: learners, a mentor and three educators, each with its own tabs.' },
  { icon: 'i-lucide-trending-up', text: 'Profile evolution: the ring, title and “Your path” follow the community levels, or an educator’s training.' },
  { icon: 'i-lucide-folder-open', text: 'Portfolio as its own tab, with pull requests, StoryQuests, LoreQuests, art, sound, playtests and their curation status.' },
  { icon: 'i-lucide-joystick', text: 'Games show the role each person holds: Contributor, Maintainer, Playtester, Mentor / Reviewer, Lead Maintainer.' },
  { icon: 'i-lucide-medal', text: 'Contribution badges (Library Submission, Curated, Canon, Game Jam, Remix) drawn with the Figma Badges art; skills use the app’s own SkillToken icons.' },
  { icon: 'i-lucide-scroll', text: 'Certificates with the microcredentials they come with, from finishing the program or earning its XP, in the Figma certificate cards.' },
  { icon: 'i-lucide-shield', text: 'Learner permissions from Restricted Content: without a trusted adult’s consent the profile is private and edits are gated; k-ID consent unlocks them, then the learner chooses to go public.' },
  { icon: 'i-lucide-library', text: 'Submitting to the community library happens per project, from each project’s card.' },
  { icon: 'i-lucide-user-round-search', text: 'Each profile’s Overview explains its persona, how well it fits, and what is still in progress.' },
  { icon: 'i-lucide-award', text: 'Real microcredentials with the claim flow: banner, consent (k-ID for under-18s), request, then issued in ASU CredID.' },
  { icon: 'i-lucide-globe', text: 'How a credential looks outside: the public page, ASU CredID and LinkedIn.' },
  { icon: 'i-lucide-wand-sparkles', text: 'An AI avatar and cover maker: guided with no typing for under-18s, free-text descriptions for adults. Everyone can use it and the library; uploading a picture needs consent under 18.' },
]
</script>

<template>
  <AppSimplePage>
    <div class="flex flex-col gap-12 pb-12">
      <header class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="neutral" variant="solid" label="Proposed" />
          <span class="text-sm font-medium text-toned">Profile page · approved pages plus planned work</span>
        </div>
        <h1 class="text-2xl font-semibold text-highlighted lg:text-4xl">Profile page</h1>
        <p class="max-w-3xl text-lg text-toned">
          The approved Figma profile, finished with what was planned: one profile per persona, credentials people can
          claim and share, contribution badges, and a safe way to make an avatar and cover. Every profile has a
          “Viewing as” switch to compare what the owner sees with what anyone else sees.
        </p>
      </header>

      <section v-for="g in groups" :key="g.track" class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold text-highlighted">{{ g.title }}</h2>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <PrototypeLink
            v-for="p in personas.filter((x) => x.track === g.track)"
            :key="p.id"
            :to="p.folder"
            class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <UCard class="h-full transition-colors ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex h-full flex-col items-center gap-3 text-center' }">
              <LevelAvatar :src="p.avatar" :level="p.level" :progress="p.levelProgress" :ring="stageOf(p).ring" :fill="stageOf(p).fill" :size="112" />
              <div class="mt-2 flex flex-col gap-0.5">
                <span class="text-xl font-semibold text-highlighted">{{ p.displayName ?? p.username }}</span>
                <span class="flex items-center justify-center gap-1 text-sm font-medium" :class="p.title ? 'text-secondary' : 'text-toned'">
                  {{ p.title ?? stageOf(p).label }}<UIcon :name="p.title ? 'i-lucide-crown' : stageOf(p).icon" class="size-4" :class="p.title ? '' : stageOf(p).text" />
                </span>
              </div>
              <p class="text-sm text-toned">{{ p.who }}</p>
              <span class="mt-auto text-xs text-muted">{{ p.age }}</span>
            </UCard>
          </PrototypeLink>
        </div>
      </section>

      <section class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold text-highlighted">How a profile evolves</h2>
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
          <UCard :ui="{ body: 'flex flex-col gap-3' }">
            <h3 class="text-sm font-semibold text-highlighted">Community levels</h3>
            <ol class="flex flex-col gap-3">
              <li v-for="k in levelOrder" :key="k" class="flex items-start gap-3">
                <span class="flex size-8 flex-none items-center justify-center rounded-full text-inverted" :class="levels[k].fill"><UIcon :name="levels[k].icon" class="size-4" /></span>
                <span class="text-sm"><span class="font-semibold text-highlighted">{{ levels[k].label }}</span> <span class="text-muted">· {{ levels[k].how }}.</span> <span class="text-toned">{{ levels[k].unlocks }}</span></span>
              </li>
            </ol>
          </UCard>
          <UCard :ui="{ body: 'flex h-full flex-col gap-3' }">
            <div class="flex items-center gap-2">
              <h3 class="text-sm font-semibold text-highlighted">Educators</h3>
              <UBadge color="neutral" variant="soft" size="sm" label="Proposed" />
            </div>
            <ol class="flex flex-col gap-3">
              <li v-for="k in educatorStageOrder" :key="k" class="flex items-start gap-3">
                <span class="flex size-8 flex-none items-center justify-center rounded-full text-inverted" :class="educatorStages[k].fill"><UIcon :name="educatorStages[k].icon" class="size-4" /></span>
                <span class="text-sm"><span class="font-semibold text-highlighted">{{ educatorStages[k].label }}</span> <span class="text-muted">· {{ educatorStages[k].how }}.</span></span>
              </li>
            </ol>
            <p class="mt-auto text-xs text-muted">Educators keep every learner ability, so one account can learn in one cohort and teach in another.</p>
          </UCard>
        </div>
      </section>

      <section class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold text-highlighted">Shared outside the platform</h2>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PrototypeLink to="4 Shared outside/Microcredential page" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">
            <UCard class="h-full transition-colors ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex items-start gap-3' }">
              <UIcon name="i-lucide-globe" class="size-6 flex-none text-primary" />
              <span class="flex flex-col"><span class="text-base font-semibold text-highlighted">Microcredential page</span><span class="text-sm text-toned">The public page, ASU CredID and LinkedIn, for a learner under 18, an adult, a mentor and an educator.</span></span>
            </UCard>
          </PrototypeLink>
          <PrototypeLink to="4 Shared outside/Program certificate" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">
            <UCard class="h-full transition-colors ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex items-start gap-3' }">
              <UIcon name="i-lucide-scroll" class="size-6 flex-none text-primary" />
              <span class="flex flex-col"><span class="text-base font-semibold text-highlighted">Program certificate</span><span class="text-sm text-toned">The Figma certificate page for Core: Threadbare, linked to the microcredential it led to.</span></span>
            </UCard>
          </PrototypeLink>
        </div>
      </section>

      <section class="flex flex-col gap-4">
        <h2 class="text-2xl font-semibold text-highlighted">Added to the approved pages</h2>
        <ul class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <li v-for="a in added" :key="a.text">
            <UCard variant="bordered" class="h-full" :ui="{ body: 'flex items-start gap-3 text-sm text-default' }">
              <UIcon :name="a.icon" class="mt-0.5 size-5 flex-none text-primary" />{{ a.text }}
            </UCard>
          </li>
        </ul>
      </section>

      <p class="flex items-start gap-2 text-sm text-toned">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 flex-none" />
        Microcredential names, rules and the claim wording come from Microcredential Infrastructure (May 2026), and
        they’re still proposed with ASU. Levels and roles come from the roles documents; badge families come from the
        Threadbare Contribution Badges draft. People, XP, dates, games and portfolio items are made up. The AI maker
        picks from the Figma avatar and cover library instead of calling a model.
      </p>
    </div>
  </AppSimplePage>
</template>
