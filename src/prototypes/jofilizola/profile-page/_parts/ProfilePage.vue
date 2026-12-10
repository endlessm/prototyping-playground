<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppPage from '~/components/App/AppPage.vue'
import AvatarStudio from './AvatarStudio.vue'
import ClaimModal from './ClaimModal.vue'
import CredentialModal from './CredentialModal.vue'
import GatedButton from './GatedButton.vue'
import LibrarySubmitModal from './LibrarySubmitModal.vue'
import ProfileCard from './ProfileCard.vue'
import ProfileCover from './ProfileCover.vue'
import ProfileSettingsModal from './ProfileSettingsModal.vue'
import PrototypeBar from './PrototypeBar.vue'
import TabBadges from './tabs/TabBadges.vue'
import TabCredentials from './tabs/TabCredentials.vue'
import TabGames from './tabs/TabGames.vue'
import TabMentoring from './tabs/TabMentoring.vue'
import TabOverview from './tabs/TabOverview.vue'
import TabPortfolio from './tabs/TabPortfolio.vue'
import TabSkills from './tabs/TabSkills.vue'
import TabTeaching from './tabs/TabTeaching.vue'
import TrustedAdultModal from './TrustedAdultModal.vue'
import { credById } from './data'
import { provideProfile, type Viewer } from './useProfile'

// The profile page for one persona. Tabs depend on who they are: learners get Portfolio as its own tab; mentors add
// Mentoring; educators lead with Teaching and their training credentials.
//
// The app draws a profile with AppDetailPage (banner and cover slots, a sidebar card overlapping the cover, route tabs
// under a separator). It isn't copied yet, so this is an approximation of it inside the copied AppPage. In the app
// each tab is its own page; here each tab is a named state of the persona's view, and the neutral pill
// UNavigationMenu marks the one on screen (`active`). Prototype paths can't address a state, so choosing a tab
// switches it in place.
const props = withDefaults(defineProps<{ persona: string; viewer?: Viewer; tab?: string }>(), { viewer: 'self', tab: 'overview' })
const p = provideProfile(props.persona, props.viewer)
watch(() => props.viewer, (v) => (p.viewer.value = v))
const person = p.persona

const active = ref(props.tab)
watch(() => props.tab, (v) => (active.value = v))
const tabs = computed(() => {
  const t = person
  const all = [
    { value: 'overview', label: 'Overview', show: true },
    { value: 'teaching', label: 'Teaching', show: t.track === 'educator' },
    { value: 'mentoring', label: 'Mentoring', show: t.track === 'mentor' },
    { value: 'portfolio', label: 'Portfolio', show: p.work.length > 0 },
    { value: 'credentials', label: 'Credentials', show: true },
    { value: 'skills', label: 'Skills', show: Object.keys(t.skills).length > 0 },
    { value: 'badges', label: 'Badges', show: t.badges.length > 0 },
    { value: 'games', label: 'Games', show: t.games.length > 0 },
  ]
  return all
    .filter((x) => x.show)
    .map(({ value, label }) => ({ label, active: active.value === value, onSelect: () => (active.value = value) }))
})
const minimal = computed(() => !p.isSelf.value && p.isPrivate.value)

const banner = computed(() => (p.isSelf.value ? p.claimable.value[0] : undefined))
const bannerCred = computed(() => (banner.value ? credById(banner.value.id) : undefined))
// Profile visibility (Restricted Content): a gated learner's profile isn't public until a trusted adult consents;
// after consent, making it public is the learner's own choice, confirmed once.
const { t } = useI18n()
const justPublished = ref(false)
function makePublic() {
  p.isPublic.value = true
  p.confirmPublic.value = false
  justPublished.value = true
}
</script>

