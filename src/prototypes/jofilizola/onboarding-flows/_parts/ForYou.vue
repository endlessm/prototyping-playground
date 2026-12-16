<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import ChallengesJams from './ChallengesJams.vue'
import GameCard from './GameCard.vue'
import LessonArt from './LessonArt.vue'
import { COLLECTIONS } from './gallery'
import { COURSE } from './lessons'
import { useOnboarding } from './useOnboarding'

// The one section under the hero, and it follows the hero's switcher (Joana, 15 Dec 2026: "depending on who am I,
// not so much stuff"). Learn: the first course's seven lessons, in order. Play: three games to play now. Teach: how
// the training goes, in three steps. Make: this month's Threadbare challenge and the jams.
const { s } = useOnboarding()
const href = usePrototypeArtifactHref()
const games = COLLECTIONS[0]!.games.slice(0, 3)
const TEACH = [
  { icon: 'i-lucide-presentation', title: 'Take the training', line: 'Four short sessions, live or on your own time. Earn an ASU microcredential.' },
  { icon: 'i-lucide-book-open', title: 'Run your first session', line: 'A playbook for every session: what to say, what learners make, how long it takes.' },
  { icon: 'i-lucide-users', title: 'Bring your class in', line: 'One class code. No student emails, and their work stays in the class.' },
]
</script>

<template>
  <section v-if="s.who === 'learn'" class="flex flex-col gap-4" aria-labelledby="for-you">
    <div class="flex items-end justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h2 id="for-you" class="text-lg text-highlighted">{{ COURSE.title }}, in 7 lessons</h2>
        <p class="text-sm text-muted">Each one makes one piece of your quest. Start at 1.</p>
      </div>
      <UButton :to="href('Start')" color="neutral" variant="ghost" label="See the course" trailing-icon="i-lucide-arrow-right" class="flex-none no-underline" />
    </div>
    <ol class="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
      <li v-for="(l, i) in COURSE.lessons" :key="l.id">
        <PrototypeLink to="Lesson" class="group flex h-full flex-col overflow-hidden rounded-2xl bg-default no-underline ring-1 ring-default transition-colors hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-primary" @click="s.lessonId = l.id">
          <span class="relative aspect-[4/3]"><LessonArt :art="l.art" :pixel="l.pixel"><span class="absolute start-2 top-2 flex size-6 items-center justify-center rounded-full text-xs font-semibold" :class="i === 0 ? 'bg-primary text-inverted' : 'bg-default text-muted ring-1 ring-default'">{{ i + 1 }}</span></LessonArt></span>
          <span class="flex flex-1 flex-col gap-0.5 p-3">
            <span class="text-sm font-medium text-highlighted">{{ l.title }}</span>
            <span class="mt-auto pt-1 text-xs text-muted">{{ l.mins }} min</span>
          </span>
        </PrototypeLink>
      </li>
    </ol>
  </section>

  <section v-else-if="s.who === 'play'" class="flex flex-col gap-4" aria-labelledby="for-you">
    <div class="flex items-end justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h2 id="for-you" class="text-lg text-highlighted">Play one of these first</h2>
        <p class="text-sm text-muted">Learner games of the year, all in your browser.</p>
      </div>
      <UButton :to="href('Games')" color="neutral" variant="ghost" label="All games" trailing-icon="i-lucide-arrow-right" class="flex-none no-underline" />
    </div>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <PrototypeLink v-for="g in games" :key="g.id" to="Game" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="(s.gameId = 'threadbare'), (s.gameTab = 'comments')">
        <GameCard :title="g.title" :by="g.by" :art="g.art" :badge="g.award" badge-icon="i-lucide-award" :meta="`${g.genre} · made in ${g.made}`" />
      </PrototypeLink>
    </div>
  </section>

  <section v-else-if="s.who === 'teach'" class="flex flex-col gap-4" aria-labelledby="for-you">
    <h2 id="for-you" class="text-lg text-highlighted">How it works for educators</h2>
    <ol class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <li v-for="(t, i) in TEACH" :key="t.title">
        <UCard variant="bordered" class="h-full" :ui="{ body: 'flex flex-col gap-3' }">
          <span class="flex items-center gap-3"><span class="flex size-9 items-center justify-center rounded-md bg-elevated"><UIcon :name="t.icon" class="size-5 text-primary" /></span><span class="text-xs font-medium text-muted">Step {{ i + 1 }}</span></span>
          <h3 class="text-base text-highlighted">{{ t.title }}</h3>
          <p class="text-sm text-muted">{{ t.line }}</p>
        </UCard>
      </li>
    </ol>
  </section>

  <ChallengesJams v-else title="Make something this month" />
</template>
