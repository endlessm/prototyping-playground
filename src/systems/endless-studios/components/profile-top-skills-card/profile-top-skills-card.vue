<!--
  The top skills card: the app's own components/Profile/TopSkillsCard.vue, copied unchanged. Screens import
  `~/components/Profile/TopSkillsCard.vue`, give it the top skills' domains and put a subdomain card per skill in its
  slot. Bare it is an empty card, so this file gives it a learner's three best skills.
-->
<script setup lang="ts">
import { computed } from 'vue';
import TopSkillsCard from '~/components/Profile/TopSkillsCard.vue';
import SkillSubdomainCard from '~/components/Profile/SkillSubdomainCard.vue';
import { SkillDomain, SkillSubdomain } from '~/components/Profile/types';

const props = withDefaults(
  defineProps<{
    /** How many top skills the learner has, up to three. */
    count?: number;
  }>(),
  { count: 3 },
);

const topSkills = [
  { domain: SkillDomain.ENGINEERING, subdomain: SkillSubdomain.GAMEPLAY_AND_SYSTEMS_PROGRAMMING, total_xp: 3100 },
  { domain: SkillDomain.GAME_DESIGN, subdomain: SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS, total_xp: 2400 },
  { domain: SkillDomain.ART, subdomain: SkillSubdomain.AESTHETICS_AND_VISUAL_DESIGN, total_xp: 1300 },
];
const skills = computed(() => topSkills.slice(0, Math.min(3, Math.max(1, props.count))));
</script>

<template>
  <!-- The Skills page gives it the content column's width. -->
  <TopSkillsCard class="w-[56rem]" :domains="skills.map((skill) => skill.domain)">
    <SkillSubdomainCard
      v-for="skill in skills"
      :key="`${skill.domain}-${skill.subdomain}`"
      :domain="skill.domain"
      :subdomain="skill.subdomain"
      :xp="skill.total_xp"
    />
  </TopSkillsCard>
</template>
