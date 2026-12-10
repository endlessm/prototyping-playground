<script setup lang="ts">
import { ref } from 'vue'
import { MSG, SAMPLE, T, type Lang } from './copy'
import { addUpdate, useSharing, type Kind } from './useSharing'

// The learner's update form, in the same order as today's (Task/Tabs/ProgressForm.vue), where it replaces the
// Updates list: the text, files or links, then the buttons on the right. Redrawn with Nuxt UI. Two changes. The
// "Update type" select is gone: the button says what the update is, Share progress (work in progress, for feedback)
// or Submit for completion (the finished task). And one checkbox above the buttons, off until the learner turns it
// on, posts the update on the cohort's feed too; today every update is posted without asking.
const props = defineProps<{ lang: Lang; sample?: Kind; file?: boolean }>()
const emit = defineEmits<{ done: [] }>()

const s = useSharing()
const toast = useToast()

const body = ref(props.sample ? MSG[props.sample === 'final' ? 'final' : 'progress'][props.lang] : '')
const hasFile = ref(props.file ?? false)
const post = ref(false)
const bodyError = ref<string>()

function send(kind: Kind) {
  if (!body.value.trim()) {
    bodyError.value = T.writeSomething[props.lang]
    return
  }
  addUpdate(s, { kind, text: body.value.trim(), file: hasFile.value, posted: post.value })
  toast.add({
    title: (kind === 'final' ? T.submitted : T.progressShared)[props.lang],
    description: [kind === 'final' ? T.submittedNext[props.lang] : '', post.value ? T.postedToo[props.lang] : ''].filter(Boolean).join(' ') || undefined,
    color: 'success',
  })
  emit('done')
}
</script>

<template>
  <form class="flex flex-col gap-6" novalidate @submit.prevent="send('final')">
    <UFormField :label="T.yourUpdate[lang]" :error="bodyError" required>
      <UTextarea v-model="body" :placeholder="T.placeholder[lang]" :rows="5" autoresize class="w-full" @update:model-value="bodyError = undefined" />
    </UFormField>

    <UFormField :help="T.filesHint[lang]">
      <div class="flex flex-wrap items-center gap-2">
        <span v-if="hasFile" class="flex items-center gap-1.5 rounded-md border border-default bg-default py-1 ps-2 pe-1 text-sm text-default">
          <UIcon name="i-lucide-image" class="size-4 text-muted" />
          {{ SAMPLE.file }}
          <UButton icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :aria-label="T.removeFile[lang]" @click="hasFile = false" />
        </span>
        <UButton v-else icon="i-lucide-paperclip" color="neutral" variant="outline" size="sm" :label="T.addFile[lang]" @click="hasFile = true" />
      </div>
    </UFormField>

    <div class="flex flex-col gap-4">
      <UCheckbox v-model="post" :label="T.postToFeed[lang]" :description="T.postHint[lang]" />
      <p class="text-sm text-muted">{{ T.howToSend[lang] }}</p>
      <div class="flex flex-wrap items-center justify-end gap-2">
        <UButton color="neutral" variant="outline" :label="T.cancel[lang]" @click="emit('done')" />
        <UButton color="neutral" variant="outline" :label="T.shareProgress[lang]" @click="send('progress')" />
        <UButton type="submit" :label="T.submit[lang]" />
      </div>
    </div>
  </form>
</template>
