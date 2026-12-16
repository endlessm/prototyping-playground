<!-- @studio-id s0r75khzj0cf1mpt -->
<!-- @studio-state 0g7nmjachk8a5s28 Lesson 2 of the first course -->
<!-- @studio-state hqnnd7wtg68m82q8 A library lesson -->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import { avatarFor } from './_parts/avatars'
import LessonArt from './_parts/LessonArt.vue'
import Screen from './_parts/Screen.vue'
import { COURSE, inCourse, LIBRARY, lessonById, mentorById, SKILL_ICON } from './_parts/lessons'
import { useOnboarding } from './_parts/useOnboarding'

// One lesson: watch (a short video by a mentor), then "Your turn": a few steps and the tool, open in the browser,
// then "I made it". In the first course the next lesson follows straight on; the list beside it shows where you are.
// From Joana's Phase II memo: lessons "drive you to create immediately". The video is drawn; press play to see it run.
const { s } = useOnboarding()
const href = usePrototypeArtifactHref()
const l = computed(() => lessonById(s.lessonId))
const m = computed(() => mentorById(l.value.mentor))
const course = computed(() => inCourse(l.value.id))
const list = computed(() => (course.value ? COURSE.lessons : LIBRARY.filter((x) => x.skill === l.value.skill && x.id !== l.value.id).slice(0, 4)))
const index = computed(() => COURSE.lessons.findIndex((x) => x.id === l.value.id))
const next = computed(() => (course.value ? COURSE.lessons[index.value + 1] : undefined))
const done = computed(() => s.lessonsDone.includes(l.value.id))
const ticked = ref<number[]>([])

