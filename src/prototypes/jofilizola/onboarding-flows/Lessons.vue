<!-- @studio-id dpbxdag32cyrkf9r -->
<!-- @studio-state 4detpedvvwhgnqn1 Code lessons -->
<script setup lang="ts">
import { computed } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import { avatarFor } from './_parts/avatars'
import LessonCard from './_parts/LessonCard.vue'
import Screen from './_parts/Screen.vue'
import { COURSE, LIBRARY, MENTORS, SKILL_ICON, type Skill } from './_parts/lessons'
import { useOnboarding } from './_parts/useOnboarding'

// The lesson library from Joana's Phase II memo: short, self-serve lessons by mentors, each making one thing ("brain
// candy" that branches out from the first course). Filter by skill. Lessons and mentors are samples.
const { s } = useOnboarding()
const href = usePrototypeArtifactHref()
const SKILLS = Object.keys(SKILL_ICON) as Skill[]
const shown = computed(() => LIBRARY.filter((l) => s.lessonSkill === 'All' || l.skill === s.lessonSkill))
const courseDone = computed(() => COURSE.lessons.every((l) => s.lessonsDone.includes(l.id)))
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
export const states = [{ title: 'Code lessons', system: frame({ lessonSkill: 'Code' }) }]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-8 pb-8">
        <header class="flex max-w-2xl flex-col gap-2">
          <h1 class="text-3xl text-highlighted md:text-4xl">Lessons</h1>
          <p class="text-base text-muted">Short lessons by makers. Each one makes one thing, in 15 minutes or less.</p>
        </header>

        <!-- New here: the course first. -->
        <div v-if="!courseDone" class="flex flex-col gap-3 rounded-2xl bg-primary/5 p-4 ring-1 ring-primary/20 sm:flex-row sm:items-center">
          <span class="flex size-10 flex-none items-center justify-center rounded-lg bg-primary/10"><UIcon name="i-lucide-flag" class="size-5 text-primary" /></span>
          <span class="flex flex-1 flex-col"><span class="text-base font-medium text-highlighted">New here? Start with {{ COURSE.title }}</span><span class="text-sm text-muted">Seven lessons, in order. Then come back and pick anything.</span></span>
          <UButton :to="href('Start')" label="Start here" trailing-icon="i-lucide-arrow-right" class="self-start no-underline sm:self-auto" />
        </div>

        <div class="flex flex-col gap-4">
          <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by skill">
            <UButton size="sm" color="neutral" :variant="s.lessonSkill === 'All' ? 'solid' : 'outline'" label="All" :aria-pressed="s.lessonSkill === 'All'" @click="s.lessonSkill = 'All'" />
            <UButton v-for="k in SKILLS" :key="k" size="sm" color="neutral" :variant="s.lessonSkill === k ? 'solid' : 'outline'" :icon="SKILL_ICON[k]" :label="k" :aria-pressed="s.lessonSkill === k" @click="s.lessonSkill = k" />
          </div>
          <ul v-if="shown.length" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            <li v-for="l in shown" :key="l.id"><LessonCard :lesson="l" /></li>
          </ul>
          <p v-else class="text-sm text-muted">No lessons in {{ s.lessonSkill }} yet. The first course covers it.</p>
        </div>

        <section class="flex flex-col gap-4" aria-labelledby="mentors">
          <h2 id="mentors" class="text-lg text-highlighted">The mentors</h2>
          <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <li v-for="m in MENTORS" :key="m.id" class="flex items-center gap-3">
              <UAvatar :src="avatarFor(m.name)" :alt="m.name" size="md" />
              <span class="flex flex-col"><span class="text-sm font-medium text-highlighted">{{ m.name }}</span><span class="text-xs text-muted">{{ m.role }}</span></span>
            </li>
          </ul>
        </section>
      </div>
    </AppSimplePage>
  </Screen>
</template>
