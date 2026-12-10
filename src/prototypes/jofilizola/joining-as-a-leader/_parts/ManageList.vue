<script setup lang="ts">
import { computed } from 'vue'
import { DASH, ROLE_NAME, type ManagedItem } from './copy'

// "What you manage": every cohort, program, institution and game the person leads, each with their role there.
// Each row is one link, as the app's NotificationTile is.
defineProps<{ items: ManagedItem[] }>()
const { locale } = useI18n()
const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))
</script>

<template>
  <section v-if="items.length" aria-labelledby="what-you-manage">
    <h2 id="what-you-manage" class="mb-3 text-xs font-semibold text-muted uppercase">{{ DASH.manage[lang] }}</h2>
    <UCard :ui="{ body: 'p-0 sm:p-0' }">
      <ul class="divide-y divide-default">
        <li v-for="item in items" :key="item.role">
          <NuxtLink
            to="/leader/"
            class="flex items-center gap-3 px-4 py-3 no-underline hover:bg-elevated/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
          >
            <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-elevated text-muted">
              <UIcon :name="item.icon" class="size-5" />
            </span>
            <span class="flex min-w-0 flex-1 flex-col">
              <span class="truncate text-sm font-semibold text-highlighted">{{ item.name }}</span>
              <span class="text-xs text-pretty text-muted">{{ item.kind[lang] }} · {{ item.meta[lang] }}</span>
            </span>
            <UBadge color="secondary" variant="soft" :label="ROLE_NAME[item.role][lang]" class="shrink-0" />
            <UIcon name="i-lucide-chevron-right" class="size-4 shrink-0 text-dimmed" :aria-label="DASH.open[lang]" />
          </NuxtLink>
        </li>
      </ul>
    </UCard>
  </section>
</template>
