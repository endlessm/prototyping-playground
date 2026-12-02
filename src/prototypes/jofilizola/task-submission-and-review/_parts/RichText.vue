<script setup lang="ts">
import { computed } from 'vue'
import { splitLinks } from './data'

// Messages keep their line breaks and their links stay clickable: today both are lost (studio#594). Links take the secondary colour, as prose links do.
const props = defineProps<{ text: string }>()
const parts = computed(() => splitLinks(props.text))
</script>

<template>
  <p class="text-sm leading-relaxed break-words whitespace-pre-line text-default">
    <template v-for="(p, i) in parts" :key="i">
      <a v-if="p.href" :href="p.href" target="_blank" rel="noopener" class="font-medium text-secondary underline underline-offset-2">{{ p.text }}</a>
      <template v-else>{{ p.text }}</template>
    </template>
  </p>
</template>
