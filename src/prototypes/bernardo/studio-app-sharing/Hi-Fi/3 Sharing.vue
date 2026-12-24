<!-- @studio-id f9p8b55pjv44hs89 -->
<!-- While it goes out: three plain steps, a time estimate, and the person keeps working. Sharing opens a review request on GitHub, and Railway builds a preview of it. -->
<script setup lang="ts">
import AppWindow from '../_hifi/AppWindow.vue'
import LinkButton from '../_hifi/LinkButton.vue'
</script>

<template>
  <AppWindow share="busy">
    <template #popover>
      <div class="flex flex-col gap-1">
        <h2 class="font-heading text-base font-semibold text-highlighted">Sharing Program discovery</h2>
        <p class="text-sm text-muted">About 3 minutes. You can keep working.</p>
      </div>
      <UProgress :model-value="72" size="sm" />
      <ul class="flex flex-col gap-2.5 text-sm text-default">
        <li class="flex items-center gap-2"><UIcon name="i-lucide-circle-check" class="size-5 text-success" /> Saved your changes</li>
        <li class="flex items-center gap-2"><UIcon name="i-lucide-circle-check" class="size-5 text-success" /> Sent for review</li>
        <li class="flex items-center gap-2">
          <UIcon name="i-lucide-loader-circle" class="size-5 animate-spin text-primary motion-reduce:animate-none" /> Making a preview link
        </li>
      </ul>
      <div class="flex justify-end">
        <LinkButton to="Hi-Fi/4 Shared" color="neutral" variant="ghost" trailing-icon="i-lucide-arrow-right">Next</LinkButton>
      </div>
    </template>
  </AppWindow>
</template>
