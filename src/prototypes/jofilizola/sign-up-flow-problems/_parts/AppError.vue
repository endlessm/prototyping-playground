<script setup lang="ts">
// The app's log-in callback page (pages/auth/callback, plain layout) draws Nuxt UI's UError. UError calls Nuxt's
// clearError, which this system has no stand-in for, so this copies its layout and theme classes instead.
defineProps<{ heading: string; message?: string; button: string }>()
defineEmits<{ act: [] }>()
</script>

<template>
  <main class="flex min-h-screen flex-col items-center justify-center bg-default px-4 text-center">
    <div class="mb-4 flex items-center justify-center">
      <UIcon name="i-lucide-triangle-alert" class="size-10 shrink-0 text-primary" />
    </div>
    <h1 class="mt-2 text-4xl font-bold text-balance text-highlighted sm:text-5xl">{{ heading }}</h1>
    <p v-if="message" class="mt-4 max-w-xl text-lg text-balance text-muted">{{ message }}</p>
    <div class="mt-8 flex items-center justify-center gap-6">
      <UButton size="lg" :label="button" @click="$emit('act')" />
    </div>
  </main>
</template>
