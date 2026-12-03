<script setup lang="ts">
import type { SkillSubdomain } from './types'
import { LEVEL_XP_THRESHOLD } from '~/components/Profile/utils'
import ProgressLollipop from '../Generic/ProgressLollipop.vue'
import SkillToken from '~/components/Profile/SkillToken.vue'
import SvgSymbol from '~/components/Generic/SvgSymbol.vue'
import SkillLevelIcon from '~/assets/images/skills/skill-level-icon.svg?component'

const { subdomain, xp } = defineProps<{
  subdomain: SkillSubdomain
  xp: number
}>()

const levelNumber = computed(() => Math.floor((xp ?? 0) / LEVEL_XP_THRESHOLD))
const levelXP = computed(() => (xp ?? 0) % LEVEL_XP_THRESHOLD)
</script>

<template>
  <div
    data-testid="skill-subdomain-item"
    :data-subdomain="subdomain"
    :data-xp="xp"
    class="p-6 pt-4 flex flex-row gap-4"
  >
    <SkillToken
      class="flex-none self-end"
      :subdomain="subdomain"
      :level-number="levelNumber"
      size="md"
    />
    <div class="flex-auto self-end">
      <h4 class="text-sm font-semibold text---ui-text-highlighted">
        {{ $t(`user_skills.subdomain.${subdomain}`) }}
      </h4>
      <ProgressLollipop
        :model-value="levelXP"
        :max="LEVEL_XP_THRESHOLD"
        :lollipop-title="
          $t('user_skills.until_next_xp', {
            xp: LEVEL_XP_THRESHOLD - levelXP,
            nextLevel: levelNumber + 1,
          })
        "
      >
        <template #icon>
          <SvgSymbol
            :icon="SkillLevelIcon"
            symbol-key="skill_level_icon"
            class="w-3 h-3"
          />
        </template>
      </ProgressLollipop>
      <UTooltip :text="$t('user_skills.total_xp', { xp })">
        <span class="text-muted text-xs font-medium">
          {{
            $t('user_skills.progress', {
              xp: levelXP,
              increment: LEVEL_XP_THRESHOLD,
            })
          }}
        </span>
      </UTooltip>
    </div>
  </div>
</template>
