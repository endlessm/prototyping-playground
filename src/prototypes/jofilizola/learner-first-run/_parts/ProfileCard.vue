<script setup lang="ts">
import { computed } from 'vue'
import { PROPOSED, pick, type Interest } from './copy'

// The dashboard's profile card, Proposed, built from Nuxt UI the way the app's own Profile/UserProfileCard.vue is: a
// UCard with the avatar and username in its header, the interests as soft badges, and its one action in the footer.
// Set up your profile opens the editor. Interests show what the learner picked in the pop-up.
const props = defineProps<{ interests: Interest[] }>()
defineEmits<{ edit: [] }>()
const { $auth } = useNuxtApp()
const { locale } = useI18n()
const t = (s: { en: string; es: string }) => pick(s, locale.value)
const user = computed(() => $auth.user as { username: string; metadata: { image_url: string | null } })
</script>

<template>
  <UCard class="sticky top-24">
    <template #header>
      <div class="flex flex-col items-center gap-3">
        <UAvatar :src="resolveProfilePic(user.metadata.image_url)" :alt="user.username" class="size-20" />
        <p class="text-sm font-semibold text-highlighted">{{ user.username }}</p>
      </div>
    </template>
    <template v-if="interests.length" #default>
      <div class="flex flex-col gap-3">
        <p class="text-sm font-semibold text-highlighted">{{ $t('interests') }}</p>
        <div class="flex flex-wrap gap-2">
          <UBadge v-for="i in interests" :key="i.id" variant="soft" color="secondary" :label="t(i.name)" />
        </div>
      </div>
    </template>
    <template #footer>
      <UButton block color="neutral" variant="soft" :label="t(PROPOSED.setUpProfile)" @click="$emit('edit')" />
    </template>
  </UCard>
</template>
