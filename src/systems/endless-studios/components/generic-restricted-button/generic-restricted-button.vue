<!--
  The restricted button: the app's own components/Generic/RestrictedButton.vue, copied unchanged.
  Screens don't use this file: they import `~/components/Generic/RestrictedButton.vue`, pass any UButton props and put
  the button's text in its default slot. This file turns that text into a prop, so the stage shows a real button.
-->
<script setup lang="ts">
import RestrictedButton from '~/components/Generic/RestrictedButton.vue';

withDefaults(
  defineProps<{
    /** The button's text, the default slot in screens. */
    label?: string;
    /** The icon before the text, a UButton prop passed through. */
    leadingIcon?: string;
    /** The UButton variant used while the button isn't restricted. */
    variant?: 'solid' | 'outline' | 'soft' | 'subtle' | 'ghost' | 'link';
    /** The UButton color used while the button isn't restricted. */
    color?: 'primary' | 'secondary' | 'neutral';
    /** The UButton size. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /**
     * The person belongs to a restricted partner institution: the button turns grey with a lock, shows a tooltip, and
     * opens the restricted-feature info modal instead of acting.
     */
    restrictedPartner?: boolean;
    /** The feature needs verified parental consent: like `restrictedPartner`, with a shield, opening the KID challenge. */
    vpc?: boolean;
    /** The action named in the KID challenge when `vpc` is on. */
    vpcAction?: string;
  }>(),
  {
    label: 'Like',
    leadingIcon: 'mdi-thumb-up-outline',
    variant: 'ghost',
    color: 'neutral',
    size: 'sm',
    restrictedPartner: false,
    vpc: false,
    vpcAction: '',
  },
);
</script>

<template>
  <RestrictedButton
    :leading-icon="leadingIcon"
    :variant="variant"
    :color="color"
    :size="size"
    :restricted-partner="restrictedPartner"
    :vpc="vpc"
    :vpc-action="vpcAction"
  >
    {{ label }}
  </RestrictedButton>
</template>
