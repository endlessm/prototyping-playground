<!-- @studio-id pvr03gw7dta8jsyj -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'

// The prototype's front page, after the spec doc "Task Submission, Review, Feedback and Approval Flow" (Joana, Oct
// 2026). Each change answers one of its pain points. Each screen card is one link around its content.

const screens = [
  {
    path: '1 Learner/Task',
    title: 'Learner · Task',
    who: 'Ben, 15, Maple Ridge. Shares work in progress, asks for help or submits, sees feedback in one history, and can take a submission back before review.',
    icon: 'i-lucide-pencil-line',
  },
  {
    path: '2 Facilitator/Review queue',
    title: 'Facilitator · Reviews',
    who: 'Evelyn, Org Educator. What needs a decision, who asked for help, what was shared for feedback, and a record of every decision.',
    icon: 'i-lucide-inbox',
  },
  {
    path: '2 Facilitator/Submission',
    title: 'Facilitator · Submission',
    who: 'Feedback, the decision and the grade as three separate controls, with versions and a full history.',
    icon: 'i-lucide-clipboard-check',
  },
  {
    path: '3 Program admin/Task settings',
    title: 'Program admin · Task settings',
    who: 'The task form without Effort Level or Disciplines, a clear repeat control, a Draft that hides, and when XP is granted.',
    icon: 'i-lucide-settings-2',
  },
]

const changes = [
  { pain: '“Need help” is the only way to share work in progress', fix: 'Three intents: share work in progress, ask for help, submit for completion. Help is a flag, not a status.' },
  { pain: 'Tasks can’t be un-submitted to iterate', fix: 'Take it back until a facilitator acts on it. Each submission is a numbered version.' },
  { pain: 'Feedback and approval are mixed; no record of interactions', fix: 'Feedback never changes the status. Approve and Request changes are a separate decision. One threaded history per task.' },
  { pain: 'Text loses line breaks and links', fix: 'Messages keep line breaks and links.' },
  { pain: 'XP on submission vs on approval', fix: 'A per-program setting, overridable per cohort, with the KPI trade-off shown. Pending XP is visible to learners.' },
  { pain: 'Grades only on completion; can’t be adjusted', fix: 'Grades attach to a submitted version and can change, with every change recorded.' },
  { pain: 'The reply box sits above the conversation', fix: 'Like a GitHub thread: the brief first, then the history, and the reply box last, with screenshots, clips and builds attached and previewed.' },
  { pain: 'Earning XP passes unnoticed; learners post work in the feed instead of the task', fix: 'XP earned is celebrated at the end of the task, with an invite to share the approved work with the Threadbare community from there.' },
  { pain: 'Young learners and public sharing', fix: 'For a digital youth without parental consent, Share is the gated button and opens the trusted-adult request (k-ID). XP and approval never wait on it.' },
  { pain: 'Learners don’t see feedback', fix: 'A banner on the task and a count on the avatar until read. The review-time expectation is stated.' },
  { pain: 'Max Instances, Effort Level, Disciplines, Draft', fix: 'Repeat toggle first, platform quota under Advanced with “No limit”, Draft hides the task.' },
]
</script>

<template>
  <AppSimplePage>
    <div class="flex max-w-5xl flex-col gap-10">
      <header class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="secondary" variant="soft" label="Proposed" />
          <span class="text-sm font-medium text-muted">Program tasks</span>
        </div>
        <h1 class="text-3xl text-highlighted lg:text-4xl">Task submission and review</h1>
        <p class="max-w-3xl text-lg text-toned">
          Separates work in progress, help requests, submission, feedback, approval and grade, and keeps them in one record.
          Each screen works: post, review and grade, and watch the status and XP follow.
        </p>
      </header>

      <section class="flex flex-col gap-4" aria-labelledby="screens">
        <h2 id="screens" class="text-2xl text-highlighted">Screens</h2>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PrototypeLink
            v-for="sc in screens"
            :key="sc.path"
            :to="sc.path"
            class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <UCard variant="bordered" class="h-full transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex flex-col gap-3' }">
              <span class="flex items-center gap-3">
                <span class="flex size-10 flex-none items-center justify-center rounded-full bg-elevated"><UIcon :name="sc.icon" class="size-5 text-primary" /></span>
                <span class="font-heading text-lg font-semibold text-highlighted">{{ sc.title }}</span>
              </span>
              <span class="text-sm text-toned">{{ sc.who }}</span>
            </UCard>
          </PrototypeLink>
        </div>
      </section>

      <section class="flex flex-col gap-4" aria-labelledby="changes">
        <h2 id="changes" class="text-2xl text-highlighted">What changes</h2>
        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <ul class="divide-y divide-default">
            <li v-for="c in changes" :key="c.pain" class="grid grid-cols-1 gap-1 p-4 md:grid-cols-[2fr_3fr] md:gap-6">
              <p class="flex items-start gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-circle-alert" class="mt-0.5 size-4 flex-none text-primary" />{{ c.pain }}</p>
              <p class="text-sm text-toned">{{ c.fix }}</p>
            </li>
          </ul>
        </UCard>
      </section>

      <UAlert
        color="info"
        variant="subtle"
        icon="i-lucide-info"
        title="Open decisions and samples"
        description="Open decisions from the doc stay open here: when XP is granted, which submissions are gradable, and the grade scale (shown as a sample). Messages, dates, the review time and the XP split are made up. Group submissions aren’t covered."
      />
    </div>
  </AppSimplePage>
</template>