// The drawn player: play runs a progress bar over the lesson's length (sped up: one minute a second).
const playing = ref(false)
const t = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
function toggle() {
  playing.value = !playing.value
  clearInterval(timer)
  if (playing.value) timer = setInterval(() => (t.value >= l.value.mins * 60 ? ((playing.value = false), clearInterval(timer)) : (t.value += 6)), 100)
}
watch(() => s.lessonId, () => ((t.value = 0), (playing.value = false), (ticked.value = []), clearInterval(timer)))
onBeforeUnmount(() => clearInterval(timer))
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`

function finish() {
  if (!done.value) s.lessonsDone.push(l.value.id)
}
const tick = (i: number) => (ticked.value = ticked.value.includes(i) ? ticked.value.filter((x) => x !== i) : [...ticked.value, i])
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
export const states = [
  { title: 'Lesson 2 of the first course', system: frame({ lessonId: 'q2', lessonsDone: ['q1'] }) },
  { title: 'A library lesson', system: frame({ lessonId: 'l-script' }) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-6 pb-8">
        <UButton :to="href(course ? 'Start' : 'Lessons')" color="neutral" variant="link" icon="i-lucide-arrow-left" :label="course ? COURSE.title : 'Lessons'" class="self-start px-0 no-underline" />

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div class="flex flex-col gap-6 lg:col-span-8">
            <!-- The player. -->
            <div class="relative aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-default">
              <LessonArt :art="l.art" :pixel="l.pixel" big />
              <button type="button" class="group absolute inset-0 flex items-center justify-center" :aria-label="playing ? 'Pause' : 'Play the lesson'" @click="toggle">
                <span class="flex size-16 items-center justify-center rounded-full bg-default ring-1 ring-default transition-[transform,opacity] duration-150 group-hover:scale-110" :class="playing ? 'opacity-0 group-hover:opacity-100' : ''">
                  <UIcon :name="playing ? 'i-lucide-pause' : 'i-lucide-play'" class="size-7 text-primary" />
                </span>
              </button>
              <div class="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-3 bg-default/95 px-4 py-2 text-xs text-muted tabular-nums">
                <span>{{ clock(t) }}</span>
                <UProgress :model-value="t" :max="l.mins * 60" size="xs" class="flex-1" />
                <span>{{ clock(l.mins * 60) }}</span>
              </div>
            </div>

            <div class="flex flex-col gap-3">
              <span class="flex items-center gap-1.5 text-sm text-muted">
                <UIcon :name="SKILL_ICON[l.skill]" class="size-4" />
                <template v-if="course">Lesson {{ index + 1 }} of {{ COURSE.lessons.length }}</template><template v-else>{{ l.skill }}</template> · {{ l.mins }} min
              </span>
              <h1 class="text-3xl text-highlighted">{{ l.title }}</h1>
              <span class="flex items-center gap-2 text-sm text-muted"><UAvatar :src="avatarFor(m.name)" :alt="m.name" size="sm" /><span><span class="font-medium text-highlighted">{{ m.name }}</span> · {{ m.role }}</span></span>
            </div>

            <!-- Your turn. -->
            <UCard variant="bordered" :ui="{ body: 'flex flex-col gap-4' }">
              <div class="flex flex-col gap-1">
                <h2 class="text-lg text-highlighted">Your turn</h2>
                <p class="text-sm text-muted">You’ll make: {{ l.make }}</p>
              </div>
              <ol class="flex flex-col gap-2">
                <li v-for="(step, i) in l.steps" :key="step">
                  <UCheckbox :model-value="ticked.includes(i)" :label="`${i + 1}. ${step}`" :ui="{ label: 'text-sm text-default' }" @update:model-value="tick(i)" />
                </li>
              </ol>
              <div v-if="!done" class="flex flex-wrap gap-2 border-t border-default pt-4">
                <UButton v-if="l.toolUrl" :to="l.toolUrl" target="_blank" :label="`Open ${l.tool}`" trailing-icon="i-lucide-arrow-up-right" class="no-underline" />
                <UButton color="neutral" variant="outline" icon="i-lucide-check" label="I made it" @click="finish" />
              </div>
              <div v-else class="flex flex-col gap-3 border-t border-default pt-4 sm:flex-row sm:items-center">
                <span class="flex flex-1 items-center gap-2 text-sm font-medium text-success"><UIcon name="i-lucide-party-popper" class="size-5" />Nice! That’s one more thing you made.</span>
                <UButton v-if="next" :to="href('Lesson')" :label="`Next: ${next.title}`" trailing-icon="i-lucide-arrow-right" class="no-underline" @click="s.lessonId = next.id" />
                <UButton v-else-if="course" :to="href('Lessons')" label="Choose your path" trailing-icon="i-lucide-arrow-right" class="no-underline" />
                <UButton v-else :to="href('Lessons')" color="neutral" variant="outline" label="More lessons" class="no-underline" />
              </div>
            </UCard>
          </div>

          <!-- Where you are in the course, or more of the same skill. -->
          <aside class="flex flex-col gap-3 lg:col-span-4" :aria-label="course ? 'Course lessons' : 'More lessons'">
            <h2 class="text-base text-highlighted">{{ course ? COURSE.title : `More ${l.skill.toLowerCase()} lessons` }}</h2>
            <ol class="flex flex-col gap-1">
              <li v-for="(x, i) in list" :key="x.id">
                <PrototypeLink to="Lesson" class="flex items-center gap-3 rounded-xl p-2 no-underline transition-colors hover:bg-elevated/60 focus-visible:outline-2 focus-visible:outline-primary" :class="x.id === l.id ? 'bg-elevated' : ''" :aria-current="x.id === l.id ? 'page' : undefined" @click="s.lessonId = x.id">
                  <span class="h-10 w-16 flex-none overflow-hidden rounded-md"><LessonArt :art="x.art" :pixel="x.pixel" /></span>
                  <span class="flex min-w-0 flex-1 flex-col">
                    <span class="truncate text-sm font-medium text-highlighted"><template v-if="course">{{ i + 1 }}. </template>{{ x.title }}</span>
                    <span class="text-xs text-muted">{{ x.mins }} min</span>
                  </span>
                  <UIcon v-if="s.lessonsDone.includes(x.id)" name="i-lucide-circle-check" class="size-4 flex-none text-success" />
                </PrototypeLink>
              </li>
            </ol>
          </aside>
        </div>
      </div>
    </AppSimplePage>
  </Screen>
</template>