<template>
  <AppPage>
    <template #header>
      <PrototypeBar :viewer="p.viewer.value" @update:viewer="p.viewer.value = $event" />
    </template>

    <UContainer class="mt-4 flex flex-col gap-4 md:mt-8">
      <UAlert
        v-if="p.isSelf.value && justPublished"
        color="success"
        variant="subtle"
        icon="i-lucide-circle-check"
        :title="$t('profile_visibility.publish_success')"
        close
        @update:open="justPublished = false"
      />
      <UAlert
        v-else-if="p.isSelf.value && !p.isPublic.value"
        color="neutral"
        variant="subtle"
        icon="i-lucide-shield"
        orientation="horizontal"
        :title="p.gated.value ? $t('profile_visibility.vpc.title') : $t('profile_visibility.consent_granted.title')"
        :description="p.gated.value ? $t('profile_visibility.vpc.description') : $t('profile_visibility.consent_granted.description')"
        :ui="{ icon: 'text-kids' }"
      >
        <template #actions>
          <GatedButton
            :label="$t('profile_visibility.make_public')"
            :gated="p.gated.value"
            @click="p.guard(t('profile_visibility.make_public_action'), () => (p.confirmPublic.value = true))"
          />
        </template>
      </UAlert>

      <ProfileCover />

      <div class="relative z-10 grid md:-mt-16 grid-cols-1 gap-6 md:grid-cols-[18rem_1fr] md:px-4">
        <div class="md:sticky md:top-6 md:self-start"><ProfileCard /></div>

        <div class="@container flex min-w-0 flex-col gap-6 md:pt-20">
          <UAlert
            v-if="banner && bannerCred"
            color="secondary"
            variant="subtle"
            orientation="horizontal"
            :icon="banner.status === 'guardian' ? 'i-lucide-hourglass' : 'i-lucide-award'"
            :title="banner.status === 'guardian' ? `Waiting for your guardian to agree to ${bannerCred.name}.` : `You’re eligible for ${bannerCred.name}. Claim it now.`"
            :description="`${bannerCred.kind === 'learner' ? 'A microcredential' : bannerCred.kind === 'facilitator' ? 'A facilitator microcredential' : 'A mentor microcredential'} from Endless Access and the ASU Endless Games and Learning Lab. Only you see this.`"
          >
            <template #actions>
              <UButton
                :label="banner.status === 'guardian' ? 'See request' : 'Claim'"
                :color="banner.status === 'guardian' ? 'neutral' : 'primary'"
                :variant="banner.status === 'guardian' ? 'outline' : 'solid'"
                @click="p.claiming.value = banner.id"
              />
            </template>
          </UAlert>

          <UCard v-if="minimal" :ui="{ body: 'flex flex-col items-center gap-3 py-10 text-center' }">
            <UIcon name="i-lucide-lock" class="size-8 text-muted" />
            <h2 class="text-lg font-semibold text-highlighted">{{ $t('profile_visibility.private_profile_message') }}</h2>
            <p class="max-w-md text-sm text-toned">{{ person.username }} is part of a cohort. Their work and achievements are visible to their cohort until a parent or guardian agrees to share them.</p>
          </UCard>

          <template v-else>
            <div class="flex flex-col gap-4">
              <UNavigationMenu :items="tabs" color="neutral" variant="pill" :ui="{ root: 'overflow-x-auto', item: 'shrink-0', link: 'no-underline cursor-pointer', linkLabel: 'overflow-visible' }" aria-label="Profile sections" />
              <USeparator />
            </div>
            <TabOverview v-if="active === 'overview'" @go="active = $event" />
            <TabTeaching v-else-if="active === 'teaching'" />
            <TabMentoring v-else-if="active === 'mentoring'" />
            <TabPortfolio v-else-if="active === 'portfolio'" />
            <TabCredentials v-else-if="active === 'credentials'" />
            <TabSkills v-else-if="active === 'skills'" />
            <TabBadges v-else-if="active === 'badges'" />
            <TabGames v-else-if="active === 'games'" />
          </template>
        </div>
      </div>
    </UContainer>

    <ClaimModal />
    <ProfileSettingsModal />
    <LibrarySubmitModal />
    <UModal v-model:open="p.confirmPublic.value" :title="$t('profile_visibility.make_public')" :close="false" :ui="{ content: 'sm:max-w-md', footer: 'justify-end' }">
      <template #body>
        <p class="text-sm text-toned">{{ $t('profile_visibility.make_public_confirm.body') }}</p>
      </template>
      <template #footer>
        <UButton color="neutral" variant="outline" :label="$t('cancel')" autofocus @click="p.confirmPublic.value = false" />
        <UButton :label="$t('profile_visibility.make_public_confirm.confirm')" @click="makePublic" />
      </template>
    </UModal>
    <CredentialModal />
    <AvatarStudio />
    <TrustedAdultModal />
  </AppPage>
</template>
