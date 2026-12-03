<script setup lang="ts">
/**
 * Own-profile visibility callout above the cover.
 *
 * States share one layout (icon + copy + actions); restricted_partner can plug
 * into the same switch later.
 *
 * Granting consent does not publish anything, it only unlocks the choice, so
 * `vpc` hands over to `consent_granted` and asks for confirmation the same way
 * the adult prompt does. That hand-over is internal: consent lasts for this
 * visit, nothing about it is persisted, and the parent has nothing to decide.
 * Closing the post-consent prompt is likewise local, since there is no state
 * behind it to clear — only the adult prompt reports its dismissal upwards.
 */
import { defineAsyncComponent } from 'vue'
import RestrictedButton from '~/components/Generic/RestrictedButton.vue'

export type ProfileVisibilityBannerVariant = 'adult_transition' | 'vpc'

const { variant } = defineProps<{
  variant: ProfileVisibilityBannerVariant
}>()

const emit = defineEmits<{
  makePublic: []
  dismiss: []
}>()

const { t } = useI18n()

const consentGranted = ref(false)
const closedAfterConsent = ref(false)

/** Consent replaces the vpc ask with the offer it unlocked. */
const state = computed(() =>
  consentGranted.value ? 'consent_granted' : variant,
)

const presentation = computed(() => {
  switch (state.value) {
    case 'adult_transition':
      return {
        icon: 'i-lucide-party-popper',
        iconClass: 'text-primary',
        titleKey: 'profile_visibility.adult_transition.title',
        descriptionKey: 'profile_visibility.adult_transition.description',
        dismissible: true,
        requiresConsent: false,
      }
    case 'vpc':
      return {
        icon: 'i-lucide-shield',
        iconClass: 'text-teal-600',
        titleKey: 'profile_visibility.vpc.title',
        descriptionKey: 'profile_visibility.vpc.description',
        dismissible: false,
        requiresConsent: true,
      }
    case 'consent_granted':
      return {
        icon: 'i-lucide-party-popper',
        iconClass: 'text-primary',
        titleKey: 'profile_visibility.consent_granted.title',
        descriptionKey: 'profile_visibility.consent_granted.description',
        dismissible: true,
        requiresConsent: false,
      }
    default: {
      const _exhaustive: never = state.value
      throw new Error(
        `Unhandled profile visibility banner state: ${_exhaustive}`,
      )
    }
  }
})

const overlay = useOverlay()
const confirmModal = overlay.create(
  defineAsyncComponent(
    () => import('~/components/Generic/UConfirmationModal.vue'),
  ),
)

async function openConfirm() {
  const confirmed = await confirmModal.open({
    title: t('profile_visibility.make_public'),
    body: t('profile_visibility.make_public_confirm.body'),
    confirmText: t('profile_visibility.make_public_confirm.confirm'),
    cancelText: t('close'),
  })
  if (confirmed) emit('makePublic')
}

function onDismiss() {
  // Nothing was stored when consent unlocked the offer, so closing it is a
  // local matter. The adult prompt is the one whose dismissal is persisted.
  if (consentGranted.value) {
    closedAfterConsent.value = true
    return
  }
  emit('dismiss')
}

function onVpcGranted() {
  consentGranted.value = true
}
</script>

<template>
  <UAlert
    v-if="!closedAfterConsent"
    color="neutral"
    variant="outline"
    orientation="horizontal"
    :icon="presentation.icon"
    :title="$t(presentation.titleKey)"
    :description="$t(presentation.descriptionKey)"
    :ui="{
      root: 'py-4 px-6 flex-col md:flex-row text-center md:text-left',
      icon: `size-9 ${presentation.iconClass}`,
      title: 'font-bold',
      description: 'text-muted mt-0',
    }"
  >
    <template #actions>
      <UButton
        v-if="presentation.dismissible"
        color="neutral"
        variant="ghost"
        data-testid="profile-visibility-dismiss"
        @click="onDismiss"
      >
        {{ $t('close') }}
      </UButton>
      <RestrictedButton
        :vpc="presentation.requiresConsent"
        :vpc-action="$t('profile_visibility.make_public_action')"
        data-testid="profile-visibility-make-public"
        @click="openConfirm"
        @vpc-granted="onVpcGranted"
      >
        {{ $t('profile_visibility.make_public') }}
      </RestrictedButton>
    </template>
  </UAlert>
</template>
