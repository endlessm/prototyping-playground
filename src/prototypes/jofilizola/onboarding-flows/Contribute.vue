<!-- @studio-id vgx7hdh5et2f3n1d -->
<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Screen from './_parts/Screen.vue'
import { BOUNTIES, GITHUB_TASKS } from './_parts/data'
import { useOnboarding } from './_parts/useOnboarding'

// The contribution page, guest view: where the "contribute" card goes, so a guest browses the real work before
// committing. Bounties leave for the bounties site; Threadbare's GitHub tasks open the Contribute tab on its game
// page, where claiming one is the commitment that raises the wall (Flow 6). Proposed: needs a GitHub integration.
const href = usePrototypeArtifactHref()
const { s } = useOnboarding()
function toThreadbare() {
  s.gameId = 'threadbare'
  s.gameTab = 'contribute'
}
const CARD_LINK = 'group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
const CARD = 'h-full transition-colors duration-150 ease-out group-hover:bg-elevated/50 motion-reduce:transition-none'
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-10">
        <header class="flex flex-col gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-semibold text-muted uppercase">Contribute</span>
            <UBadge color="neutral" variant="outline" size="sm" label="Proposed" />
          </div>
          <h1 class="text-2xl text-highlighted md:text-4xl">Help make real games</h1>
          <p class="max-w-2xl text-lg text-muted">Paid bounties for finished work, and open tasks on Threadbare, the open-source game learners build together.</p>
        </header>

        <section class="flex flex-col gap-4" aria-labelledby="gh">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div class="flex flex-col gap-1">
              <h2 id="gh" class="text-xl text-highlighted">Threadbare tasks</h2>
              <p class="text-sm text-muted">Good first issues from GitHub. Art, sound, code and translation.</p>
            </div>
            <UButton :to="href('Game')" label="Open Threadbare" trailing-icon="i-lucide-arrow-right" class="no-underline" @click="toThreadbare" />
          </div>
          <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
            <PrototypeLink v-for="t in GITHUB_TASKS" :key="t.id" to="Game" :class="CARD_LINK" @click="toThreadbare">
              <UCard variant="bordered" :class="CARD" :ui="{ body: 'p-4 sm:p-4' }">
                <div class="flex flex-col gap-2">
                  <span class="flex items-center gap-2 text-xs text-muted"><UIcon name="i-lucide-github" class="size-4" />{{ t.repo }} · #{{ t.id }}</span>
                  <span class="text-sm font-medium text-highlighted">{{ t.title }}</span>
                  <span class="flex flex-wrap gap-1.5">
                    <UBadge v-for="l in t.labels" :key="l" :color="l === 'good first issue' ? 'secondary' : 'neutral'" variant="soft" size="sm" :label="l" />
                  </span>
                </div>
              </UCard>
            </PrototypeLink>
          </div>
        </section>

        <section class="flex flex-col gap-4" aria-labelledby="bounty">
          <div class="flex flex-col gap-1">
            <h2 id="bounty" class="text-xl text-highlighted">Bounties</h2>
            <p class="text-sm text-muted">Paid work for adults, on the Endless contributions site.</p>
          </div>
          <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
            <ULink v-for="b in BOUNTIES" :key="b.title" href="https://contributions.endlessstudios.com/" target="_blank" raw :class="CARD_LINK">
              <UCard variant="bordered" :class="CARD" :ui="{ body: 'p-4 sm:p-4' }">
                <div class="flex flex-col gap-1.5">
                  <span class="text-sm font-semibold text-secondary">{{ b.reward }}</span>
                  <span class="text-sm font-medium text-highlighted">{{ b.title }}</span>
                  <span class="text-xs text-muted">{{ b.body }}</span>
                  <span class="flex items-center gap-1 pt-1 text-xs text-muted"><UIcon name="i-lucide-external-link" class="size-3.5" />{{ b.left }}</span>
                </div>
              </UCard>
            </ULink>
          </div>
        </section>
      </div>
    </AppSimplePage>
  </Screen>
</template>
