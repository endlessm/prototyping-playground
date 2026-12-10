<script setup lang="ts">
import { EVENT, MSG, T, dayLabel, type Lang } from './copy'
import StatusBadge from './StatusBadge.vue'
import { updateStatus, type Update } from './useSharing'

// The Updates tab's list, laid out as the platform draws it today (Task/Tabs/ProgressTab.vue): three columns, Type,
// Your notes and Status, newest first, each row on a dashed timeline with a dot, opening that update's details.
// Redrawn with Nuxt UI; two small additions: a New badge on unread feedback, and a feed icon on posted updates.
const props = defineProps<{ updates: Update[]; viewer: 'learner' | 'facilitator'; lang: Lang }>()
const emit = defineEmits<{ open: [id: number] }>()

const text = (u: Update) => u.text ?? (u.msg ? MSG[u.msg][props.lang] : '')
const unread = (u: Update) => props.viewer === 'learner' && u.replies.some((r) => r.unread)
</script>

<template>
  <div class="flex flex-col">
    <div class="mb-3 hidden grid-cols-[9rem_1fr_auto] gap-4 ps-6 pe-3 text-xs font-semibold tracking-wider text-muted uppercase sm:grid">
      <span>{{ T.typeCol[lang] }}</span>
      <span>{{ (viewer === 'learner' ? T.yourNotesCol : T.notesCol)[lang] }}</span>
      <span class="w-44 text-center">{{ T.statusCol[lang] }}</span>
    </div>
    <ol class="ms-1.5 border-s-2 border-dashed border-default">
      <li v-for="u in updates" :key="u.id" class="relative">
        <span class="absolute -start-[7px] top-6 size-3 rounded-full border-2 border-default bg-default" aria-hidden="true" />
        <button
          type="button"
          class="grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 border-b border-default py-4 ps-4 pe-3 text-start hover:bg-elevated/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary sm:grid-cols-[9rem_1fr_auto]"
          :aria-label="`${T.openUpdate[lang]}: ${EVENT[u.kind][lang]}, ${dayLabel(u.day, lang)}`"
          @click="emit('open', u.id)"
        >
          <span class="flex flex-col">
            <span class="text-sm font-semibold text-highlighted">{{ EVENT[u.kind][lang] }}</span>
            <span class="text-xs text-muted">{{ dayLabel(u.day, lang) }}</span>
          </span>
          <span class="col-span-2 row-start-2 flex min-w-0 items-center gap-3 sm:col-span-1 sm:row-start-auto sm:pt-0.5">
            <span class="min-w-0 flex-1 truncate text-sm text-default">{{ text(u) }}</span>
            <span v-if="u.file" class="flex flex-none items-center gap-1 text-xs text-muted">
              <UIcon name="i-lucide-paperclip" class="size-4" aria-hidden="true" /><span class="sr-only">{{ T.files[lang](1) }}</span>1
            </span>
            <UIcon v-if="u.posted" name="i-lucide-users" class="size-4 flex-none text-secondary" :aria-label="T.onFeedShort[lang]" />
          </span>
          <span class="flex w-44 flex-wrap items-center justify-end gap-1 sm:justify-center">
            <StatusBadge :status="updateStatus(u)" :lang="lang" />
            <UBadge v-if="unread(u)" color="info" variant="solid" size="sm" :label="T.newBadge[lang]" />
          </span>
        </button>
      </li>
    </ol>
  </div>
</template>
