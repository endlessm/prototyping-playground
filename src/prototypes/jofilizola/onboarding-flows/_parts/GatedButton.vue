<script setup lang="ts">
// A button for a feature that needs a parent's consent, drawn as the app's RestrictedButton (not yet copied, so this
// is an approximation): while the account is gated it stays in view as the Kids gating variant with a trailing shield
// and the app's tooltip, and pressing it asks for consent instead. Ungated, it's a plain UButton.
withDefaults(
  defineProps<{ label: string; gated: boolean; icon?: string; size?: 'xs' | 'sm' | 'md'; block?: boolean; color?: 'primary' | 'neutral'; variant?: 'solid' | 'outline' }>(),
  { size: 'sm', icon: undefined, color: 'primary', variant: undefined },
)
defineEmits<{ click: [] }>()
</script>

<template>
  <UTooltip v-if="gated" :text="$t('kid_challenge.restricted_feature_click_for_more_information')" :delay-duration="0" :content="{ side: 'top' }">
    <UButton color="kids" variant="gating" :size="size" :block="block" :label="label" trailing-icon="i-lucide-shield" @click="$emit('click')" />
  </UTooltip>
  <UButton v-else :color="color" :variant="variant ?? (color === 'neutral' ? 'outline' : 'solid')" :size="size" :block="block" :label="label" :icon="icon" @click="$emit('click')" />
</template>
