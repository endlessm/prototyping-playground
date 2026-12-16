<script setup lang="ts">
import banner from './art/threadbare_banner_1.png'
import logo from './art/logo-endless.svg'

// The account service's page frame (views/partials/interaction.hbs): the Threadbare banner on the left from lg, and on
// the right the logo, the English and Español switch, and the step's content centred in the remaining height.
const { locale } = useI18n()
</script>

<template>
  <div class="grid min-h-screen grid-cols-1 gap-6 bg-default p-4 px-7 lg:h-dvh lg:grid-cols-2">
    <section class="min-h-0 max-lg:hidden">
      <img :src="banner" alt="" class="size-full rounded-xl object-cover" />
    </section>
    <div class="flex min-h-0 flex-col">
      <div class="mx-auto flex w-full shrink-0 items-center justify-between px-3 py-3 sm:py-5">
        <img :src="logo" alt="Endless Studios" class="w-10" />
        <div class="flex items-center gap-2">
          <UButton
            variant="link"
            color="neutral"
            size="sm"
            label="English"
            @click="locale = 'en'"
            :class="locale === 'es' ? 'text-muted' : 'text-highlighted'"
          />
          <UButton
            variant="link"
            color="neutral"
            size="sm"
            label="Español"
            @click="locale = 'es'"
            :class="locale === 'es' ? 'text-highlighted' : 'text-muted'"
          />
        </div>
      </div>
      <div class="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        <div class="flex min-h-full flex-col justify-center py-4">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
