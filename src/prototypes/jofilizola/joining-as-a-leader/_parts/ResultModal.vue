<script setup lang="ts">
import { computed } from 'vue'
import defaultBg from '~/assets/images/default-bg.png'
import { RESULT, isLeader, type RoleKey } from './copy'

// The proposed card after a code. It keeps the app's JoinConfirmationModal frame (a UModal holding the
// JoinSuccessCard layout, redrawn here because that component isn't copied into the system yet) and changes
// what it says: a title written for the role, the kind of place under it, and one button to the place.
const props = defineProps<{ role: RoleKey }>()
const open = defineModel<boolean>('open', { default: true })

const { locale } = useI18n()
const c = computed(() => RESULT[props.role][locale.value === 'es' ? 'es' : 'en'])
const leader = computed(() => isLeader(props.role))
// Games fall back to the app's default cover, as JoinSuccessCard does; institutions have no picture.
const cover = computed(() => c.value.cover ?? (props.role.startsWith('game') ? defaultBg : null))
</script>

<template>
  <UModal v-model:open="open" :title="c.title" :description="c.body ?? c.kind" :ui="{ header: 'hidden', body: '!p-0' }">
    <template #body>
      <div class="flex justify-end p-2 pb-0">
        <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="$t('close')" @click="open = false" />
      </div>
      <UCard>
        <img v-if="cover" :src="cover" alt="" class="mb-5 h-28 w-full rounded-sm object-cover" />
        <div class="flex flex-col items-center gap-1 pb-5 text-center">
          <p class="flex items-center gap-1 text-sm font-semibold text-secondary">
            <UIcon :name="leader ? 'i-lucide-shield-check' : 'i-lucide-circle-check'" class="size-4 shrink-0" />
            {{ c.kind }}
          </p>
          <h2 class="text-xl font-bold text-balance text-highlighted">{{ c.title }}</h2>
          <p v-if="c.body" class="mt-1.5 text-sm text-pretty text-muted">{{ c.body }}</p>
        </div>
        <div class="flex gap-2 border-t border-accented pt-2.5" :class="c.secondary ? 'justify-between' : 'justify-end'">
          <UButton v-if="c.secondary" color="neutral" variant="outline" :label="c.secondary" @click="open = false" />
          <UButton color="secondary" trailing-icon="i-lucide-arrow-right" :ui="{ trailingIcon: 'size-4' }" :label="c.primary" @click="open = false" />
        </div>
      </UCard>
    </template>
  </UModal>
</template>
