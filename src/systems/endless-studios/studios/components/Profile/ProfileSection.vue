<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    emptyText?: string | undefined
    isEmpty?: boolean
  }>(),
  {
    emptyText: undefined,
    isEmpty: false,
  },
)
</script>

<template>
  <section class="flex flex-col gap-6">
    <h3 class="font-bold text-muted text-lg">{{ title }}</h3>
    <slot v-if="isEmpty" name="empty">
      <UCard variant="soft">
        <p class="py-6 text-sm font-medium text-center">
          {{ emptyText ?? $t('nothing_to_see_here_yet') }}
        </p>
      </UCard>
    </slot>
    <slot v-else />
  </section>
</template>
