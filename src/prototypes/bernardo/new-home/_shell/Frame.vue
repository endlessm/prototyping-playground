<script setup lang="ts">
import StudioFooter from '~/components/App/StudioFooter.vue'
import StudioTopBar from '~/components/App/StudioTopBar.vue'
import PlayfulSidebar from './PlayfulSidebar.vue'
import Sidebar from './Sidebar.vue'

// The app's page frame, laid out as the system's AppShell does, with the proposed sidebar in place of the app's.
// The top bar (small screens only) and the footer are the app's own. Views that use it set `shell: false`.
// `stone` carries the sidebar's neutrals over the whole page.
// `floating` lifts the sidebar off the edges as a card, on the page's official background, slate-50, and in the app's
// slate neutrals. The footer runs under it, and `--sidebar-room` tells a page how far the sidebar reaches.
// `clay` gives the sidebar its clay icons.
// `playful` is the floating clay sidebar that opens and closes on a spring; with `peek`, a tab shows from behind it when
// it is closed. `--room-move` is how the page moves beside
// a floating sidebar.
defineProps<{ stone?: boolean; floating?: boolean; clay?: boolean; playful?: boolean; peek?: boolean }>()
</script>

<template>
  <main class="flex flex-col" :class="{ stone, 'floating bg-slate-50': floating, playful }">
    <div class="flex">
      <PlayfulSidebar v-if="playful" :peek="peek" />
      <div v-else class="contents" :class="{ stone: !floating }"><Sidebar :floating="floating" :clay="clay" /></div>
      <section class="relative flex min-h-screen w-full min-w-0 flex-row">
        <section id="layout-main-content" class="relative flex min-h-screen w-full flex-col">
          <StudioTopBar />
          <section class="flex flex-1 flex-col transition-all">
            <div class="flex-1">
              <slot />
            </div>
            <StudioFooter />
          </section>
        </section>
      </section>
    </div>
  </main>
</template>

<style scoped>
/* The sidebar was drawn on stone neutrals; the page around it keeps the app's slate. */
.stone {
  --ui-color-neutral-50: var(--color-stone-50);
  --ui-color-neutral-100: var(--color-stone-100);
  --ui-color-neutral-200: var(--color-stone-200);
  --ui-color-neutral-300: var(--color-stone-300);
  --ui-color-neutral-400: var(--color-stone-400);
  --ui-color-neutral-500: var(--color-stone-500);
  --ui-color-neutral-600: var(--color-stone-600);
  --ui-color-neutral-700: var(--color-stone-700);
  --ui-color-neutral-800: var(--color-stone-800);
  --ui-color-neutral-900: var(--color-stone-900);
  --ui-color-neutral-950: var(--color-stone-950);
  --ui-bg-muted: var(--color-stone-50);
  --ui-bg-elevated: var(--color-stone-100);
  --ui-bg-accented: var(--color-stone-200);
  --ui-bg-inverted: var(--color-stone-900);
  --ui-border: var(--color-stone-200);
  --ui-border-muted: var(--color-stone-200);
  --ui-border-accented: var(--color-stone-300);
  --ui-border-inverted: var(--color-stone-900);
  --ui-text: var(--color-stone-800);
  --ui-text-dimmed: var(--color-stone-500);
  --ui-text-muted: var(--color-stone-600);
  --ui-text-toned: var(--color-stone-700);
  --ui-text-highlighted: var(--color-stone-950);
}

/* The sidebar's width with the 24px at its left. The same as its own widths in Sidebar.vue. */
.floating {
  --sidebar-room: 0px;
  --room-move: 0.2s ease-out;
}

/* As long as the card's spring takes to arrive, without its bounce: a whole page that overshoots is hard to read. */
.playful {
  --room-move: 0.36s cubic-bezier(0.32, 0.72, 0, 1);
}

@media (min-width: 64rem) {
  .floating {
    --sidebar-room: 248px;
  }

  .floating:has([data-slot='root'][data-variant='floating'][data-state='collapsed']) {
    --sidebar-room: 92px;
  }

  .floating :deep(footer) {
    margin-inline-start: calc(-1 * var(--sidebar-room));
    padding-inline-start: var(--sidebar-room);
    transition:
      margin var(--room-move),
      padding var(--room-move);
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating :deep(footer) {
    transition: none;
  }
}
</style>
