<!-- @studio-id q1xr0kzc26ewn9m0 -->
<!-- Done, in two stages. Sharing opens a review request (a pull request on GitHub) and the permanent link only works once it's approved and merged, when Railway deploys main. Until then a preview link (Railway's PR environment, one per request) lets colleagues open it right away. Proposal: needs PR environments turned on in Railway. -->
<script setup lang="ts">
import AppWindow from '../_hifi/AppWindow.vue'
import LinkButton from '../_hifi/LinkButton.vue'
</script>

<template>
  <AppWindow share="shared" :toast="{ title: 'Preview link copied' }">
    <template #popover>
      <div class="flex items-start gap-2.5">
        <UIcon name="i-lucide-circle-check" class="mt-0.5 size-5 shrink-0 text-success" />
        <div class="flex flex-col gap-1">
          <h2 class="font-heading text-base font-semibold text-highlighted">Program discovery is sent for review</h2>
          <p class="text-sm text-muted">Version 1 · just now</p>
        </div>
      </div>
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-3 rounded-lg border border-default px-3 py-2.5">
          <UIcon name="i-lucide-git-pull-request" class="size-5 shrink-0 text-toned" />
          <span class="flex min-w-0 flex-1 flex-col">
            <span class="text-sm font-medium text-highlighted">Review request #128</span>
            <span class="text-xs text-muted">Waiting for approval</span>
          </span>
          <UButton label="Open on GitHub" trailing-icon="i-lucide-external-link" color="neutral" variant="outline" size="sm" />
        </div>
        <div class="flex items-center gap-3 rounded-lg border border-default px-3 py-2.5">
          <UIcon name="i-lucide-eye" class="size-5 shrink-0 text-toned" />
          <span class="flex min-w-0 flex-1 flex-col">
            <span class="text-sm font-medium text-highlighted">Preview link</span>
            <span class="truncate text-xs text-muted">program-discovery-pr-128.up.railway.app</span>
          </span>
          <UButton label="Copy" icon="i-lucide-copy" size="sm" />
        </div>
        <div class="flex items-center gap-3 rounded-lg border border-default bg-elevated px-3 py-2.5">
          <UIcon name="i-lucide-clock" class="size-5 shrink-0 text-muted" />
          <span class="flex min-w-0 flex-1 flex-col">
            <span class="text-sm font-medium text-toned">Permanent link</span>
            <span class="text-xs text-muted">Works once the request is approved</span>
          </span>
        </div>
      </div>
      <UAlert
        icon="i-lucide-bell"
        color="neutral"
        variant="subtle"
        description="You'll get a notice when the permanent link works. It never changes after that."
      />
      <div class="flex justify-end">
        <LinkButton to="Hi-Fi/5 New changes" color="neutral" variant="outline">Done</LinkButton>
      </div>
    </template>
  </AppWindow>
</template>
