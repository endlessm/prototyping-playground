<!-- @studio-id 70q75rsv89srcdrj -->
<!-- Later edits: the button counts what isn't shared yet; sharing them is another review request, and the same link shows them once approved. As on the first share, the summary is written for colleagues and a note is optional. -->
<script setup lang="ts">
import { ref } from 'vue'
import AppWindow from '../_hifi/AppWindow.vue'
import ChangeMark from '../_hifi/ChangeMark.vue'
import LinkButton from '../_hifi/LinkButton.vue'

const noting = ref(false)
</script>

<template>
  <AppWindow share="changes" :changes="2" :marks="{ Home: 'edited', 'Join a cohort': 'edited' }">
    <template #popover>
      <div class="flex flex-col gap-1">
        <h2 class="font-heading text-base font-semibold text-highlighted">2 changes not shared</h2>
        <p class="text-sm text-muted">Shared as version 1 · Dec 9</p>
      </div>
      <ul class="divide-y divide-default rounded-lg border border-default">
        <li v-for="name in ['Home', 'Join a cohort']" :key="name" class="flex items-center gap-2 px-3 py-2 text-sm text-default">
          <UIcon name="i-lucide-app-window" class="size-4 text-muted" />
          {{ name }}
          <ChangeMark mark="edited" />
        </li>
      </ul>
      <UFormField v-if="noting" label="Note for colleagues" help="What changed is summarized for you.">
        <UTextarea placeholder="Anything to look at first, open questions…" :rows="3" autofocus class="w-full" />
      </UFormField>
      <p class="text-sm text-muted">Goes for review like the first time. The link shows version 2 once it's approved.</p>
      <div class="flex items-center justify-end gap-2">
        <UButton
          v-if="!noting"
          icon="i-lucide-message-square-plus"
          label="Add a note"
          color="neutral"
          variant="ghost"
          class="me-auto"
          @click="noting = true"
        />
        <LinkButton to="Hi-Fi/6 Colleague makes a version" icon="i-lucide-send">Share update</LinkButton>
      </div>
    </template>
  </AppWindow>
</template>
