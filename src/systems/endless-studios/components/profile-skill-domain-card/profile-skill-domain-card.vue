<!--
  The skill domain card: the app's own components/Profile/SkillDomainCard.vue, copied unchanged. Screens import
  `~/components/Profile/SkillDomainCard.vue` and put the domain's subdomain items in its slot. Bare it is an empty
  card, so this file fills it with Game Design's four subdomains and a learner's XP in each.
-->
<script setup lang="ts">
import { computed } from 'vue';
import SkillDomainCard from '~/components/Profile/SkillDomainCard.vue';
import SkillSubdomainItem from '~/components/Profile/SkillSubdomainItem.vue';
import { SkillDomain, SkillSubdomain } from '~/components/Profile/types';

const props = withDefaults(
  defineProps<{
    /** The domain: its title, colour and subdomains. */
    domain?: 'game_design' | 'art' | 'go_to_market' | 'engineering' | 'management_and_production';
  }>(),
  { domain: 'game_design' },
);

// Each domain's subdomains, in the Skills page's order, with sample XP.
const subdomainsByDomain: Record<string, [SkillSubdomain, number][]> = {
  game_design: [
    [SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS, 2400],
    [SkillSubdomain.GAME_FEEL_AND_UX, 1250],
    [SkillSubdomain.NARRATIVE_AND_STORYTELLING, 600],
    [SkillSubdomain.PROGRESSION_AND_MOTIVATION, 0],
  ],
  art: [
    [SkillSubdomain.ANIMATION_AND_EFFECTS, 900],
    [SkillSubdomain.AESTHETICS_AND_VISUAL_DESIGN, 1300],
    [SkillSubdomain.MUSIC_AND_SOUND, 150],
  ],
  go_to_market: [
    [SkillSubdomain.MARKETING, 400],
    [SkillSubdomain.PUBLISHING_AND_DISTRIBUTION, 1050],
  ],
  engineering: [
    [SkillSubdomain.GAMEPLAY_AND_SYSTEMS_PROGRAMMING, 3100],
    [SkillSubdomain.OPTIMIZATION_AND_PERFORMANCE, 200],
    [SkillSubdomain.QUALITY_ASSURANCE_AND_PLAYTESTING, 750],
  ],
  management_and_production: [[SkillSubdomain.PROJECT_AND_WORKFLOW_MANAGEMENT, 1800]],
};
const subdomains = computed(() => subdomainsByDomain[props.domain] ?? []);
</script>

<template>
  <SkillDomainCard class="w-[32rem]" :domain="domain as SkillDomain">
    <SkillSubdomainItem v-for="[subdomain, xp] in subdomains" :key="subdomain" :subdomain="subdomain" :xp="xp" />
  </SkillDomainCard>
</template>
