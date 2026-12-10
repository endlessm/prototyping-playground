<script setup lang="ts">
import { computed } from 'vue'
import defaultBg from '~/assets/images/default-bg.png'
import { PLACE, type RoleKey } from './copy'

// Today's card after a code, as the app draws it on prod (8 December 2026): Dashboard/JoinConfirmationModal.vue
// around Dashboard/JoinSuccessCard.vue, redrawn with the same classes and the app's own strings. It reads only the
// program role: program staff get Manage cohorts, everyone else Start learning, and an institution code joins
// neither a program nor a game, so its card is empty.
const props = defineProps<{ role: RoleKey }>()
const open = defineModel<boolean>('open', { default: true })
const { locale } = useI18n()
const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))

const isInstitution = computed(() => props.role === 'institutionAdmin' || props.role === 'member')
const isGame = computed(() => props.role.startsWith('game'))
const isProgram = computed(() => !isInstitution.value && !isGame.value)
const isProgramStaff = computed(() => props.role === 'programManager' || props.role === 'programAdmin')

const name = computed(() => (isProgram.value ? PLACE.program.name : isGame.value ? PLACE.game.name : null))
const description = computed(() =>
  isProgram.value ? PLACE.program.description[lang.value] : isGame.value ? PLACE.game.description[lang.value] : null,
)
const image = computed(() => (isProgram.value ? PLACE.program.image : defaultBg))
const primaryLabel = computed(() => (isProgramStaff.value ? 'cohort.manage' : 'start_learning'))
</script>

<template>
  <UModal v-model:open="open" :ui="{ header: 'hidden', body: '!p-0' }">
    <template #title></template>
    <template #description></template>
    <template #body>
      <div class="flex justify-end p-2 pb-0">
        <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="$t('close')" @click="open = false" />
      </div>
      <UCard>
        <img :src="image" alt="cover-image" class="mb-5 h-28 w-full rounded-sm object-cover" />
        <div class="flex flex-col items-center pb-5 text-center">
          <p class="flex items-center gap-1 text-lg font-bold text-secondary">
            <UIcon name="i-lucide-circle-check" class="size-5" />
            {{ $t('joined') }}
          </p>
          <p v-if="name" class="text-2xl font-bold text-highlighted">{{ name }}</p>
          <p v-if="description" class="mt-2.5 text-sm text-dimmed">{{ description }}</p>
        </div>
        <div class="flex justify-between border-t border-accented pt-2.5">
          <UButton color="neutral" variant="outline" @click="open = false">
            {{ isProgram ? $t('explore_more_programs') : $t('explore_more_games') }}
          </UButton>
          <UButton color="secondary" @click="open = false">
            {{ $t(primaryLabel) }}
            <UIcon name="i-lucide-arrow-right" class="size-4" />
          </UButton>
        </div>
      </UCard>
    </template>
  </UModal>
</template>
