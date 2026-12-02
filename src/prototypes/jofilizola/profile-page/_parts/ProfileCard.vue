<script setup lang="ts">
import { computed } from 'vue'
import LevelAvatar from './LevelAvatar.vue'
import { useProfile } from './useProfile'

// The left card (Figma "Profile Card", 5559:45744), composed like the app's Profile/UserProfileCard: a UCard with the
// avatar and name in the header, the counts and details in the body and Profile Settings in the footer. Extended per
// persona: educators show their name, pronouns and roles in Teams and Cohorts (Proposed, Educator roles); minors never
// show a location or Discord; a private youth profile shows only avatar and username, as the app's minimal card does.
const p = useProfile()
const person = p.persona
const minimal = computed(() => !p.isSelf.value && p.isPrivate.value)
const badgeCount = computed(() => person.badges.filter((b) => !b.locked).length)
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex flex-col items-center gap-3 pt-2 text-center">
        <div class="relative">
          <LevelAvatar :src="p.avatar.value" :level="person.level" :progress="person.levelProgress" :ring="p.stage.ring" :fill="p.stage.fill" :hide-level="minimal" />
          <UButton
            v-if="p.isSelf.value"
            icon="i-lucide-wand-sparkles"
            color="neutral"
            variant="outline"
            size="sm"
            class="absolute end-0 top-2"
            aria-label="Change avatar"
            @click="p.studio.value = 'avatar'"
          />
        </div>
        <div class="mt-2 flex flex-col items-center gap-0.5">
          <h1 class="text-2xl font-semibold text-highlighted">{{ person.displayName ?? person.username }}</h1>
          <p v-if="person.displayName" class="text-sm text-muted">@{{ person.username }}<span v-if="person.pronouns"> · {{ person.pronouns }}</span></p>
          <p v-if="!minimal" class="flex items-center gap-1.5 text-sm font-medium" :class="person.title ? 'text-secondary' : 'text-toned'">
            {{ person.title ?? p.stage.label }}<UIcon :name="person.title ? 'i-lucide-crown' : p.stage.icon" class="size-4" :class="person.title ? '' : p.stage.text" />
          </p>
          <p v-if="person.track === 'educator' && !minimal" class="mt-1 flex items-center gap-1 text-xs font-medium text-toned">
            <UIcon name="i-lucide-presentation" class="size-3.5" /> Educator account
          </p>
        </div>
        <UBadge v-if="minimal" color="neutral" variant="outline" label="Private profile" />
        <UBadge v-else-if="p.isSelf.value && p.isPrivate.value" color="neutral" variant="outline" class="bg-muted uppercase" :label="$t('profile_visibility.private_badge')" />
      </div>
    </template>

    <div v-if="!minimal" class="flex flex-col gap-5">
      <div class="flex justify-around">
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs font-medium uppercase text-toned">Badges</span>
          <span class="flex items-center gap-1.5 text-xl font-bold text-default"><UIcon name="i-lucide-medal" class="size-5 text-primary" />{{ badgeCount }}</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs font-medium uppercase text-toned">Credentials</span>
          <span class="flex items-center gap-1.5 text-xl font-bold text-default"><UIcon name="i-lucide-award" class="size-5 text-primary" />{{ p.issuedCount.value }}</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs font-medium uppercase text-toned">XP</span>
          <span class="text-xl font-bold text-default">{{ person.totalXp.toLocaleString('en') }}</span>
        </div>
      </div>
      <USeparator class="-mx-4 w-auto sm:-mx-6" />
      <div class="flex flex-col gap-4 text-sm">
        <p v-if="person.bio" class="text-sm text-default">{{ person.bio }}</p>

        <div v-if="person.affiliations?.length" class="flex flex-col gap-2">
          <div class="flex items-center gap-2">
            <h2 class="text-xs font-medium uppercase text-toned">Roles</h2>
            <UBadge v-if="person.track === 'educator'" color="neutral" variant="soft" size="sm" label="Proposed" />
          </div>
          <ul class="flex flex-col gap-2">
            <li v-for="a in person.affiliations" :key="a.team + a.role" class="flex items-start gap-2">
              <UIcon :name="a.scope === 'Cohort' ? 'i-lucide-users' : a.independent ? 'i-lucide-house' : 'i-lucide-school'" class="mt-0.5 size-4 flex-none text-muted" />
              <span class="text-sm">
                <span class="font-medium text-highlighted">{{ a.role }}</span>
                <span class="text-toned"> · {{ a.team }}</span>
                <span v-if="a.org" class="block text-xs text-muted">{{ a.org }}</span>
                <span v-else-if="a.independent" class="block text-xs text-muted">Independent {{ a.scope }}</span>
              </span>
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-2">
          <ULink v-if="person.github" :to="`https://github.com/${person.github}`" target="_blank" class="flex items-center gap-2 text-sm text-secondary"><UIcon name="i-lucide-github" class="size-4 text-default" />@{{ person.github }}</ULink>
          <span v-if="person.discord && !p.isMinor" class="flex items-center gap-2 text-sm text-default"><UIcon name="i-lucide-message-circle" class="size-4 text-muted" />@{{ person.discord }}</span>
          <span v-if="person.location && !p.isMinor" class="flex items-center gap-2 text-sm text-muted"><UIcon name="i-lucide-map-pin" class="size-4" />{{ person.location }}</span>
          <span class="flex items-center gap-2 text-sm text-muted"><UIcon name="i-lucide-calendar" class="size-4" />{{ $t('joined') }} {{ person.joined }}</span>
        </div>
      </div>
    </div>

    <template v-if="p.isSelf.value" #footer>
      <UButton color="neutral" variant="soft" block label="Profile Settings" class="no-underline" @click="p.settings.value = true" />
    </template>
  </UCard>
</template>
