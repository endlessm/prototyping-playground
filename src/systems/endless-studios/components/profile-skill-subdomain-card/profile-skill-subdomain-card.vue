<!--
  The skill subdomain card: the app's own components/Profile/SkillSubdomainCard.vue, copied unchanged. Screens import
  `~/components/Profile/SkillSubdomainCard.vue` and give it a domain, a subdomain and its XP. Bare it has none, so this
  file shows Game Design's Core Gameplay & Mechanics at level 2.
-->
<script setup lang="ts">
import SkillSubdomainCard from '~/components/Profile/SkillSubdomainCard.vue';
import { SkillDomain, SkillSubdomain } from '~/components/Profile/types';

withDefaults(
  defineProps<{
    /** The domain: its name and colour. */
    domain?: 'game_design' | 'art' | 'go_to_market' | 'engineering' | 'management_and_production';
    /** The subdomain: its token and name. */
    subdomain?: 'core_gameplay_and_mechanics' | 'game_feel_and_ux' | 'narrative_and_storytelling' | 'progression_and_motivation' | 'animation_and_effects' | 'aesthetics_and_visual_design' | 'music_and_sound' | 'marketing' | 'publishing_and_distribution' | 'gameplay_and_systems_programming' | 'optimization_and_performance' | 'quality_assurance_and_playtesting' | 'project_and_workflow_management';
    /** Its total XP; every 1,000 is a level. */
    xp?: number;
    /** The card's look. */
    variant?: 'flat' | 'soft' | 'subtle' | 'outline' | 'solid';
    /** The token's size. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `col` stacks the token over the text; `row` puts it beside. */
    layout?: 'col' | 'row';
  }>(),
  { domain: 'game_design', subdomain: 'core_gameplay_and_mechanics', xp: 2400, variant: 'flat', size: 'xl', layout: 'col' },
);
</script>

<template>
  <SkillSubdomainCard
    :domain="domain as SkillDomain"
    :subdomain="subdomain as SkillSubdomain"
    :xp="xp"
    :variant="variant"
    :size="size"
    :layout="layout"
  />
</template>
