<!-- @studio-id b72fn856x0yr5zyy -->
<!-- @lab-version 8x5spen6xtvp96a9 program-program-tile 4a5087452 -->
<script setup lang="ts">
import { computed } from 'vue'
import defaultBg from '~/assets/images/default-bg.png'
import type { MyProgramCohort } from '~/types/program'

type Program = {
  id: number
  name: string | null
  short_description: string | null
  image_url: string | null
  program_kind_id: string | null
  program_status_id: string | null
  tasks_count: number
}

const props = withDefaults(
  defineProps<{
    testAttrData: string
    program: Program
    /** The cohorts the viewer belongs to under this program. The program page
     *  opens on whichever one the card leads to. */
    cohorts?: MyProgramCohort[]
    isMine?: boolean
    isLeaderView?: boolean
  }>(),
  {
    cohorts: () => [],
    isMine: false,
    isLeaderView: false,
  },
)

const emit = defineEmits<{
  delete: []
  click: []
}>()

const router = useRouter()

const programStatus = computed(
  () => props.program.program_status_id || 'inprogress',
)

const singleCohort = computed(() =>
  props.cohorts.length === 1 ? props.cohorts[0] : null,
)
const hasCohortChoice = computed(() => props.cohorts.length > 1)

function openCohort(cohortId: number) {
  router.push(`/programs/${props.program.id}/?cohort=${cohortId}`)
}

// Choosing a cohort opens its page, so this is an action rather than a value
// the card holds. Choosing the same cohort twice has to open it both times.
const cohortItems = computed(() =>
  props.cohorts.map((cohort) => ({
    label: cohort.name,
    onSelect: () => openCohort(cohort.id),
  })),
)

function handleClick() {
  if (props.isLeaderView) {
    emit('click')
    return
  }
  if (singleCohort.value) {
    openCohort(singleCohort.value.id)
    return
  }
  // Several cohorts name no single page, so the card opens the program and
  // lets it settle on the cohort the viewer is working in. The picker beside
  // this is how they reach the other one.
  router.push(`/programs/${props.program.id}/`)
}
</script>

<template>
  <UCard
    as="section"
    variant="outline"
    :datatest="testAttrData"
    :ui="{
      root: 'cursor-pointer rounded-3xl transition-shadow hover:shadow-[0_10px_19px_7px_rgb(156_161_165/0.15)]',
      body: 'flex gap-4 p-2 sm:p-2 max-[360px]:flex-col',
    }"
    @click="handleClick"
  >
    <img
      class="aspect-[91/51] h-[118px] w-[150px] shrink-0 rounded-2xl object-cover max-[360px]:w-full"
      :src="program.image_url || defaultBg"
      alt="program image"
    />

    <div class="flex min-w-0 flex-1 flex-col justify-between gap-2 py-2 sm:pr-4">
      <div class="flex flex-col gap-1">
        <p class="line-clamp-2 text-lg font-bold text-highlighted">
          {{ program.name }}
        </p>
        <p class="text-base text-default">
          {{ program.short_description }}
        </p>
      </div>

      <div
        v-if="program.tasks_count || isMine"
        class="flex items-center justify-between gap-2"
      >
        <p v-if="program.tasks_count" class="text-xs text-muted">
          {{ program.tasks_count }} Tasks
        </p>
        <UBadge
          v-if="isMine"
          color="neutral"
          variant="outline"
          size="sm"
          class="ml-auto rounded-lg"
          datatest="in-progress"
        >
          <template #leading>
            <span class="size-1.5 rounded-full bg-info" />
          </template>
          {{ $t(`program_status.${programStatus}`) }}
        </UBadge>
      </div>

      <div v-if="cohorts.length" class="border-t border-default pt-2">
        <UDropdownMenu
          v-if="hasCohortChoice"
          :items="cohortItems"
          :content="{ align: 'start' }"
        >
          <UButton
            color="neutral"
            variant="outline"
            trailing-icon="i-lucide-chevron-down"
            :ui="{ trailingIcon: 'text-dimmed' }"
            :label="$t('cohort.choose')"
            data-testid="program-cohort-select"
            @click.stop
          />
        </UDropdownMenu>
        <p v-else-if="singleCohort" class="text-xs text-muted">
          <span class="font-semibold text-highlighted">
            {{ $t('cohort.title') }}:
          </span>
          <span data-testid="program-cohort-name">{{ singleCohort.name }}</span>
        </p>
      </div>
    </div>

    <UButton
      v-if="isLeaderView"
      icon="i-lucide-trash-2"
      color="neutral"
      variant="ghost"
      size="lg"
      square
      class="shrink-0 self-center rounded-full hover:bg-primary"
      :aria-label="$t('delete')"
      @click.stop="emit('delete')"
    />
  </UCard>
</template>
