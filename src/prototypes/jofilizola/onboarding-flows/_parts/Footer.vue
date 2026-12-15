<script setup lang="ts">
import { usePrototypeArtifactHref } from '#studio/prototype'
import logo from '~/assets/images/logo-endless-studios-orange.svg'

// Proposed footer (Joana, 15 Dec 2026: "improve the footer", with a Safety and privacy link for parents and
// educators). It replaces the app's StudioFooter in this prototype's frame. Dark like the app's, but warm (stone-950,
// not midnight), with the Endless Studios logo kept. Joana found it cluttered, so it's two rows: the logo and six
// links, then the legal line (Safety and privacy first, with its shield) and the language. Help center and contact
// are the app's real addresses. The .warm class below turns the semantic colours dark, so Nuxt UI parts inside follow.
const href = usePrototypeArtifactHref()
const YEAR = new Date().getFullYear()
type L = { label: string; view?: string; url?: string }
const NAV: L[] = [
  { label: 'Play', view: 'Games' },
  { label: 'Lessons', view: 'Lessons' },
  { label: 'Make', view: 'Make' },
  { label: 'Contribute', view: 'Collaborate' },
  { label: 'Help center', url: 'https://endlessstudios.notion.site/Endless-Studios-Platform-Support-b6f491acb5e4448aa312e5c13de82bd3' },
  { label: 'Contact us', url: 'mailto:help@endlessstudios.com' },
]
const LEGAL: L[] = [
  { label: 'Safety and privacy', view: 'Safety' },
  { label: 'Terms of Use', url: 'https://about.endlessstudios.com/terms' },
  { label: 'Privacy Policy', url: 'https://about.endlessstudios.com/privacy' },
  { label: 'Code of conduct', url: 'https://github.com/Endless-Access-Community/.github/blob/main/CODE_OF_CONDUCT.md' },
]
const to = (l: L) => (l.view ? { to: href(l.view) } : { href: l.url, target: l.url!.startsWith('http') ? '_blank' : undefined })
const LINK = 'text-sm text-muted no-underline transition-colors hover:text-highlighted'
</script>

<template>
  <footer class="warm">
    <UContainer class="flex flex-col gap-8 py-10">
      <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <a href="https://www.endlessstudios.com" target="_blank" rel="noopener" class="self-start" aria-label="Endless Studios">
          <img :src="logo" alt="Endless Studios" class="h-9 w-auto" />
        </a>
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-6 gap-y-2">
            <li v-for="l in NAV" :key="l.label"><ULink v-bind="to(l)" :class="LINK">{{ l.label }}</ULink></li>
          </ul>
        </nav>
      </div>
      <div class="flex flex-col gap-4 border-t border-default pt-6 md:flex-row md:items-center md:justify-between">
        <ul class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <li>
            <ULink :to="href('Safety')" class="inline-flex items-center gap-1.5 text-sm font-medium text-highlighted no-underline hover:text-primary">
              <UIcon name="i-lucide-shield-check" class="size-4 text-primary" />Safety and privacy
            </ULink>
          </li>
          <li v-for="l in LEGAL.slice(1)" :key="l.label"><ULink v-bind="to(l)" :class="LINK">{{ l.label }}</ULink></li>
          <li class="text-sm text-dimmed">© {{ YEAR }} Endless Studios</li>
        </ul>
        <div class="flex gap-1" role="group" aria-label="Language">
          <UButton size="xs" color="neutral" variant="soft" label="English" aria-pressed="true" />
          <UButton size="xs" color="neutral" variant="ghost" label="Español" aria-pressed="false" />
        </div>
      </div>
    </UContainer>
  </footer>
</template>

<style scoped>
/* Warm dark: the semantic colours on stone's dark end, so text, borders, the separator and buttons inside follow. */
.warm {
  --ui-bg: var(--color-stone-950);
  --ui-bg-muted: var(--color-stone-900);
  --ui-bg-elevated: color-mix(in oklab, var(--color-stone-800) 70%, var(--color-stone-900));
  --ui-bg-accented: var(--color-stone-800);
  --ui-border: var(--color-stone-800);
  --ui-border-muted: var(--color-stone-800);
  --ui-border-accented: var(--color-stone-700);
  --ui-text: var(--color-stone-200);
  --ui-text-dimmed: var(--color-stone-500);
  --ui-text-muted: var(--color-stone-400);
  --ui-text-toned: var(--color-stone-300);
  --ui-text-highlighted: var(--color-stone-50);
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
  --ui-bg-inverted: var(--color-stone-50);
  --ui-text-inverted: var(--color-stone-950);
  background-color: var(--ui-bg);
  color: var(--ui-text);
}
</style>
