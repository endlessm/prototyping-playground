<script setup lang="ts">
import { T, type Lang } from './copy'

// A prototype marker, not part of the design: what it sits next to is an open product question.
defineProps<{ lang: Lang }>()
</script>

<template>
  <span class="inline-flex items-center gap-1 rounded-md border border-dashed border-accented px-1.5 py-0.5 text-xs font-medium text-muted">
    <UIcon name="i-lucide-flask-conical" class="size-3" />{{ T.openQuestion[lang] }}
  </span>
</template>
