<script setup lang="ts">
import { getContributionTypeStyle } from './utils'
import { ContributionType, SkillSubdomain } from './types'
import SkillToken from '~/components/Profile/SkillToken.vue'

const {
  contributionType,
  count,
  size = 'lg',
} = defineProps<{
  contributionType: ContributionType
  count: number
  size?: 'sm' | 'md' | 'lg' | 'xl'
}>()

const contributionTypeAsSkillSubdomain = computed(() => {
  switch (contributionType) {
    case ContributionType.GAME_DESIGN:
      return SkillSubdomain.NARRATIVE_AND_STORYTELLING
    case ContributionType.ART_AND_SOUND:
      return SkillSubdomain.AESTHETICS_AND_VISUAL_DESIGN
    case ContributionType.GO_TO_MARKET:
      return SkillSubdomain.MARKETING
    case ContributionType.ENGINEERING:
      return SkillSubdomain.GAMEPLAY_AND_SYSTEMS_PROGRAMMING
    case ContributionType.MANAGEMENT_AND_PRODUCTION:
      return SkillSubdomain.QUALITY_ASSURANCE_AND_PLAYTESTING
    default:
      return SkillSubdomain.GAMEPLAY_AND_SYSTEMS_PROGRAMMING
  }
})
</script>

<template>
  <UCard
    variant="soft"
    class="rounded-lg"
    :ui="{
      root: 'bg-primary-50 text-highlighted',
      body: 'p-3!',
    }"
    :style="getContributionTypeStyle(contributionType)"
  >
    <div class="flex gap-2 items-center">
      <SkillToken
        :subdomain="contributionTypeAsSkillSubdomain"
        :size="size"
        class="-mt-1"
      />
      <p class="font-bold text-sm">
        {{ $t(`contribution_type_${contributionType}`) }}
      </p>
      <p v-if="count > 1">
        {{ $t('user_skills.recognition_count', { count }) }}
      </p>
    </div>
  </UCard>
</template>
