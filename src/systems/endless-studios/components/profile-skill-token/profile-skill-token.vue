<!--
  The skill token: the app's own components/Profile/SkillToken.vue, copied unchanged. Screens import
  `~/components/Profile/SkillToken.vue` and give it a skill subdomain, and a level where one shows. Bare it has no
  subdomain, so this file shows Core Gameplay & Mechanics at level 2.
-->
<script setup lang="ts">
import SkillToken from '~/components/Profile/SkillToken.vue';
import { SkillSubdomain } from '~/components/Profile/types';

withDefaults(
  defineProps<{
    /** The skill subdomain whose icon it shows. */
    subdomain?: 'core_gameplay_and_mechanics' | 'game_feel_and_ux' | 'narrative_and_storytelling' | 'progression_and_motivation' | 'animation_and_effects' | 'aesthetics_and_visual_design' | 'music_and_sound' | 'marketing' | 'publishing_and_distribution' | 'gameplay_and_systems_programming' | 'optimization_and_performance' | 'quality_assurance_and_playtesting' | 'project_and_workflow_management';
    /** The level: one mark per level above the shield, three at most. -1 shows none. */
    levelNumber?: number;
    /** Its size; the two smallest draw the icon without the level marks' room. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  }>(),
  { subdomain: 'core_gameplay_and_mechanics', levelNumber: 2, size: 'lg' },
);
</script>

<template>
  <SkillToken
    :subdomain="subdomain as SkillSubdomain"
    :level-number="levelNumber < 0 ? undefined : levelNumber"
    :size="size"
  />
</template>
