<script setup lang="ts">
import defaultBg from '~/assets/images/default-bg.png'

const props = defineProps<{
  name: string
  imageUrl: string | null
  thumbnailImageUrl: string | null
  tag: string
  shortDescription: string
  slug: string
}>()

const imageUrl = computed(
  () => props.imageUrl || props.thumbnailImageUrl || defaultBg,
)
</script>

<template>
  <UCard variant="soft" class="h-full">
    <img
      :src="imageUrl"
      class="w-full h-48 object-cover rounded-lg mb-6"
      loading="lazy"
      :alt="name"
    />
    <UBadge color="primary" size="sm">
      {{ tag ? $t(tag) : '' }}
    </UBadge>
    <h3 class="text-base font-bold text-highlighted">
      {{ name }}
    </h3>
    <p
      class="text-xs text-toned line-clamp-3 text-ellipsis wrap-break-word hyphens-auto mt-2"
      :title="shortDescription"
    >
      {{ shortDescription }}
    </p>
  </UCard>
</template>
