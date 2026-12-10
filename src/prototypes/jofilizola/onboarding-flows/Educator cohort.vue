<!-- @studio-id f15ab47sgp9c6x6x -->
<!-- @studio-state ctnc2n8vz7f91y1j Just signed up -->
<!-- @studio-state cctyaaezy02vpzsw Training joined -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Celebration from './_parts/Celebration.vue'
import Checklist from './_parts/Checklist.vue'
import ConductModal from './_parts/ConductModal.vue'
import Screen from './_parts/Screen.vue'
import { programById } from './_parts/data'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// Flow 5, the educator: they applied to the training from a guest page, hit the wall (an adult, so consent is
// trivial), and land here. The educator tag is unverified, for marketing only. Joining the training is the first win.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const { s, complete, tick } = useOnboarding()
const p = computed(() => programById('facilitators'))
const conduct = ref(false)
const celebrate = ref(false)

function act(id: string) {
  if (id === 'conduct') conduct.value = true
  else if (id === 'training') tick('training')
}
watch(complete, (v) => v && !s.celebrated && (celebrate.value = true))

const PLAYBOOKS = [
  { title: 'How an Endless program runs', meta: '20 min read' },
  { title: 'Running your first session', meta: 'Video · 12 min' },
  { title: 'Reviewing learners’ tasks', meta: '15 min read' },
  { title: 'Keeping young learners safe', meta: 'Required · 25 min' },
]
const TOOLS = ['Threadbare editor', 'Sprite maker', 'Sound lab', 'Story planner']
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const EDUCATOR = { signedIn: true, flow: 'educator' as const, name: 'Ms. Rivera', intent: 'teach' as const, programId: 'facilitators' }
const JUST = { ...EDUCATOR, done: ['account'] }
const JOINED = { ...EDUCATOR, done: ['account', 'conduct', 'training'], celebrated: true }

export const system = frame()

export const states = [
  { title: 'Just signed up', props: { preset: JUST }, system: frame(JUST) },
  { title: 'Training joined', props: { preset: JOINED }, system: frame(JOINED) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <template #hero>
        <UCard :ui="{ header: 'p-0 sm:p-0' }">
          <template #header>
            <img :src="p.art" alt="" class="h-36 w-full object-cover" />
          </template>
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div class="flex flex-col gap-1">
              <span class="text-xs font-semibold text-muted uppercase">Educator training</span>
              <h1 class="text-2xl text-highlighted md:text-4xl">{{ p.name }}</h1>
              <span class="text-base text-muted">January training · self-paced, with live calls on Jan 14 and Feb 4</span>
            </div>
            <UBadge color="neutral" variant="solid" icon="i-lucide-presentation" label="Educator" />
          </div>
        </UCard>
      </template>

      <div class="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div class="flex min-w-0 flex-1 flex-col gap-8">
          <Checklist v-if="!complete || !s.celebrated" @act="act" />
          <UCard v-else>
            <div class="flex flex-col gap-1">
              <span class="text-xs font-semibold text-muted uppercase">Next</span>
              <h2 class="text-2xl text-highlighted">Live call · Jan 14, 5pm</h2>
              <p class="text-sm text-muted">Meet the other educators in this training and the Endless Access team.</p>
            </div>
          </UCard>
          <section class="flex flex-col gap-3" aria-labelledby="playbooks">
            <h2 id="playbooks" class="text-xl text-highlighted">Playbooks</h2>
            <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
              <ol class="divide-y divide-default">
                <li v-for="(x, i) in PLAYBOOKS" :key="x.title" class="flex items-center gap-4 px-4 py-3">
                  <span class="flex size-8 flex-none items-center justify-center rounded-full bg-elevated text-sm font-semibold text-highlighted">{{ i + 1 }}</span>
                  <span class="flex flex-1 flex-col"><span class="text-sm font-medium text-highlighted">{{ x.title }}</span><span class="text-xs text-muted">{{ x.meta }}</span></span>
                  <UIcon :name="s.done.includes('training') ? 'i-lucide-chevron-right' : 'i-lucide-lock'" class="size-4 text-dimmed" :aria-label="s.done.includes('training') ? undefined : 'Locked'" />
                </li>
              </ol>
            </UCard>
          </section>
        </div>
        <UCard as="aside" variant="bordered" class="w-full flex-none lg:w-80">
          <div class="flex flex-col gap-3">
            <h2 class="text-lg text-highlighted">Tools you’ll use</h2>
            <p class="text-sm text-muted">The same tools your learners use in Make, ready to try before your first session.</p>
            <div class="grid grid-cols-2 gap-2">
              <span v-for="t in TOOLS" :key="t" class="rounded-md bg-elevated px-3 py-2 text-sm text-highlighted">{{ t }}</span>
            </div>
          </div>
        </UCard>
      </div>

      <ConductModal v-model:open="conduct" @agree="tick('conduct')" />
      <Celebration v-model:open="celebrate" />
    </AppSimplePage>
  </Screen>
</template>
