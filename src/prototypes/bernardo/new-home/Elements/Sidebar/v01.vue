<!-- @studio-id xw421zdmq6wyq2jz -->
<!--
  The home's sidebar alone, to iterate on: Soft Curves v07's floating clay sidebar, which opens and closes on a spring,
  on the page's official background, slate-50. On small screens the app's top bar opens it, as in the page.
-->
<script setup lang="ts">
import StudioTopBar from '~/components/App/StudioTopBar.vue'
import { sidebarLooks } from '../../_home/picked'
import PlayfulSidebar from '../../_shell/PlayfulSidebar.vue'
</script>

<script lang="ts">
import { notificationQueries } from '../../_shell/notifications'

export const system = {
  user: sidebarLooks.xw421zdmq6wyq2jz.user,
  shell: false,
  sample: { queries: notificationQueries },
}
</script>

<template>
  <main class="stage flex min-h-screen bg-slate-50">
    <PlayfulSidebar :peek="sidebarLooks.xw421zdmq6wyq2jz.peek" />
    <div class="min-w-0 flex-1"><StudioTopBar /></div>
  </main>
</template>

<style scoped>
/* The page's black for links and focus, as in Soft Curves. */
.stage {
  --ui-secondary: var(--color-slate-900);
}
</style>
