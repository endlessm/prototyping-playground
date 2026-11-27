<script setup lang="ts">
import type { SkillSubdomain } from './types'
import SkillSubdomainIcon from '~/components/Profile/SkillSubdomainIcon.vue'
import SvgSymbol from '~/components/Generic/SvgSymbol.vue'
import SkillBackground from '~/assets/images/skills/skill-background.svg?component'
import SkillLevelIcon from '~/assets/images/skills/skill-level-icon.svg?component'

export interface SkillTokenProps {
  subdomain: SkillSubdomain
  levelNumber?: number
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
}

const {
  subdomain,
  levelNumber = undefined,
  size = 'lg',
} = defineProps<SkillTokenProps>()
</script>

<template>
  <div class="flex flex-col align-items-center">
    <UTooltip :text="$t(`user_skills.level`, { levelNumber })">
      <div
        v-if="levelNumber !== undefined"
        class="flex level-bar"
        :class="{
          'gap-2 min-h-7': size === 'xl',
          'gap-2 min-h-6': size === 'lg',
          'gap-2 min-h-5 -mb-0.25': size === 'md',
          'gap-2 min-h-4 -mb-0.25': size === 'sm',
          'three-items': levelNumber >= 3,
        }"
      >
        <SvgSymbol
          v-for="index in Math.min(levelNumber, 3)"
          :key="index"
          :icon="SkillLevelIcon"
          symbol-key="yskill_level_icon"
          class="level-icon"
          :class="{
            'w-5 h-5': size === 'xl',
            'w-4 h-4': size === 'lg',
            'w-3 h-3': size === 'md',
            'w-2 h-2': size === 'sm',
          }"
        />
      </div>
    </UTooltip>
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      :class="{
        'w-24 h-24': size === 'xl',
        'w-20 h-20': size === 'lg',
        'w-15 h-15': size === 'md',
        'w-12 h-12': size === 'sm',
        'w-6 h-6': size === 'xs',
      }"
    >
      <SvgSymbol
        :icon="SkillBackground"
        symbol-key="skill_background"
        class="fill-primary-600"
        tag="g"
      />
      <SkillSubdomainIcon
        v-if="size === 'xl' || size === 'lg' || size === 'md'"
        :subdomain="subdomain"
        transform="translate(0, -5) scale(0.92 0.92)"
        transform-origin="center"
      />
      <SkillSubdomainIcon
        v-else
        :subdomain="subdomain"
        transform="scale(0.8 0.8)"
        transform-origin="center"
      />
    </svg>
  </div>
</template>

<style scoped>
.level-bar.three-items {
  :nth-child(1) {
    align-self: flex-end;
  }
  :nth-child(3) {
    align-self: flex-end;
  }
}
</style>
