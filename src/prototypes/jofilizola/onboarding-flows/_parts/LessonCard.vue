<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import { avatarFor } from './avatars'
import LessonArt from './LessonArt.vue'
import { mentorById, SKILL_ICON, type Lesson } from './lessons'
import { useOnboarding } from './useOnboarding'

// One short lesson: what you'll make first (the reason to click), then how long, the skill and the mentor.
const props = defineProps<{ lesson: Lesson }>()
const { s } = useOnboarding()
const m = mentorById(props.lesson.mentor)
</script>

<template>
  <PrototypeLink to="Lesson" class="group block h-full rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="s.lessonId = lesson.id">
    <UCard variant="bordered" class="h-full overflow-hidden transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ header: 'p-0 sm:p-0', body: 'flex flex-col gap-2 p-4 sm:p-4' }">
      <template #header>
        <div class="aspect-[16/9]">
          <LessonArt :art="lesson.art" :pixel="lesson.pixel">
            <UBadge color="neutral" variant="solid" size="sm" icon="i-lucide-play" :label="`${lesson.mins} min`" class="absolute start-3 bottom-3" />
            <UIcon v-if="s.lessonsDone.includes(lesson.id)" name="i-lucide-circle-check" class="absolute end-3 top-3 size-6 text-success" />
          </LessonArt>
        </div>
      </template>
      <span class="flex items-center gap-1.5 text-xs text-muted"><UIcon :name="SKILL_ICON[lesson.skill]" class="size-3.5" />{{ lesson.skill }} · {{ lesson.tool }}</span>
      <h3 class="text-base text-highlighted">{{ lesson.title }}</h3>
      <p class="text-sm text-muted">You’ll make: {{ lesson.make }}</p>
      <span class="mt-auto flex items-center gap-2 pt-2 text-xs text-muted"><UAvatar :src="avatarFor(m.name)" :alt="m.name" size="2xs" />{{ m.name }}</span>
    </UCard>
  </PrototypeLink>
</template>
