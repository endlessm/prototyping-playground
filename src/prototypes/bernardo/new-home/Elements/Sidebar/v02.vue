<!-- @studio-id d43ky6j177ebfm2m -->
<!--
  Sidebar: v01 with a way back that shows. When the card is collapsed, a small tab with the collapse icon springs out
  from behind it, beside the logo, and opens it again. It is the guest's: Log in and Sign up where the account was.
-->
<script setup lang="ts">
import StudioTopBar from '~/components/App/StudioTopBar.vue'
import { sidebarLooks } from '../../_home/picked'
import PlayfulSidebar from '../../_shell/PlayfulSidebar.vue'
</script>

<script lang="ts">
import { notificationQueries } from '../../_shell/notifications'

export const system = {
  user: sidebarLooks.d43ky6j177ebfm2m.user,
  shell: false,
  sample: { queries: notificationQueries },
}
</script>

<template>
  <main class="stage flex min-h-screen bg-slate-50">
    <PlayfulSidebar :peek="sidebarLooks.d43ky6j177ebfm2m.peek" />
    <div class="min-w-0 flex-1"><StudioTopBar /></div>
  </main>
</template>

<style scoped>
/* The page's black for links and focus, as in Soft Curves. */
.stage {
  --ui-secondary: var(--color-slate-900);
}
</style>
