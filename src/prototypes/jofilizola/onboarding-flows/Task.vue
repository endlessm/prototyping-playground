<!-- @studio-id wj3vmacrdxpc3zqm -->
<!-- @studio-state hqkyrbfv3h49xn89 First task, ready to submit -->
<!-- @studio-state m2tvxd5egt6g62dn First task, in review -->
<!-- @studio-state 8n134vcyqbyrsfqk A later task -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Celebration from './_parts/Celebration.vue'
import Screen from './_parts/Screen.vue'
import XpReward from './_parts/XpReward.vue'
import shot from './_parts/art/explore-threadbare.png'
import { programById } from './_parts/data'
import { KIND, MILESTONES, taskById, taskXp } from './_parts/tasks'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// A program task, shaped like Task Submission and Review's learner task: what to do, done when, the rewards by skill,
// the history, and one composer with three intents (share work in progress, ask for help, submit for completion).
// The first task, Play Threadbare, works end to end: play the real game (play.threadbare.game), post a screenshot
// and a line, submit, and it lands in the group feed, counts its XP and, as the checklist's first win, completes
// onboarding. The other tasks open with their name, kind and XP, and say when they open.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const href = usePrototypeArtifactHref()
const { s, tick, complete } = useOnboarding()
const task = computed(() => taskById(s.taskId))
const p = computed(() => programById(s.programId))
const milestone = computed(() => MILESTONES.find((m) => m.n === task.value.milestone)!)
const first = computed(() => task.value.id === 'play-threadbare')
const ready = computed(() => !!task.value.what)

type Intent = 'wip' | 'help' | 'submit'
const INTENTS = [
  { value: 'wip', label: 'Share work in progress', description: 'Get feedback. You keep working.' },
  { value: 'help', label: 'Ask for help', description: 'You’re stuck and need a hand.' },
  { value: 'submit', label: 'Submit for completion', description: 'It meets “Done when”. Send it for review.' },
]
const intent = ref<Intent>('submit')
const text = ref('I loved chasing the sheep into the pen. I’d change the mill so the sheep can hide behind it!')
const attached = ref(true)
const history = ref<{ who: string; text: string; kind: Intent; at: string }[]>([])
const celebrate = ref(false)

const ORDER = ['not_started', 'in_progress', 'in_review', 'approved'] as const
const STATUS = {
  not_started: { label: 'Not started', color: 'neutral' as const, icon: 'i-lucide-circle-dashed' },
  in_progress: { label: 'In progress', color: 'info' as const, icon: 'i-lucide-pencil-line' },
  in_review: { label: 'In review', color: 'warning' as const, icon: 'i-lucide-hourglass' },
  approved: { label: 'Approved', color: 'success' as const, icon: 'i-lucide-check' },
}
const status = computed(() => (first.value ? s.taskStatus : 'not_started'))
const step = computed(() => ORDER.indexOf(status.value))
const canWork = computed(() => step.value < 2)
const SEND: Record<Intent, string> = { wip: 'Share with Ms. Rivera', help: 'Ask Ms. Rivera', submit: 'Submit for review' }

function send() {
  if (!text.value.trim()) return
  history.value.push({ who: s.name, text: text.value.trim(), kind: intent.value, at: 'Just now' })
  if (intent.value === 'submit') {
    s.taskStatus = 'in_review'
    s.xp = Math.max(s.xp, taskXp(task.value))
    s.feed.unshift({ who: s.name, avatar: s.avatar, text: text.value.trim(), kind: 'task' })
    tick('task')
  } else {
    s.taskStatus = 'in_progress'
  }
  text.value = ''
  intent.value = 'submit'
}
watch(complete, (v) => v && !s.celebrated && (celebrate.value = true))
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const BASE = { signedIn: true, flow: 'open' as const, programId: 'core-threadbare', cohortName: 'January cohort', done: ['account', 'conduct', 'intro', 'live'], taskId: 'play-threadbare' }
const SUBMITTED = { ...BASE, done: [...BASE.done, 'task'], celebrated: true, taskStatus: 'in_review' as const }
const LATER = { ...BASE, taskId: 'characters' }

export const system = frame(BASE)

