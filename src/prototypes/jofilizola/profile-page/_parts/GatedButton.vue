<script setup lang="ts">
// What the app's RestrictedButton renders (not yet copied, so this is an approximation built from Nuxt UI): while the
// account waits on a trusted adult's consent, the action stays in place as the Kids gating button, with the shield and
// the kid_challenge tooltip, and pressing it opens the consent challenge (Restricted Content, "Component states").
// With no gate it's a plain UButton. App conventions and Platform model, "Gated actions".
withDefaults(
  defineProps<{
    label: string
    gated: boolean
    icon?: string
    size?: 'xs' | 'sm' | 'md'
    block?: boolean
    color?: 'primary' | 'neutral' | 'secondary'
    variant?: 'solid' | 'outline' | 'soft' | 'ghost'
  }>(),
  { size: 'sm', color: 'neutral', variant: 'outline' },
)
defineEmits<{ click: [] }>()
</script>

<template>
  <UTooltip v-if="gated" :text="$t('kid_challenge.restricted_feature_click_for_more_information')" :delay-duration="0" :content="{ side: 'top' }">
    <UButton
      color="kids"
      variant="gating"
      :size="size"
      :block="block"
      :label="label"
      trailing-icon="i-lucide-shield"
      :aria-label="`${label}. ${$t('kid_challenge.restricted_feature_click_for_more_information')}`"
      @click="$emit('click')"
    />
  </UTooltip>
  <UButton v-else :color="color" :variant="variant" :size="size" :block="block" :label="label" :icon="icon" @click="$emit('click')" />
</template>
