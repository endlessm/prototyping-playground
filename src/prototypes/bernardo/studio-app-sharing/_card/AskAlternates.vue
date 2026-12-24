<script setup lang="ts">
import { ref } from 'vue'

// Like writing a comment, on the part you picked: what the alternates should try. Claude makes three.
const props = defineProps<{ label: string; text?: string }>()
const emit = defineEmits<{ make: [text: string]; cancel: [] }>()
const draft = ref(props.text ?? '')
</script>

<template>
  <div class="flex w-80 flex-col gap-3 rounded-xl border border-default bg-default p-3 shadow-lg">
    <span class="flex items-center justify-between gap-2">
      <span class="flex items-center gap-2 text-sm font-semibold text-highlighted">
        <UIcon name="i-lucide-layers" class="size-4 text-secondary" />
        Alternates of {{ label }}
      </span>
      <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" aria-label="Cancel alternates" @click="emit('cancel')" />
    </span>
    <UTextarea v-model="draft" placeholder="What should they try?" :rows="2" autoresize aria-label="What should they try?" class="w-full" />
    <UButton icon="i-lucide-send" aria-label="Send" class="self-end" @click="emit('make', draft)" />
  </div>
</template>
