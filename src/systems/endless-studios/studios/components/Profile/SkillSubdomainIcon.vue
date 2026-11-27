<script setup lang="ts">
import { SkillSubdomain } from './types'
import SvgSymbol from '~/components/Generic/SvgSymbol.vue'
import CoreGameplayAndMechanics from '~/assets/images/skills/subdomain/core_gameplay_and_mechanics.svg?component'
import GameFeelAndUX from '~/assets/images/skills/subdomain/game_feel_and_ux.svg?component'
import AnimationAndEffects from '~/assets/images/skills/subdomain/animation_and_effects.svg?component'
import NarrativeAndStorytelling from '~/assets/images/skills/subdomain/narrative_and_storytelling.svg?component'
import ProgressionAndMotivation from '~/assets/images/skills/subdomain/progression_and_motivation.svg?component'
import AestheticsAndVisualDesign from '~/assets/images/skills/subdomain/aesthetics_and_visual_design.svg?component'
import MusicAndSound from '~/assets/images/skills/subdomain/music_and_sound.svg?component'
import Marketing from '~/assets/images/skills/subdomain/marketing.svg?component'
import GameplayAndSystemsProgramming from '~/assets/images/skills/subdomain/gameplay_and_systems_programming.svg?component'
import OptimizationAndPerformance from '~/assets/images/skills/subdomain/optimization_and_performance.svg?component'
import QualityAssuranceAndPlaytesting from '~/assets/images/skills/subdomain/quality_assurance_and_playtesting.svg?component'
import ProjectAndWorkflowManagement from '~/assets/images/skills/subdomain/project_and_workflow_management.svg?component'
import PublishingAndDistribution from '~/assets/images/skills/subdomain/publishing_and_distribution.svg?component'

const { subdomain } = defineProps<{
  subdomain: SkillSubdomain
}>()

const iconBySubdomain = {
  [SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS]: CoreGameplayAndMechanics,
  [SkillSubdomain.GAME_FEEL_AND_UX]: GameFeelAndUX,
  [SkillSubdomain.ANIMATION_AND_EFFECTS]: AnimationAndEffects,
  [SkillSubdomain.NARRATIVE_AND_STORYTELLING]: NarrativeAndStorytelling,
  [SkillSubdomain.PROGRESSION_AND_MOTIVATION]: ProgressionAndMotivation,
  [SkillSubdomain.AESTHETICS_AND_VISUAL_DESIGN]: AestheticsAndVisualDesign,
  [SkillSubdomain.MUSIC_AND_SOUND]: MusicAndSound,
  [SkillSubdomain.MARKETING]: Marketing,
  [SkillSubdomain.PUBLISHING_AND_DISTRIBUTION]: PublishingAndDistribution,
  [SkillSubdomain.GAMEPLAY_AND_SYSTEMS_PROGRAMMING]:
    GameplayAndSystemsProgramming,
  [SkillSubdomain.OPTIMIZATION_AND_PERFORMANCE]: OptimizationAndPerformance,
  [SkillSubdomain.QUALITY_ASSURANCE_AND_PLAYTESTING]:
    QualityAssuranceAndPlaytesting,
  [SkillSubdomain.PROJECT_AND_WORKFLOW_MANAGEMENT]:
    ProjectAndWorkflowManagement,
}
</script>

<template>
  <SvgSymbol
    :icon="iconBySubdomain[subdomain]"
    :symbol-key="`skill_subdomain_${subdomain}`"
    tag="g"
    :class="{
      'drop-shadow-hard': subdomain !== SkillSubdomain.ANIMATION_AND_EFFECTS,
    }"
  />
</template>
