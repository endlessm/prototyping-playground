<script setup lang="ts">
import { heightFactor, type Partner } from './partners'

// One partner's logo in one colour: the text colour where it sits (currentColor). Its height is the version's
// --logo-base times the logo's balance factor, so logos of every shape look the same size.
defineProps<{ partner: Partner; decorative?: boolean }>()

// Quoted: Vite inlines small files as data URLs, which break an unquoted url().
const mask = (src: string) => `url("${src}")`
</script>

<template>
  <span
    class="partner-logo"
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : partner.name"
    :aria-hidden="decorative ? 'true' : undefined"
    :title="decorative ? undefined : partner.name"
    :style="{
      '--logo-ratio': partner.ratio,
      '--logo-factor': heightFactor(partner),
      maskImage: mask(partner.logo),
      WebkitMaskImage: mask(partner.logo),
    }"
  />
</template>

<style scoped>
.partner-logo {
  display: block;
  flex: none;
  height: calc(var(--logo-base, 48px) * var(--logo-factor));
  max-width: 100%;
  aspect-ratio: var(--logo-ratio);
  background-color: currentColor;
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}
</style>
