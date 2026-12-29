<script setup lang="ts">
import defaultBg from '~/assets/images/default-bg.png'
import { useCardVariant } from './cards'

type Program = {
  id: number
  name: string
  short_description: string
  image_url: string | null
  program_status_id: string
  tasks_count: number
  my_cohorts: { id: number; name: string }[]
}

const { program } = defineProps<{ program: Program }>()

const STATUS_COLORS: Record<string, 'success' | 'info' | 'neutral'> = {
  inprogress: 'success',
  notstarted: 'info',
}

const cards = useCardVariant()
</script>

<template>
  <NuxtLink
    :to="`/programs/${program.id}/?cohort=${program.my_cohorts[0]?.id}`"
    class="group block h-full rounded-2xl no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
  >
    <UCard
      :variant="cards"
      class="h-full transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none"
      :ui="{ body: 'flex h-full flex-col gap-4 p-4 sm:flex-row sm:p-4' }"
    >
      <img
        :src="program.image_url || defaultBg"
        alt=""
        class="aspect-video w-full shrink-0 rounded-lg object-cover sm:aspect-square sm:w-32 sm:self-start"
      />
      <div class="flex min-w-0 flex-1 flex-col gap-3">
        <div class="flex flex-col gap-1">
          <h3 class="text-base font-semibold text-highlighted">{{ program.name }}</h3>
          <p class="line-clamp-2 text-sm text-muted">{{ program.short_description }}</p>
        </div>
        <div class="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted">
          <UBadge
            :color="STATUS_COLORS[program.program_status_id] ?? 'neutral'"
            variant="soft"
            :label="$t(`program_status.${program.program_status_id}`)"
          />
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-list-checks" class="size-4" />
            {{ program.tasks_count }} {{ $t('tasks') }}
          </span>
          <span v-if="program.my_cohorts[0]" class="flex items-center gap-1.5">
            <UIcon name="i-lucide-users" class="size-4" />
            {{ program.my_cohorts[0].name }}
          </span>
        </div>
      </div>
    </UCard>
  </NuxtLink>
</template>
