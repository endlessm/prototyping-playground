<!--
  The skill subdomain item: the app's own components/Profile/SkillSubdomainItem.vue, copied unchanged. Screens import
  `~/components/Profile/SkillSubdomainItem.vue` and give it a subdomain and its XP. Bare it has neither, so this file
  shows a learner's Core Gameplay & Mechanics at 2,400 XP, in Game Design's colour as the domain card sets it.
-->
<script setup lang="ts">
import SkillSubdomainItem from '~/components/Profile/SkillSubdomainItem.vue';
import { SkillDomain, SkillSubdomain } from '~/components/Profile/types';
import { getDomainStyle } from '~/components/Profile/utils';

withDefaults(
  defineProps<{
    /** The skill subdomain. */
    subdomain?: 'core_gameplay_and_mechanics' | 'game_feel_and_ux' | 'narrative_and_storytelling' | 'progression_and_motivation' | 'animation_and_effects' | 'aesthetics_and_visual_design' | 'music_and_sound' | 'marketing' | 'publishing_and_distribution' | 'gameplay_and_systems_programming' | 'optimization_and_performance' | 'quality_assurance_and_playtesting' | 'project_and_workflow_management';
    /** Its total XP; every 1,000 is a level. */
    xp?: number;
    /** The domain whose colour it takes from its domain card. */
    domain?: 'game_design' | 'art' | 'go_to_market' | 'engineering' | 'management_and_production';
  }>(),
  { subdomain: 'core_gameplay_and_mechanics', xp: 2400, domain: 'game_design' },
);
</script>

<template>
  <!-- The domain card sets the colour; the item takes the card's width. -->
  <SkillSubdomainItem
    class="w-[28rem]"
    :style="getDomainStyle(domain as SkillDomain)"
    :subdomain="subdomain as SkillSubdomain"
    :xp="xp"
  />
</template>
