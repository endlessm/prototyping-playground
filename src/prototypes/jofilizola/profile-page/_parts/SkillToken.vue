<script setup lang="ts">
import { computed } from 'vue'
import background from './art/skills/skill-background.svg'
import levelIcon from './art/skills/skill-level-icon.svg'
import aestheticsAndVisualDesign from './art/skills/aesthetics_and_visual_design.svg'
import animationAndEffects from './art/skills/animation_and_effects.svg'
import coreGameplayAndMechanics from './art/skills/core_gameplay_and_mechanics.svg'
import gameFeelAndUx from './art/skills/game_feel_and_ux.svg'
import gameplayAndSystemsProgramming from './art/skills/gameplay_and_systems_programming.svg'
import marketing from './art/skills/marketing.svg'
import musicAndSound from './art/skills/music_and_sound.svg'
import narrativeAndStorytelling from './art/skills/narrative_and_storytelling.svg'
import optimizationAndPerformance from './art/skills/optimization_and_performance.svg'
import progressionAndMotivation from './art/skills/progression_and_motivation.svg'
import projectAndWorkflowManagement from './art/skills/project_and_workflow_management.svg'
import publishingAndDistribution from './art/skills/publishing_and_distribution.svg'
import qualityAssuranceAndPlaytesting from './art/skills/quality_assurance_and_playtesting.svg'
import { domains, subdomains } from './data'

// The app's SkillToken (components/Profile/SkillToken.vue at 4a5087452), rebuilt from its own unchanged SVG files:
// skill-background.svg filled with the domain's 600 colour, the subdomain icon on top (moved up 5% and scaled to 92%),
// and up to three skill-level-icon.svg stars above, the outer two lower. The studio's preview can't import SVGs as
// components, so the background is a CSS mask and the icons are images.
const props = withDefaults(defineProps<{ subdomain: string; level?: number; size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' }>(), { size: 'lg' })

const ICONS: Record<string, string> = {
  aesthetics_and_visual_design: aestheticsAndVisualDesign,
  animation_and_effects: animationAndEffects,
  core_gameplay_and_mechanics: coreGameplayAndMechanics,
  game_feel_and_ux: gameFeelAndUx,
  gameplay_and_systems_programming: gameplayAndSystemsProgramming,
  marketing,
  music_and_sound: musicAndSound,
  narrative_and_storytelling: narrativeAndStorytelling,
  optimization_and_performance: optimizationAndPerformance,
  progression_and_motivation: progressionAndMotivation,
  project_and_workflow_management: projectAndWorkflowManagement,
  publishing_and_distribution: publishingAndDistribution,
  quality_assurance_and_playtesting: qualityAssuranceAndPlaytesting,
}
const BOX = { xl: 'size-24', lg: 'size-20', md: 'size-15', sm: 'size-12', xs: 'size-6' }
// The app's drop-shadow-hard is 9 units in the token's 100-unit box.
const PX = { xl: 96, lg: 80, md: 60, sm: 48, xs: 24 }
const STAR = { xl: 'size-5', lg: 'size-4', md: 'size-3', sm: 'size-2', xs: 'size-2' }
const BAR = { xl: 'min-h-7', lg: 'min-h-6', md: 'min-h-5 -mb-0.25', sm: 'min-h-4 -mb-0.25', xs: 'min-h-3' }

const sub = computed(() => subdomains.find((s) => s.key === props.subdomain)!)
const fill = computed(() => domains[sub.value.domain].hex)
const big = computed(() => ['xl', 'lg', 'md'].includes(props.size))
// Vite inlines the small SVG as a data URI, so it's quoted inside url().
const mask = { maskImage: `url(${JSON.stringify(background)})`, WebkitMaskImage: `url(${JSON.stringify(background)})`, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }
</script>

<template>
  <div class="flex flex-col items-center">
    <div v-if="level !== undefined" class="flex gap-2" :class="BAR[size]" :title="`Level ${level}`">
      <img v-for="n in Math.min(level, 3)" :key="n" :src="levelIcon" alt="" :class="[STAR[size], level >= 3 && n !== 2 ? 'self-end' : '']" />
    </div>
    <div class="relative" :class="BOX[size]" role="img" :aria-label="sub.label">
      <div class="absolute inset-0" :style="{ ...mask, background: fill }" />
      <img
        :src="ICONS[subdomain]"
        alt=""
        class="absolute inset-0 size-full"
        :style="{
          transform: big ? 'translateY(-5%) scale(0.92)' : 'scale(0.8)',
          filter: subdomain !== 'animation_and_effects' ? `drop-shadow(0 ${PX[size] * 0.09}px 0 rgba(0, 0, 0, 0.15))` : undefined,
        }"
      />
    </div>
  </div>
</template>
