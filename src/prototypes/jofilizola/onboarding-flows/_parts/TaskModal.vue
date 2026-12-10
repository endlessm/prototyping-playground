<script setup lang="ts">
import { ref } from 'vue'
import explore from './art/explore-threadbare.png'

// The first task, small on purpose: it's the first win and must never be blocked (not by consent either). It goes
// to the cohort feed, where peers see it, like it and comment.
const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ restricted: boolean }>()
const emit = defineEmits<{ submit: [text: string] }>()
const text = ref('I loved chasing the sheep into the pen. I’d change the mill so the sheep hide behind it!')
const attached = ref(true)
function submit() {
  emit('submit', text.value)
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="Session 1 · Play the first StoryQuest" :description="props.restricted ? 'Your class sees what you post here.' : 'Your cohort sees what you post here.'" :ui="{ footer: 'justify-end' }">
    <template #body>
      <div class="flex flex-col gap-4">
        <p class="text-sm text-default">Play the first StoryQuest in Threadbare. Share a screenshot and one thing you loved, or one thing you’d change.</p>
        <div v-if="attached" class="relative overflow-hidden rounded-md border border-default">
          <img :src="explore" alt="Screenshot of the sheep pen in Threadbare" class="h-40 w-full object-cover [image-rendering:pixelated]" />
          <UButton size="xs" color="neutral" variant="outline" icon="i-lucide-x" aria-label="Remove screenshot" class="absolute end-2 top-2" @click="attached = false" />
        </div>
        <UButton v-else color="neutral" variant="outline" icon="i-lucide-image-plus" label="Add a screenshot" class="self-start" @click="attached = true" />
        <UFormField label="What you loved, or would change"><UTextarea v-model="text" :rows="3" class="w-full" /></UFormField>
      </div>
    </template>
    <template #footer>
      <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="open = false" />
      <UButton :label="props.restricted ? 'Post to my class' : 'Post to the cohort feed'" @click="submit" />
    </template>
  </UModal>
</template>
