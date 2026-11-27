<script setup lang="ts">
import fallbackImage from '~/assets/images/fallback-bg.svg'
import type { Certificate } from './types'

const { certificate } = defineProps<{
  certificate: Certificate
}>()
</script>

<template>
  <UCard variant="soft">
    <img
      :src="certificate.program.image_url || fallbackImage"
      :alt="certificate.program.name"
      class="w-full h-48 object-cover rounded-lg mb-6"
    />

    <div class="flex flex-col gap-2 text-center">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-muted">
          {{ $t('program_certificate') }}
        </p>

        <h3 class="text-base font-semibold">
          {{ certificate.program.name }}
        </h3>
      </div>

      <p class="text-xs text-toned">
        {{
          $t('achieved_on', {
            date: $dayjs(certificate.created_at).format('MMM D, YYYY'),
          })
        }}
      </p>
    </div>
  </UCard>
</template>
