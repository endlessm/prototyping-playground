<script setup lang="ts">
interface Props {
  accountType: string
  emptyText: string
  icon: string
  isConnected: boolean
  username?: string
  profileUrl?: string
}

withDefaults(defineProps<Props>(), { username: '', profileUrl: '' })

defineEmits(['toggleAuthMethod'])
</script>

<template>
  <UCard variant="flat" class="rounded-md bg-elevated" :ui="{ body: '!p-2' }">
    <div class="flex items-center justify-between">
      <p v-if="!isConnected" class="text-muted text-sm">
        {{ emptyText }}
      </p>
      <div v-else class="flex items-center gap-1.5">
        <UIcon :name="icon" class="size-5" />
        <p class="font-bold text-sm">{{ accountType }}:</p>
        <NuxtLink
          v-if="profileUrl"
          :to="profileUrl"
          :external="true"
          target="_blank"
          class="text-highlighted font-normal text-sm"
        >
          {{ username }}
        </NuxtLink>
        <span v-else class="text-highlighted font-normal text-sm">
          {{ username }}
        </span>
      </div>
      <UButton
        :icon="isConnected ? 'i-lucide-unplug' : icon"
        class="font-normal"
        color="neutral"
        variant="outline"
        @click="$emit('toggleAuthMethod')"
      >
        {{ !isConnected ? $t('connect') : $t('disconnect') }}
      </UButton>
    </div>
  </UCard>
</template>
