<script setup lang="ts">
import type { SkillDomain } from './types'
import { getDomainStyle } from './utils'
import ProfileSection from '~/components/Profile/ProfileSection.vue'

defineProps<{
  domain: SkillDomain
}>()
</script>

<template>
  <article class="mb-12" :style="getDomainStyle(domain)">
    <ProfileSection :title="$t(`user_skills.domain.${domain}`)">
      <UCard :ui="{ body: 'p-0 sm:p-0' }">
        <div class="divide-y divide-default">
          <slot />
        </div>
      </UCard>
    </ProfileSection>
  </article>
</template>
