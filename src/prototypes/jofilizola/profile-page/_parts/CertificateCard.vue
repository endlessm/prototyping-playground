<script setup lang="ts">
import asuLogo from './art/asu-logo.png'
import fallbackBg from './art/fallback-bg.png'
import withDistinction from './art/with-distinction.png'
import type { ProgramCert } from './data'

// The program certificate card from the Figma Components page ("Credential", 4908:5694): the program's image (or the
// fallback background), the With Distinction ribbon on its corner, the ASU logo when ASU issued it, then the program
// and date. Figma's note: the ASU logo depends on whether ASU issued the certificate.
defineProps<{ cert: ProgramCert }>()
</script>

<template>
  <UCard variant="soft" class="relative" :ui="{ body: 'flex flex-col gap-6 p-6 sm:p-6' }">
    <div class="relative h-[175px] overflow-hidden rounded-xl">
      <img :src="cert.image ?? fallbackBg" alt="" class="size-full object-cover" />
      <span v-if="cert.asu" class="absolute end-2.5 top-2.5 flex h-[33px] w-[61px] items-center justify-center rounded-md bg-default"><img :src="asuLogo" alt="ASU" class="h-[25px] w-[45px] object-contain" /></span>
    </div>
    <img :src="withDistinction" alt="" class="absolute start-9 top-5 h-12 w-[45px]" />
    <div class="flex flex-col items-center gap-2 text-center">
      <div class="flex flex-col">
        <span class="text-xs font-medium text-toned">{{ cert.kind === 'Facilitator path' ? 'Facilitator path' : 'Program' }}</span>
        <span class="text-base font-semibold text-highlighted">{{ cert.program.replace(/ facilitator path$/, '') }}</span>
      </div>
      <span class="text-xs text-toned">Achieved in {{ cert.date }}</span>
    </div>
  </UCard>
</template>
