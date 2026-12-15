<!-- @studio-id 4wmrryb0swps9rwb -->
<!-- @studio-state xat35fxcts53184f Three lessons done -->
<script setup lang="ts">
import { computed } from 'vue'
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import { avatarFor } from './_parts/avatars'
import LessonArt from './_parts/LessonArt.vue'
import Screen from './_parts/Screen.vue'
import { COURSE, mentorById, PATHS, SKILL_ICON } from './_parts/lessons'
import { useOnboarding } from './_parts/useOnboarding'

// Start here: the one clear first step from Joana's Phase II memo ("someone wanting to start needs to know exactly
// where to start"). A welcome video, then seven short lessons in order, each making one piece of a Threadbare quest,
// then the paths it branches into. The hero's "Learn" first step lands here. Lessons and mentors are samples.
const { s } = useOnboarding()
const href = usePrototypeArtifactHref()
const lessons = COURSE.lessons
const done = computed(() => lessons.filter((l) => s.lessonsDone.includes(l.id)).length)
const next = computed(() => lessons.find((l) => !s.lessonsDone.includes(l.id)) ?? lessons[0]!)
const total = lessons.reduce((n, l) => n + l.mins, 0) + COURSE.welcome.mins
const welcome = mentorById(COURSE.welcome.mentor)
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
export const states = [{ title: 'Three lessons done', system: frame({ lessonsDone: ['q1', 'q2', 'q3'] }) }]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-10 pb-8">
        <header class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div class="flex max-w-2xl flex-col gap-2">
            <span class="text-sm font-medium text-muted">Start here</span>
            <h1 class="text-3xl text-highlighted md:text-4xl">{{ COURSE.title }}</h1>
            <p class="text-base text-muted">{{ COURSE.line }}</p>
          </div>
          <div class="flex flex-col gap-2 md:w-72">
            <UButton :to="href('Lesson')" size="lg" block :label="done ? `Continue: lesson ${lessons.indexOf(next) + 1}` : 'Start lesson 1'" trailing-icon="i-lucide-arrow-right" class="no-underline" @click="s.lessonId = next.id" />
            <span class="flex items-center gap-2 text-xs text-muted"><UProgress :model-value="done" :max="lessons.length" size="sm" class="flex-1" />{{ done }} of {{ lessons.length }}</span>
          </div>
        </header>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div class="flex flex-col gap-6 lg:col-span-8">
            <!-- The welcome video. -->
            <div class="group relative aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-default">
              <LessonArt :art="COURSE.welcome.art" big />
              <button type="button" class="absolute inset-0 flex items-center justify-center" aria-label="Play the welcome video">
                <span class="flex size-16 items-center justify-center rounded-full bg-default ring-1 ring-default transition-transform duration-150 group-hover:scale-110"><UIcon name="i-lucide-play" class="size-7 text-primary" /></span>
              </button>
              <div class="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl bg-default/95 p-2 pe-3 ring-1 ring-default">
                <UAvatar :src="avatarFor(welcome.name)" :alt="welcome.name" size="sm" />
                <span class="flex min-w-0 flex-1 flex-col"><span class="truncate text-sm font-medium text-highlighted">{{ COURSE.welcome.title }}</span><span class="truncate text-xs text-muted">{{ welcome.name }} · {{ COURSE.welcome.mins }} min</span></span>
              </div>
            </div>

            <!-- The seven lessons, in order. -->
            <section class="flex flex-col gap-3" aria-labelledby="lessons">
              <h2 id="lessons" class="text-lg text-highlighted">7 lessons · about {{ total }} minutes</h2>
              <ol class="flex flex-col divide-y divide-default overflow-hidden rounded-2xl bg-default ring-1 ring-default">
                <li v-for="(l, i) in lessons" :key="l.id">
                  <PrototypeLink to="Lesson" class="group flex items-center gap-4 p-3 no-underline transition-colors hover:bg-elevated/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary" :class="l.id === next.id ? 'bg-primary/5' : ''" @click="s.lessonId = l.id">
                    <span class="flex size-8 flex-none items-center justify-center rounded-full text-sm font-semibold" :class="s.lessonsDone.includes(l.id) ? 'bg-success/15 text-success' : l.id === next.id ? 'bg-primary text-inverted' : 'bg-elevated text-muted'">
                      <UIcon v-if="s.lessonsDone.includes(l.id)" name="i-lucide-check" class="size-4" /><template v-else>{{ i + 1 }}</template>
                    </span>
                    <span class="hidden h-12 w-20 flex-none overflow-hidden rounded-lg sm:block"><LessonArt :art="l.art" :pixel="l.pixel" /></span>
                    <span class="flex min-w-0 flex-1 flex-col">
                      <span class="truncate text-base font-medium text-highlighted">{{ l.title }}</span>
                      <span class="truncate text-sm text-muted">You’ll make: {{ l.make }}</span>
                    </span>
                    <UBadge v-if="l.id === next.id" color="primary" variant="soft" size="sm" label="Up next" class="hidden flex-none sm:inline-flex" />
                    <span class="flex-none text-xs text-muted tabular-nums">{{ l.mins }} min</span>
                    <UIcon name="i-lucide-chevron-right" class="size-4 flex-none text-dimmed" />
                  </PrototypeLink>
                </li>
              </ol>
            </section>
          </div>

          <aside class="flex flex-col gap-4 lg:col-span-4" aria-label="About this course">
            <UCard variant="bordered" :ui="{ body: 'flex flex-col gap-4' }">
              <h2 class="text-base text-highlighted">What you’ll get</h2>
              <ul class="flex flex-col gap-3 text-sm text-default">
                <li class="flex gap-3"><UIcon name="i-lucide-gamepad-2" class="mt-0.5 size-4 flex-none text-primary" />A quest of your own that friends can play</li>
                <li class="flex gap-3"><UIcon name="i-lucide-award" class="mt-0.5 size-4 flex-none text-primary" />Your first badge, First stitches, and 70 XP</li>
                <li class="flex gap-3"><UIcon name="i-lucide-monitor" class="mt-0.5 size-4 flex-none text-primary" />All in your browser, even on a Chromebook</li>
                <li class="flex gap-3"><UIcon name="i-lucide-heart" class="mt-0.5 size-4 flex-none text-primary" />Free. Watch without an account; sign up to save your work</li>
              </ul>
            </UCard>
          </aside>
        </div>

        <!-- Where it branches. -->
        <section class="flex flex-col gap-4" aria-labelledby="paths">
          <div class="flex flex-col gap-1">
            <h2 id="paths" class="text-lg text-highlighted">Then choose your path</h2>
            <p class="text-sm text-muted">Short lessons by mentors, one thing at a time.</p>
          </div>
          <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li v-for="p in PATHS" :key="p.skill">
              <PrototypeLink to="Lessons" class="group flex h-full items-start gap-3 rounded-2xl bg-default p-4 no-underline ring-1 ring-default transition-colors hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-primary" @click="s.lessonSkill = p.skill">
                <span class="flex size-10 flex-none items-center justify-center rounded-lg bg-elevated"><UIcon :name="SKILL_ICON[p.skill]" class="size-5 text-primary" /></span>
                <span class="flex flex-col gap-0.5"><span class="text-base font-medium text-highlighted">{{ p.title }}</span><span class="text-sm text-muted">{{ p.line }}</span></span>
              </PrototypeLink>
            </li>
          </ul>
        </section>
      </div>
    </AppSimplePage>
  </Screen>
</template>