export const states = [
  { title: 'First task, ready to submit', props: { preset: BASE }, system: frame(BASE) },
  { title: 'First task, in review', props: { preset: SUBMITTED }, system: frame(SUBMITTED) },
  { title: 'A later task', props: { preset: LATER }, system: frame(LATER) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-6 pb-8">
        <header class="flex flex-col gap-3">
          <UButton :to="href('Cohort')" color="neutral" variant="link" icon="i-lucide-arrow-left" :label="`${p.name} · Tasks`" class="self-start px-0 no-underline" @click="s.programTab = 'tasks'" />
          <p class="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <span>Milestone {{ milestone.n }} · {{ milestone.name }}</span><UIcon name="i-lucide-dot" class="size-4 text-dimmed" />
            <span class="inline-flex items-center gap-1.5"><UIcon :name="KIND[task.kind].icon" class="size-4" />{{ KIND[task.kind].label }}</span>
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <h1 class="text-3xl md:text-4xl text-highlighted">{{ task.title }}</h1>
            <UBadge :color="STATUS[status].color" variant="soft" :icon="STATUS[status].icon" :label="STATUS[status].label" />
          </div>
          <p class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-toned">
            <span v-if="task.due" class="inline-flex items-center gap-1.5"><UIcon name="i-lucide-calendar" class="size-4 text-dimmed" />Due {{ task.due }}</span>
            <span class="inline-flex items-center gap-1.5"><UIcon name="i-lucide-users" class="size-4 text-dimmed" />{{ s.cohortName }}</span>
            <span class="inline-flex items-center gap-1.5"><UIcon name="i-lucide-sparkles" class="size-4 text-primary" />{{ taskXp(task) }} XP</span>
          </p>
        </header>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div class="flex min-w-0 flex-col gap-6">
            <UCard as="section" aria-labelledby="what" :ui="{ body: 'flex flex-col gap-5' }">
              <template v-if="ready">
                <div class="flex flex-col gap-2">
                  <h2 id="what" class="text-lg text-highlighted">What to do</h2>
                  <p class="text-base leading-relaxed text-default">{{ task.what }}</p>
                </div>
                <!-- What makes it doable: the real game, and what a StoryQuest is. -->
                <div v-if="first" class="flex flex-col gap-3 rounded-xl bg-elevated p-4 sm:flex-row sm:items-center">
                  <img :src="shot" alt="" class="h-20 w-full rounded-lg object-cover [image-rendering:pixelated] sm:w-36" />
                  <div class="flex min-w-0 flex-1 flex-col gap-1">
                    <span class="text-sm font-semibold text-highlighted"><em>Threadbare</em> plays in your browser</span>
                    <span class="text-xs text-muted">Start a new game; the first StoryQuest begins at Fray’s End. About 15 minutes.</span>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <UButton href="https://play.threadbare.game/" target="_blank" icon="i-lucide-play" label="Play Threadbare" trailing-icon="i-lucide-external-link" class="no-underline" @click="s.taskStatus === 'not_started' && (s.taskStatus = 'in_progress')" />
                    <UPopover mode="hover" :content="{ side: 'top' }">
                      <UButton color="neutral" variant="outline" icon="i-lucide-circle-help" label="What’s a StoryQuest?" />
                      <template #content>
                        <div class="flex max-w-80 flex-col gap-2 p-4">
                          <p class="text-sm text-default">A StoryQuest is an adventure inside <em>Threadbare</em>: an intro, one to three mini-games and an outro, with its own characters and story. In this program you make one and add it to the game by pull request.</p>
                          <ULink href="https://github.com/endlessm/threadbare" target="_blank" class="text-sm font-medium text-secondary">See Threadbare on GitHub</ULink>
                        </div>
                      </template>
                    </UPopover>
                  </div>
                </div>
                <div class="flex flex-col gap-2.5">
                  <h3 class="text-lg text-highlighted">Done when</h3>
                  <ul class="flex flex-col gap-1.5">
                    <li v-for="c in task.criteria" :key="c" class="flex items-start gap-2.5 text-base text-default">
                      <UIcon :name="step >= 2 ? 'i-lucide-circle-check-big' : 'i-lucide-circle-check'" class="mt-0.5 size-5 flex-none" :class="step >= 2 ? 'text-primary' : 'text-dimmed'" />{{ c }}
                    </li>
                  </ul>
                </div>
              </template>
              <div v-else class="flex flex-col items-center gap-3 py-6 text-center">
                <span class="flex size-12 items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-lock" class="size-6 text-muted" /></span>
                <h2 id="what" class="text-lg text-highlighted">Opens in Milestone {{ milestone.n }}</h2>
                <p class="max-w-md text-sm text-toned">{{ KIND[task.kind].hint }} You’ll see the full brief and its acceptance criteria when your group reaches sessions {{ milestone.sessions }}.</p>
              </div>
            </UCard>

            <section v-if="ready && (history.length || step > 0)" class="flex flex-col gap-3" aria-labelledby="history">
              <h2 id="history" class="text-lg text-highlighted">History</h2>
              <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
                <ol class="divide-y divide-default">
                  <li class="flex items-center gap-3 px-4 py-3 text-sm text-muted"><UIcon name="i-lucide-play" class="size-4" />You started the task</li>
                  <li v-for="(h, i) in history" :key="i" class="flex flex-col gap-2 px-4 py-3">
                    <span class="flex items-center gap-2 text-sm"><span class="font-semibold text-highlighted">{{ h.who }}</span><UBadge color="neutral" variant="soft" size="sm" :label="h.kind === 'submit' ? 'Submitted · version 1' : h.kind === 'help' ? 'Asked for help' : 'Work in progress'" /><span class="ms-auto text-xs text-muted">{{ h.at }}</span></span>
                    <p class="text-sm whitespace-pre-line text-default">{{ h.text }}</p>
                    <img v-if="h.kind === 'submit' && attached" :src="shot" alt="Screenshot of the sheep pen in Threadbare" class="h-32 w-56 rounded-md object-cover [image-rendering:pixelated]" />
                  </li>
                  <li v-if="status === 'in_review'" class="flex items-center gap-3 px-4 py-3 text-sm text-muted"><UIcon name="i-lucide-sparkles" class="size-4 text-primary" />+{{ taskXp(task) }} XP counted. It stays when Ms. Rivera approves.</li>
                </ol>
              </UCard>
            </section>

            <UCard v-if="ready" as="section" aria-labelledby="your-work" :ui="{ body: 'flex flex-col gap-4' }">
              <h2 id="your-work" class="text-lg text-highlighted">{{ canWork ? 'Your work' : 'Add a comment' }}</h2>
              <UAlert v-if="status === 'in_review'" color="neutral" variant="subtle" icon="i-lucide-hourglass" title="Version 1 is with Ms. Rivera. She usually reviews within 2 school days. It’s already in your group’s feed." />
              <URadioGroup v-if="canWork" v-model="intent" legend="What are you posting?" :items="INTENTS" variant="card" size="sm" orientation="horizontal" :ui="{ fieldset: 'flex-col gap-y-2 sm:flex-row', item: 'flex-1', legend: 'mb-2 text-sm text-highlighted' }" />
              <div v-if="canWork && first" class="relative overflow-hidden rounded-md border border-default">
                <img v-if="attached" :src="shot" alt="Screenshot of the sheep pen in Threadbare" class="h-36 w-full object-cover [image-rendering:pixelated]" />
                <UButton v-if="attached" size="xs" color="neutral" variant="outline" icon="i-lucide-x" aria-label="Remove screenshot" class="absolute end-2 top-2 bg-default" @click="attached = false" />
                <UButton v-else color="neutral" variant="ghost" icon="i-lucide-image-plus" label="Add a screenshot" class="m-2" @click="attached = true" />
              </div>
              <UTextarea v-model="text" :rows="3" autoresize class="w-full" :placeholder="canWork ? 'Describe what you did. Add a screenshot or a clip.' : 'Write a comment'" />
              <div class="flex flex-wrap items-center justify-between gap-3">
                <p class="text-xs text-muted">{{ canWork && intent === 'submit' ? 'Check it against “Done when” before you submit.' : 'Your group sees what you post here.' }}</p>
                <UButton :color="canWork && intent === 'submit' ? 'primary' : 'neutral'" :variant="canWork && intent === 'submit' ? 'solid' : 'outline'" :disabled="!text.trim()" :label="canWork ? SEND[intent] : $t('comment')" @click="send" />
              </div>
            </UCard>
          </div>

          <aside class="flex flex-col gap-4 lg:sticky lg:top-8 lg:self-start">
            <UCard :ui="{ body: 'flex flex-col gap-3' }">
              <div class="flex items-baseline justify-between gap-3">
                <h2 class="text-lg text-highlighted">Rewards</h2>
                <p class="inline-flex items-center gap-1 text-sm font-semibold text-highlighted tabular-nums"><UIcon name="i-lucide-sparkles" class="size-4 text-primary" />{{ taskXp(task) }} XP total</p>
              </div>
              <XpReward v-for="rw in task.rewards" :key="rw.subdomain" :subdomain="rw.subdomain" :xp="rw.xp" />
              <p class="text-xs text-muted">
                <span class="font-semibold text-highlighted">{{ status === 'in_review' ? `+${taskXp(task)} XP earned.` : `+${taskXp(task)} XP.` }}</span>
                {{ status === 'in_review' ? 'Counted when you submitted; it stays unless the task is sent back.' : 'Counts as soon as you submit for completion.' }}
              </p>
            </UCard>
            <UCard :ui="{ body: 'flex flex-col gap-2' }">
              <h2 class="text-sm text-highlighted">Progress</h2>
              <ol class="flex flex-col gap-2">
                <li v-for="(k, i) in ORDER" :key="k" class="flex items-center gap-2.5 text-sm">
                  <span class="flex size-5 items-center justify-center rounded-full text-[10px] font-semibold" :class="i <= step ? 'bg-inverted text-inverted' : 'bg-elevated text-muted'">{{ i + 1 }}</span>
                  <span :class="i <= step ? 'text-highlighted' : 'text-muted'">{{ STATUS[k].label }}</span>
                </li>
              </ol>
            </UCard>
          </aside>
        </div>
      </div>
      <Celebration v-model:open="celebrate" />
    </AppSimplePage>
  </Screen>
</template>
