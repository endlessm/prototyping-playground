<script setup lang="ts">
import { PROPOSED, pick } from './copy'

// The dashboard's welcome card, Proposed: the app's Dashboard/OnboardingCard.vue with the doc's copy. Layout, icon and
// buttons are unchanged; only the words are new.
defineEmits<{ openEnrollmentModal: [] }>()
const { locale } = useI18n()
const t = (s: { en: string; es: string }) => pick(s, locale.value)
</script>

<template>
  <UCard>
    <template #default>
      <div class="flex flex-col items-center gap-3 text-center">
        <p class="text-secondary font-bold text-lg flex items-center gap-1">
          <UIcon name="i-lucide-circle-check" class="size-5" />
          {{ t(PROPOSED.cardTitle) }}
        </p>
        <p class="text-dimmed text-sm">
          {{ t(PROPOSED.cardText) }}
        </p>
        <div class="flex items-center justify-between w-full mt-2">
          <UButton to="/programs/" color="secondary" variant="ghost">
            {{ t(PROPOSED.explorePrograms) }}
          </UButton>
          <UButton
            color="secondary"
            trailing-icon="i-lucide-arrow-right"
            :ui="{ trailingIcon: 'size-4' }"
            @click="$emit('openEnrollmentModal')"
          >
            {{ t(PROPOSED.enterCode) }}
          </UButton>
        </div>
      </div>
    </template>
  </UCard>
</template>
