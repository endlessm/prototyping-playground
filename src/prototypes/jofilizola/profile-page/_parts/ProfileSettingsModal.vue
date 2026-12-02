<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import GatedButton from './GatedButton.vue'
import { useProfile } from './useProfile'

// Profile Settings (Restricted Content, 6879:11911): avatar, username, accounts, info and visibility. For an account
// without a trusted adult's consent, Change Username, Discord, Location, Bio and Public Profile carry the
// Kids gating button (App conventions, "Gated actions") and open the k-ID challenge instead. Avatars stay open to everyone: the AI helper and the library are
// safe without consent; only uploading a picture needs it.
const p = useProfile()
const { t } = useI18n()
const open = computed({ get: () => p.settings.value, set: (v) => (p.settings.value = v) })
const bio = ref('')
const location = ref('')
const discord = ref('')
const publicProfile = ref(false)
watch(open, (v) => {
  if (!v) return
  bio.value = p.persona.bio
  location.value = p.persona.location ?? ''
  discord.value = p.persona.discord ?? ''
  publicProfile.value = p.isPublic.value
})
// Discord is the 18+ contributor community: a digital youth's settings leave the Discord field out (Platform model,
// "Gated actions", Discord), so only adults see it.
const showDiscord = computed(() => !p.isMinor)
function togglePublic(v: boolean) {
  if (p.gated.value) p.gate.value = t('profile_visibility.make_public_action')
  else publicProfile.value = v
}
function save() {
  if (publicProfile.value && !p.isPublic.value) p.confirmPublic.value = true
  else p.isPublic.value = publicProfile.value
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="Profile Settings" :ui="{ content: 'sm:max-w-2xl', footer: 'justify-end' }">
    <template #body>
      <UForm id="profile-settings" :state="{ bio, location, discord, publicProfile }" class="grid grid-cols-1 gap-8 sm:grid-cols-[11rem_1fr]" @submit="save">
        <div class="flex flex-col items-center gap-3">
          <img :src="p.avatar.value" alt="" class="size-40 rounded-full object-cover" />
          <UButton :label="$t('edit_avatar')" icon="i-lucide-pencil" size="xs" color="neutral" variant="soft" @click="(open = false), (p.studio.value = 'avatar')" />
        </div>

        <div class="flex flex-col gap-6">
          <section class="flex flex-col gap-3">
            <h3 class="text-base font-semibold text-highlighted">{{ $t('username') }}</h3>
            <div class="flex items-center justify-between gap-3">
              <span class="flex items-center gap-2 text-sm text-highlighted"><UIcon name="i-lucide-user-round" class="size-4" />{{ p.persona.username }}</span>
              <GatedButton :label="$t('change_username')" :gated="p.gated.value" size="xs" @click="p.guard('change your username', () => {})" />
            </div>
          </section>
          <USeparator />

          <section class="flex flex-col gap-3">
            <h3 class="text-base font-semibold text-highlighted">Accounts</h3>
            <div class="flex items-center justify-between gap-3 rounded-xl bg-elevated p-3">
              <span class="text-sm text-toned">{{ p.persona.github ? `GitHub connected as @${p.persona.github}` : 'No GitHub Account connected' }}</span>
              <UButton color="neutral" variant="outline" size="xs" icon="i-lucide-github" :label="p.persona.github ? 'Disconnect' : 'Connect'" />
            </div>
            <UFormField v-if="showDiscord" name="discord" label="Discord">
              <UInput v-model="discord" icon="i-lucide-message-circle" placeholder="Type your Discord account" class="w-full" />
            </UFormField>
          </section>
          <USeparator />

          <section class="flex flex-col gap-4">
            <h3 class="text-base font-semibold text-highlighted">Info</h3>
            <UFormField name="location" :label="$t('location')">
              <GatedButton v-if="p.gated.value" label="Add a location" gated size="sm" @click="p.gate.value = 'add a location'" />
              <UInput v-else v-model="location" icon="i-lucide-map-pin" :placeholder="$t('location')" class="w-full" />
            </UFormField>
            <UFormField name="bio" label="Bio">
              <GatedButton v-if="p.gated.value" label="Write a bio" gated size="sm" @click="p.gate.value = 'write a bio'" />
              <UTextarea v-else v-model="bio" :rows="4" placeholder="Tell us a little bit about yourself!" class="w-full" />
            </UFormField>
          </section>
          <USeparator />

          <section class="flex flex-col gap-3">
            <h3 class="text-base font-semibold text-highlighted">{{ $t('profile_visibility.section_title') }}</h3>
            <div class="flex items-start justify-between gap-4">
              <div class="flex flex-col gap-0.5">
                <span class="text-sm font-medium text-highlighted">{{ $t('profile_visibility.public_profile') }}</span>
                <span class="text-xs text-toned">{{ $t('profile_visibility.public_profile_description') }}</span>
              </div>
              <!-- The app's consent switch (Switch, "Parental consent"): kids, with the shield, at reduced opacity. -->
              <UTooltip v-if="p.gated.value" :text="$t('kid_challenge.restricted_feature_click_for_more_information')" :delay-duration="0" :content="{ side: 'top' }">
                <USwitch
                  :model-value="false"
                  color="kids"
                  unchecked-icon="i-lucide-shield"
                  class="opacity-75"
                  :aria-label="`${$t('profile_visibility.public_profile')}. ${$t('kid_challenge.restricted_feature_click_for_more_information')}`"
                  @update:model-value="togglePublic(true)"
                />
              </UTooltip>
              <USwitch v-else :model-value="publicProfile" :aria-label="$t('profile_visibility.public_profile')" @update:model-value="togglePublic" />
            </div>
          </section>
        </div>
      </UForm>
    </template>
    <template #footer>
      <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="open = false" />
      <UButton type="submit" form="profile-settings" :label="$t('save')" />
    </template>
  </UModal>
</template>
