<script setup lang="ts">
// The picture card for tools and games: the Clean look Joana picked (15 Dec 2026) over a dark and a side-by-side
// option. No dark overlay on the picture. It borrows what makes the Earn bounty cards feel sharp: a hairline ring,
// the picture inset with its own rounded corners, tight type, chips, and a footer line under a hairline.
// The parent wraps it in its link and gives that link the `group` class.
defineProps<{
  art: string
  pixel?: boolean
  mark?: string
  /** A product logo shown on a light chip over the picture (Godot's, Threadbare's). */
  logo?: string
  icon?: string
  kind?: string
  title: string
  body?: string
  by?: string
  tags?: string[]
  badge?: string
  cta: string
  external?: boolean
}>()
</script>

<template>
  <div class="flex h-full flex-col gap-1 rounded-2xl bg-default p-2 ring-1 ring-default transition-shadow duration-150 ease-out group-hover:shadow-md group-hover:ring-accented motion-reduce:transition-none">
    <div class="relative aspect-[16/8] flex-none overflow-hidden rounded-xl bg-elevated">
      <img :src="art" alt="" class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" :class="pixel ? 'object-bottom [image-rendering:pixelated]' : ''" />
      <span v-if="logo" class="absolute start-3 top-3 flex h-12 items-center rounded-lg bg-default/90 px-3 ring-1 ring-default backdrop-blur-sm">
        <img :src="logo" alt="" class="h-9 w-auto" />
      </span>
    </div>
    <div class="flex min-w-0 flex-1 flex-col gap-2 px-3 pt-3 pb-2">
      <div v-if="kind || mark || icon || badge" class="flex flex-wrap items-center gap-2">
        <span v-if="mark || icon" class="flex size-6 items-center justify-center rounded-md bg-elevated ring-1 ring-default">
          <img v-if="mark" :src="mark" alt="" class="size-4" />
          <UIcon v-else :name="icon!" class="size-3.5 text-primary" />
        </span>
        <span v-if="kind" class="text-sm font-medium text-muted">{{ kind }}</span>
        <span v-if="badge" class="rounded-md bg-warning/10 px-1.5 py-0.5 text-xs font-medium text-warning">{{ badge }}</span>
      </div>
      <span class="font-heading text-base font-semibold text-highlighted">{{ title }}</span>
      <span v-if="body" class="text-sm text-muted">{{ body }}</span>
      <span v-if="by" class="text-xs text-dimmed">by {{ by }}</span>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-default pt-3">
        <span class="flex flex-wrap gap-1">
          <span v-for="t in tags" :key="t" class="rounded-md bg-elevated px-1.5 py-0.5 text-xs whitespace-nowrap text-toned">{{ t }}</span>
        </span>
        <span class="flex flex-none items-center gap-1.5 text-sm font-semibold text-highlighted">
          {{ cta }}<UIcon :name="external ? 'i-lucide-external-link' : 'i-lucide-arrow-right'" class="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </span>
      </div>
    </div>
  </div>
</template>
