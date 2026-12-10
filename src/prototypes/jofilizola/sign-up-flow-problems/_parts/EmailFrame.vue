<script setup lang="ts">
// An email as it reaches the inbox: the sender, the subject and the plain-text template's body. Not an app screen, so it
// sits on the slate page like a message in a mail client.
defineProps<{ subject: string; to: string }>()
</script>

<template>
  <div class="min-h-screen bg-muted px-4 py-10">
    <UCard class="mx-auto max-w-2xl" :ui="{ body: 'flex flex-col gap-4 text-base text-default' }">
      <template #header>
        <div class="flex flex-col gap-1">
          <p class="text-lg font-semibold text-highlighted">{{ subject }}</p>
          <p class="text-sm text-muted">Endless Studios · {{ to }}</p>
        </div>
      </template>
      <slot />
    </UCard>
  </div>
</template>
