<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import CatalogCard from './CatalogCard.vue'
import EducatorAccountModal from './EducatorAccountModal.vue'
import QuickFilters from './QuickFilters.vue'
import Tb from './Tb.vue'
import TeachPrompt from './TeachPrompt.vue'
import { cataloguePrograms, programArt, programs } from './programs'
import { useQuickFilters } from './useQuickFilters'

// Proposed: option D, an editorial guest Programs page, built from the Figma redesign "Programs — Guest" (65:5785),
// inside the app's frame (shell) and AppSimplePage. The catalogue keeps the Magnific filters, with the list's groups
// taken from the program guides. The Fellowship isn't in the redesign, so it's left out.
defineProps<{ aboutPath: string }>()

const teachOpen = ref(false)

const byId = (id: string) => programs.find((p) => p.id === id)!
const f = useQuickFilters(cataloguePrograms)
const shown = computed(() => f.visible.value)

const steps = [
  { n: '01', id: 'explore-threadbare', ask: 'New to game making?', meta: '13 independent sessions' },
  { n: '02', id: 'explore-godot', ask: 'Ready for a real engine?', meta: '10 sessions · Project' },
  { n: '03', id: 'core-threadbare', ask: 'Want to build with a team?', meta: '18 sessions · Intermediate' },
  { n: '04', id: 'more-threadbare', ask: 'Already built a StoryQuest?', meta: 'Game backlog · Advanced' },
].map((s) => ({ ...s, program: byId(s.id), art: programArt(byId(s.id)) }))

const eyebrow = 'text-xs font-semibold tracking-wide text-muted uppercase'
</script>

<template>
  <AppSimplePage>
    <div class="flex flex-col gap-12">
      <section class="flex flex-col items-start gap-6" aria-labelledby="d-hero">
        <span :class="eyebrow">{{ $t('programs') }}</span>
        <h1 id="d-hero" class="max-w-4xl text-4xl font-semibold text-highlighted md:text-5xl">
          Go from playing games <br class="hidden md:block" />to making them.
        </h1>
        <p class="max-w-2xl text-lg text-toned">Free programs in Godot and Endstar, with a team and an open-source world to build in. In English and Spanish, with ASU microcredentials.</p>
        <div class="flex flex-wrap items-center gap-3">
          <UButton size="xl" label="Find my starting point" to="#d-path" class="no-underline" />
          <UButton size="xl" color="neutral" variant="outline" label="I'm an educator" @click="teachOpen = true" />
        </div>
      </section>

      <section class="flex scroll-mt-6 flex-col gap-6" aria-labelledby="d-path">
        <div class="flex flex-col gap-2">
          <span :class="eyebrow">Your path</span>
          <h2 id="d-path" class="scroll-mt-6 text-3xl font-semibold text-highlighted">Start where you are</h2>
          <p class="max-w-2xl text-sm text-toned">Four free programs, one after the other. Each one stands on its own, so skip ahead if you're ready.</p>
        </div>
        <ol class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <li v-for="s in steps" :key="s.n">
            <PrototypeLink
              :to="aboutPath"
              class="group block h-full rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <UCard
                variant="bordered"
                class="h-full overflow-hidden transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none"
                :ui="{ body: 'flex h-full flex-col p-0 sm:p-0' }"
              >
                <div class="h-28 flex-none overflow-hidden">
                  <img
                    v-if="s.art"
                    :src="s.art.src"
                    alt=""
                    :style="{ objectPosition: s.art.position }"
                    class="size-full object-cover [image-rendering:pixelated] transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
                <div class="flex flex-1 flex-col gap-1 p-5">
                  <span class="text-xs font-semibold tracking-wide text-secondary uppercase">Step {{ s.n }}</span>
                  <span class="text-xs text-muted">{{ s.ask }}</span>
                  <span class="font-heading text-xl font-semibold text-highlighted"><Tb :text="s.program.en.name" /></span>
                  <span class="mt-auto flex items-center justify-between gap-3 pt-4">
                    <span class="text-xs text-muted">{{ s.meta }}</span>
                    <UIcon
                      name="i-lucide-arrow-right"
                      class="size-5 flex-none text-highlighted transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                </div>
              </UCard>
            </PrototypeLink>
          </li>
        </ol>
      </section>

      <section class="flex flex-col gap-6" aria-labelledby="d-all">
        <div class="flex flex-col gap-2">
          <span :class="eyebrow">Catalogue</span>
          <h2 id="d-all" class="text-3xl font-semibold text-highlighted">All programs</h2>
        </div>
        <QuickFilters :filters="f" />
        <div v-if="shown.length" class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <CatalogCard v-for="p in shown" :key="p.id" :program="p" :to="aboutPath" />
        </div>
        <UCard v-else variant="soft" :ui="{ body: 'flex flex-col items-center gap-2 py-6' }">
          <p class="text-center text-sm text-muted">{{ $t('no_programs_match_your_search') }}.</p>
          <UButton color="neutral" variant="link" size="sm" label="Clear all" @click="f.clear()" />
        </UCard>
      </section>

      <TeachPrompt
        eyebrow="For educators"
        title="Bring these programs to your learners."
        text="A playbook for every session, training, and a path to an ASU facilitator microcredential."
        label="Create an educator account"
        size="lg"
        @open="teachOpen = true"
      />
    </div>

    <EducatorAccountModal v-model:open="teachOpen" :signed-in="false" />
  </AppSimplePage>
</template>
