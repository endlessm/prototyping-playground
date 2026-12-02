<!-- @studio-id vvw82rf0gr86cc43 -->
<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'

// The prototype's front page: a page about the product, not a product screen, so it has no app frame. Built from the
// system's components and semantic colours on the app's slate page.
const href = usePrototypeArtifactHref()

const audiences = [
  { folder: '1 Guest', title: 'Guest', who: 'Signed out. Every join asks them to sign up; Teach asks them to create an educator account.', icon: 'i-lucide-user-round' },
  { folder: '2 Independent learner', title: 'Independent learner', who: 'Noah, 18, in no organization. Applies to a live group, starts self-paced or uses a code.', icon: 'i-lucide-compass' },
  { folder: '3 Learner in an organization', title: 'Learner in an organization', who: 'Ben, 15, at Maple Ridge Secondary School. Sees his school’s group first. Under 18, so no Teach prompt.', icon: 'i-lucide-school' },
  { folder: '4 Educator', title: 'Educator', who: 'Evelyn, Org Educator at Maple Ridge. Which programs she can run, how to start a cohort, her training.', icon: 'i-lucide-presentation' },
]
const problems = [
  'Learners and educators can’t tell what a program is, how long it takes, who it’s for, or what the community looks like.',
  'Educators can’t tell which programs they’re allowed to run, or which ones are training.',
]
const differences = [
  'Every screen sits in the app’s own frame: today’s sidebar, top bar and footer. The proposed Workshop name for Home and the Teach group (Teams, Cohorts) for educators are not drawn in it.',
  'Headings are Figtree on the slate page; cards are the app’s UCard; buttons, inputs and badges keep their own radius.',
  'One primary action per screen; the rest are neutral. Coloured words are cornflower; orange is for icons.',
  'Join follows the Proposed enrollment card: pick a live group, read its details, then apply. The About page’s Overview, Community and Projects are sections of one page.',
]
</script>

<template>
  <UContainer class="flex flex-col gap-10 py-12 md:py-16">
    <header class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-2">
        <UBadge color="secondary" variant="soft" label="Proposed" />
        <span class="text-sm font-medium text-muted">Programs catalogue and About page</span>
      </div>
      <h1 class="text-4xl font-semibold text-highlighted lg:text-5xl">Program discovery (platform guides)</h1>
      <p class="max-w-3xl text-lg text-toned">
        A redesign of the Programs catalogue and a program’s About page, for four people. Every card and page shows
        format, time, level, language and partner, and the catalogue filters by them.
      </p>
      <p class="max-w-3xl text-base text-toned">
        This is the copy of Program Discovery that follows the platform and Endless Studios guides in full. The content,
        people and flows are the same as the
        <PrototypeLink to="/prototypes/c53n7eeh1a3gqchk" class="font-medium text-secondary">original Program Discovery</PrototypeLink>,
        which keeps its own style, so the two can be compared.
      </p>
    </header>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <UCard variant="outline" :ui="{ body: 'flex flex-col gap-3' }">
        <h2 class="text-lg font-semibold text-highlighted">The problem today</h2>
        <ul class="flex flex-col gap-2">
          <li v-for="p in problems" :key="p" class="flex items-start gap-3 text-sm text-toned">
            <UIcon name="i-lucide-circle-alert" class="mt-0.5 size-5 flex-none text-primary" />{{ p }}
          </li>
        </ul>
      </UCard>
      <UCard variant="outline" :ui="{ body: 'flex flex-col gap-3' }">
        <h2 class="text-lg font-semibold text-highlighted">What changes in this copy</h2>
        <ul class="flex flex-col gap-2">
          <li v-for="d in differences" :key="d" class="flex items-start gap-3 text-sm text-toned">
            <UIcon name="i-lucide-check" class="mt-0.5 size-5 flex-none text-primary" />{{ d }}
          </li>
        </ul>
      </UCard>
    </div>

    <section class="flex flex-col gap-4" aria-labelledby="screens">
      <div class="flex items-baseline justify-between gap-3">
        <h2 id="screens" class="text-2xl font-semibold text-highlighted">Screens</h2>
        <span class="text-sm text-muted">4 people · 12 screens</span>
      </div>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UCard v-for="a in audiences" :key="a.folder" variant="outline" :ui="{ body: 'flex h-full flex-col gap-3' }">
          <div class="flex items-center gap-3">
            <div class="flex size-10 flex-none items-center justify-center rounded-xl bg-elevated">
              <UIcon :name="a.icon" class="size-5 text-primary" />
            </div>
            <h3 class="text-lg font-semibold text-highlighted">{{ a.title }}</h3>
          </div>
          <p class="text-sm text-toned">{{ a.who }}</p>
          <div class="mt-auto flex flex-wrap gap-2 pt-1">
            <UButton color="neutral" variant="outline" size="sm" icon="i-lucide-house" label="Workshop" :to="href(`${a.folder}/Workshop`)" class="no-underline" />
            <UButton color="neutral" variant="outline" size="sm" icon="i-lucide-layout-grid" label="Catalogue" :to="href(`${a.folder}/Catalogue`)" class="no-underline" />
            <UButton color="neutral" variant="outline" size="sm" icon="i-lucide-file-text" label="About page" :to="href(`${a.folder}/About Core Threadbare`)" class="no-underline" />
          </div>
        </UCard>
      </div>
    </section>

    <p class="flex items-start gap-2 text-sm text-muted">
      <UIcon name="i-lucide-info" class="mt-0.5 size-4 flex-none" />
      <span>
        Only Core: <em>Threadbare</em> has an About page here, so every catalogue card opens it. Weekly times, community numbers,
        StoryQuests and the programs marked “Sample details” are made up for the prototype.
      </span>
    </p>
  </UContainer>
</template>
