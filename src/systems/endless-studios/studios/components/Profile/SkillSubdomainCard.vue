<script setup lang="ts">
import type { CardProps } from '@nuxt/ui'
import type { SkillDomain, SkillSubdomain } from './types'
import type { SkillTokenProps } from '~/components/Profile/SkillToken.vue'
import { LEVEL_XP_THRESHOLD, getDomainStyle } from './utils'
import SkillToken from '~/components/Profile/SkillToken.vue'

const {
  domain,
  subdomain,
  xp,
  variant = 'flat',
  size = 'xl',
  layout = 'col',
} = defineProps<{
  domain: SkillDomain
  subdomain: SkillSubdomain
  xp: number
  variant?: CardProps['variant']
  size?: SkillTokenProps['size']
  layout?: 'col' | 'row'
}>()

const levelNumber = computed(() => Math.floor((xp ?? 0) / LEVEL_XP_THRESHOLD))
</script>

<template>
  <UCard :variant="variant" :style="getDomainStyle(domain)">
    <div
      class="flex items-center"
      :class="{
        'flex-col gap-6': layout === 'col',
        'flex-row gap-4': layout === 'row',
      }"
    >
      <SkillToken
        :subdomain="subdomain"
        :level-number="levelNumber"
        :size="size"
      />
      <div
        class="flex flex-col text-base"
        :class="{
          'gap-0.5 text-center': layout === 'col',
          'justify-center': layout === 'row',
        }"
      >
        <p class="text-xs font-semibold text-muted">
          {{ $t(`user_skills.domain.${domain}`) }}
        </p>
        <p class="font-semibold">
          {{ $t(`user_skills.subdomain.${subdomain}`) }}
        </p>
      </div>
    </div>
  </UCard>
</template>
