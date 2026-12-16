<script setup lang="ts">
import Footer from './Footer.vue'
import StudioTopBar from '~/components/App/StudioTopBar.vue'
import Sidebar from './Sidebar.vue'

// The app's page frame, as the system's AppShell lays it out (StudioLayout inside layouts/new.vue), with the app's own
// top bar, unchanged; the footer is a Proposed copy (Footer.vue) with Safety and privacy. The sidebar is a Proposed copy of StudioSidebar whose links
// reach this prototype's views and whose sections follow the new home (Programs, not My Programs; Make; Contribute).
// Proposed (Joana, 15 Dec 2026): the neutrals are stone instead of slate, so every page is warmer. The style below
// swaps the neutral scale the app's semantic colours (bg, border, text) are built on, for this prototype only.
</script>

<style scoped>
/* Stone neutrals on this frame: the neutral scale, and the light-mode semantic colours built on it (Nuxt UI's and the
   system's formulas). Dialogs and popovers render outside the frame, so they keep the app's slate. */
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
  color: var(--ui-text);
  /* The app paints the page slate-50 on <body>; the frame covers it in stone. */
  background-color: var(--color-stone-50);
}
</style>

<template>
  <main class="stone flex flex-col">
    <div class="flex">
      <Sidebar />
      <section class="relative flex min-h-screen w-full min-w-0 flex-row">
        <section id="layout-main-content" class="relative flex min-h-screen w-full flex-col">
          <StudioTopBar />
          <section class="flex flex-1 flex-col transition-all">
            <div class="flex-1">
              <slot />
            </div>
            <Footer />
          </section>
        </section>
      </section>
    </div>
  </main>
</template>
