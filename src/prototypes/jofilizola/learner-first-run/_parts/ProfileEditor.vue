<script setup lang="ts">
import { ref } from 'vue'
import { PROPOSED, pick } from './copy'

// What Set up your profile opens: the app's profile editor, redrawn from Profile/EditProfileModal.vue, EditAvatar.vue,
// UserAccountsList.vue and UserAccountType.vue (none is copied into the system), so it is an approximation. Only its
// labels change, to sentence case (copy.ts). For a teen without a trusted adult's permission, the picture button and
// the visibility switch show the app's gating, as they do today. z-50 keeps it above the frame's sidebar here.
defineProps<{ teen: boolean }>()
const open = defineModel<boolean>('open', { required: true })
const { $auth } = useNuxtApp()
const { locale } = useI18n()
const t = (s: { en: string; es: string }) => pick(s, locale.value)
const isPublic = ref(($auth.user as { public?: boolean })?.public ?? true)
// The prototype's lab button sits outside the dialog. Clicking it, or its notes, mustn't close the dialog.
const ignoreNotes = (e: Event) => {
  if ((e.target as HTMLElement | null)?.closest?.('[data-prototype-notes]')) e.preventDefault()
}
const keepOpen = { onPointerDownOutside: ignoreNotes, onInteractOutside: ignoreNotes, onFocusOutside: ignoreNotes }
</script>

<template>
  <UModal
    :content="keepOpen"
    v-model:open="open"
    :title="t(PROPOSED.editorTitle)"
    :ui="{ title: 'text-base', footer: 'justify-end', content: 'z-50 max-w-160', overlay: 'z-50' }"
  >
    <template #description></template>
    <template #body>
      <div class="flex flex-col gap-6">
        <div class="flex gap-6 max-sm:flex-col">
          <div class="flex flex-col gap-4">
            <div class="mx-auto w-full max-w-44">
              <UAvatar :src="resolveProfilePic(null)" class="size-full aspect-square object-cover" />
            </div>
            <UTooltip v-if="teen" :text="t(PROPOSED.needsPermission)">
              <UButton color="kids" variant="gating" icon="i-lucide-pen" trailing-icon="i-lucide-shield" class="self-center font-normal">
                {{ t(PROPOSED.editPicture) }}
              </UButton>
            </UTooltip>
            <UButton v-else color="neutral" variant="outline" icon="i-lucide-pen" class="self-center font-normal">
              {{ t(PROPOSED.editPicture) }}
            </UButton>
          </div>
          <div class="flex min-w-0 flex-col">
            <section class="flex flex-col gap-4 sm:min-w-96">
              <p class="font-bold">{{ t(PROPOSED.yourAccounts) }}</p>
              <UCard v-for="row in [PROPOSED.noGithub, PROPOSED.noDiscord]" :key="row.en" variant="soft" class="rounded-md bg-elevated" :ui="{ body: '!p-2' }">
                <div class="flex items-center justify-between gap-2">
                  <p class="text-muted text-sm">{{ t(row) }}</p>
                  <UButton icon="i-lucide-plug" class="font-normal" color="neutral" variant="outline">{{ $t('connect') }}</UButton>
                </div>
              </UCard>
            </section>
            <USeparator class="mb-3 mt-4" />
            <section class="flex flex-col gap-3">
              <p class="font-bold">{{ $t('profile_visibility.section_title') }}</p>
              <div class="flex items-start justify-between gap-6">
                <div class="min-w-0">
                  <p class="text-sm font-medium text-highlighted">{{ t(PROPOSED.publicProfile) }}</p>
                  <p class="text-xs text-muted mt-1">{{ $t('profile_visibility.public_profile_description') }}</p>
                </div>
                <USwitch
                  v-model="isPublic"
                  class="shrink-0"
                  :class="{ 'opacity-75': teen }"
                  :color="teen ? 'kids' : undefined"
                  :unchecked-icon="teen ? 'i-lucide-shield' : undefined"
                  :ui="teen ? { icon: 'group-data-[state=unchecked]:text-kids' } : undefined"
                  :aria-label="t(PROPOSED.publicProfile)"
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </template>
    <template #footer>
      <UButton color="neutral" variant="ghost" @click="open = false">{{ $t('cancel') }}</UButton>
      <UButton @click="open = false">{{ t(PROPOSED.saveProfile) }}</UButton>
    </template>
  </UModal>
</template>
