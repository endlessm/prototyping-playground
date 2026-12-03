<script setup lang="ts">
import DOMPurify from 'dompurify'
import { marked } from 'marked'

const { content } = defineProps<{
  content: string
}>()

const sanitizedHtml = computed(() => {
  return DOMPurify.sanitize(
    marked.parse(content, { async: false, gfm: true }) as string,
  )
})
</script>

<template>
  <div
    class="prose min-w-0 overflow-hidden max-w-none wrap-break-word hyphens-auto"
    v-html="sanitizedHtml"
  />
</template>
