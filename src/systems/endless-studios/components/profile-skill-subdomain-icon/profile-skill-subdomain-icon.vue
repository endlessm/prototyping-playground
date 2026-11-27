<!--
  The skill subdomain icon: the app's own components/Profile/SkillSubdomainIcon.vue, copied unchanged. Screens draw it
  inside an `<svg>`, as the skill token does. Bare it has no subdomain and no `<svg>` around it, so this file gives it
  both.
-->
<script setup lang="ts">
import SkillSubdomainIcon from '~/components/Profile/SkillSubdomainIcon.vue';
import { SkillSubdomain } from '~/components/Profile/types';

withDefaults(
  defineProps<{
    /** The skill subdomain whose icon it draws. */
    subdomain?: 'core_gameplay_and_mechanics' | 'game_feel_and_ux' | 'narrative_and_storytelling' | 'progression_and_motivation' | 'animation_and_effects' | 'aesthetics_and_visual_design' | 'music_and_sound' | 'marketing' | 'publishing_and_distribution' | 'gameplay_and_systems_programming' | 'optimization_and_performance' | 'quality_assurance_and_playtesting' | 'project_and_workflow_management';
  }>(),
  { subdomain: 'narrative_and_storytelling' },
);
</script>

<template>
  <!-- It is an SVG group, so it needs an <svg> around it, as in the skill token. -->
  <svg viewBox="0 0 100 100" class="h-24 w-24">
    <SkillSubdomainIcon :subdomain="subdomain as SkillSubdomain" />
  </svg>
</template>
