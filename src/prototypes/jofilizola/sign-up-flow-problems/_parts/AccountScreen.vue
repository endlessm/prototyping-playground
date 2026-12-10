<script setup lang="ts">
// One step of the account service: an optional illustration, the heading, its lines, then the form or buttons, then an
// optional footer line (where After adds "Already have an account? Log in").
defineProps<{ image?: string; heading?: string; lines?: string[] }>()
</script>

<template>
  <div class="mx-auto flex w-full max-w-md flex-col items-center gap-6 px-3 text-center">
    <img v-if="image" :src="image" alt="" class="h-28 w-auto" />
    <div v-if="heading || lines?.length" class="flex flex-col gap-2">
      <h1 v-if="heading" class="text-2xl text-highlighted">{{ heading }}</h1>
      <p v-for="line in lines" :key="line" class="text-sm text-muted">{{ line }}</p>
    </div>
    <div v-if="$slots.default" class="flex w-full flex-col gap-4 text-start">
      <slot />
    </div>
    <p v-if="$slots.footer" class="text-sm text-muted">
      <slot name="footer" />
    </p>
  </div>
</template>
