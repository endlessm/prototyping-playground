<!-- @studio-id 1qx8h4vep6x7ktjw -->
<!-- Ana, in Bernardo's prototype. His versions are view only to her; she never edits them. Her agent makes her own version of Home (v03, from the picked v02) and she shares it. Proposal beyond the view-versions branch: there only the owner and Admins make versions, and cards don't say who made them. -->
<script setup lang="ts">
import { ref } from 'vue'
import AppWindow from '../_hifi/AppWindow.vue'
import LinkButton from '../_hifi/LinkButton.vue'
import VersionsStrip from '../_hifi/VersionsStrip.vue'

const noting = ref(false)
</script>

<template>
  <AppWindow share="changes" :changes="1" version="v03">
    <template #strip>
      <VersionsStrip
        :next="{ name: 'v04', from: 'v02' }"
        :versions="[
          { name: 'v03', by: 'Ana', open: true, isNew: true },
          { name: 'v02', status: 'picked', by: 'Bernardo' },
          { name: 'v01', status: 'rejected', by: 'Bernardo' },
        ]"
      />
    </template>
    <template #popover>
      <div class="flex flex-col gap-1">
        <h2 class="font-heading text-base font-semibold text-highlighted">Share your version</h2>
        <p class="text-sm text-muted">Bernardo gets it in his updates.</p>
      </div>
      <ul class="rounded-lg border border-default">
        <li class="flex items-center gap-2 px-3 py-2 text-sm text-default">
          <UIcon name="i-lucide-app-window" class="size-4 text-muted" />
          Home · v03
          <UBadge label="New version" color="secondary" variant="soft" size="sm" class="ms-auto" />
        </li>
      </ul>
      <UFormField v-if="noting" label="Note for Bernardo" help="What changed is summarized for you.">
        <UTextarea placeholder="Why you tried it, what to look at…" :rows="3" autofocus class="w-full" />
      </UFormField>
      <UAlert icon="i-lucide-lock" color="neutral" variant="subtle" description="Bernardo's versions stay as they are." />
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
        <UButton label="Cancel" color="neutral" variant="outline" />
        <LinkButton to="Hi-Fi/7 Version from Ana" icon="i-lucide-send">Share</LinkButton>
      </div>
    </template>
  </AppWindow>
</template>
