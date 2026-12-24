<!-- @studio-id tgcvhvzwsr3s687t -->
<!-- First share: what goes out and, only if wanted, a note for colleagues. The summary of what changed is written for them (it goes with the review request), so the note is for anything extra. No branch, commit or push words. -->
<script setup lang="ts">
import { ref } from 'vue'
import AppWindow from '../_hifi/AppWindow.vue'
import ChangeMark from '../_hifi/ChangeMark.vue'
import LinkButton from '../_hifi/LinkButton.vue'

const noting = ref(false)
const goes = [
  { label: '3 views', icon: 'i-lucide-app-window' },
  { label: '1 canvas', icon: 'i-lucide-pen-tool' },
  { label: '1 document', icon: 'i-lucide-file-text' },
]
</script>

<template>
  <AppWindow
    share="never"
    :marks="{ Home: 'new', 'Program details': 'new', 'Join a cohort': 'new', 'Flow.excalidraw': 'new', Brief: 'new' }"
  >
    <template #popover>
      <div class="flex flex-col gap-1">
        <h2 class="font-heading text-base font-semibold text-highlighted">Share Program discovery</h2>
        <p class="text-sm text-muted">Colleagues get a link that opens in any browser.</p>
      </div>
      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium text-highlighted">What goes out</span>
        <ul class="divide-y divide-default rounded-lg border border-default">
          <li v-for="item in goes" :key="item.label" class="flex items-center gap-2 px-3 py-2 text-sm text-default">
            <UIcon :name="item.icon" class="size-4 text-muted" />
            {{ item.label }}
            <ChangeMark mark="new" />
          </li>
        </ul>
      </div>
      <UFormField v-if="noting" label="Note for colleagues" help="What changed is summarized for you.">
        <UTextarea placeholder="Anything to look at first, open questions…" :rows="3" autofocus class="w-full" />
      </UFormField>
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
        <LinkButton to="Hi-Fi/1 Working" color="neutral" variant="outline">Cancel</LinkButton>
        <LinkButton to="Hi-Fi/3 Sharing" icon="i-lucide-send">Share</LinkButton>
      </div>
    </template>
  </AppWindow>
</template>
