<!-- @studio-id ca4x2ptrqdypfesf -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import narrativeArt from '../../_subdomain-assets/narrative-storytelling.webp'
import { enrollment, tasks } from '../../_home/world'

const showTask = ref(false)
const showProgram = ref(false)
const activeTask = ref<(typeof tasks)[number]>(tasks[0])
const drafts = ref<Record<string, string>>({})
const draft = ref('')
const feedback = ref('')
const hasDraft = computed(() => Boolean(drafts.value[enrollment.task]))

function openTask(task = tasks[0] as (typeof tasks)[number]) {
  activeTask.value = task
  draft.value = drafts.value[task.title] ?? ''
  feedback.value = ''
  showTask.value = true
}

function saveDraft() {
  drafts.value = {
    ...drafts.value,
    [activeTask.value.title]: draft.value.trim(),
  }
  showTask.value = false
  feedback.value =
    'Draft saved for this preview. It has not been submitted to the cohort.'
}
</script>

<script lang="ts">
export const system = { user: 'learner', shell: true }
</script>

<template>
  <AppSimplePage>
    <main
      class="mx-auto w-full max-w-6xl space-y-7 px-4 py-6 sm:space-y-9 sm:px-8 sm:py-10"
    >
      <header class="space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          <p class="text-sm font-semibold text-primary">Your studio</p>
          <UBadge color="neutral" variant="soft" size="sm"
            >Prototype · Sample program data</UBadge
          >
        </div>
        <h1
          class="font-heading text-3xl font-semibold tracking-tight text-highlighted sm:text-4xl"
        >
          Pick up where you left off
        </h1>
        <p class="max-w-lg text-muted">
          Get back to your current task, then check what’s coming up in your
          program.
        </p>
      </header>

      <section
        aria-labelledby="resume-heading"
        class="resume grid overflow-hidden rounded-2xl border border-default bg-default sm:grid-cols-[1fr_minmax(180px,32%)]"
      >
        <div class="relative z-10 space-y-4 p-5 sm:p-8">
          <div class="flex flex-wrap items-center gap-2 text-sm">
            <UBadge color="primary" variant="subtle">Continue</UBadge>
            <span class="font-medium text-muted"
              >{{ enrollment.program }} · {{ enrollment.milestone }}</span
            >
          </div>
          <h2
            id="resume-heading"
            class="font-heading text-3xl font-semibold text-highlighted sm:text-4xl"
          >
            {{ enrollment.task }}
          </h2>
          <p class="max-w-md text-muted">
            Give the player a reason to explore the clearing. Draft one line
            they’ll read when they arrive.
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <UButton
              :label="hasDraft ? 'Resume your draft' : 'Resume task'"
              trailing-icon="i-lucide-arrow-right"
              size="lg"
              @click="openTask()"
            />
            <span class="flex items-center gap-1.5 text-sm text-muted">
              <UIcon name="i-lucide-calendar-days" class="size-4" /> Due
              {{ enrollment.due }}
            </span>
          </div>
        </div>
        <div
          class="art-panel hidden items-center justify-center overflow-hidden bg-violet-100 sm:flex"
        >
          <img
            :src="narrativeArt"
            alt=""
            width="1254"
            height="1254"
            class="w-full max-w-64 mix-blend-multiply"
          />
        </div>
      </section>

      <p
        v-if="feedback"
        role="status"
        class="rounded-lg border border-default bg-elevated px-4 py-3 text-sm"
      >
        {{ feedback }}
      </p>

      <div class="grid items-start gap-5 lg:grid-cols-[1.45fr_1fr]">
        <UCard>
          <template #header>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p class="text-sm font-semibold text-primary">
                  Current program
                </p>
                <h2 class="font-heading text-xl font-semibold text-highlighted">
                  {{ enrollment.program }}
                </h2>
              </div>
              <UButton
                label="Program overview"
                color="neutral"
                variant="ghost"
                trailing-icon="i-lucide-arrow-up-right"
                @click="showProgram = true"
              />
            </div>
          </template>
          <h3 class="font-semibold text-highlighted">
            {{ enrollment.milestone }}
          </h3>
          <p class="mt-1 text-sm text-muted">
            Milestone {{ enrollment.milestoneNumber }} of
            {{ enrollment.milestones }} · Session {{ enrollment.session }} of
            {{ enrollment.sessions }}
          </p>
          <UProgress
            :model-value="enrollment.percent"
            aria-label="Program progress"
            class="mt-3"
          />
          <ul class="mt-5 divide-y divide-default">
            <li
              v-for="task in tasks.slice(1)"
              :key="task.title"
              class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3"
            >
              <div>
                <p class="text-sm font-medium text-highlighted">
                  {{ task.title }}
                </p>
                <p class="text-xs text-muted">
                  {{ task.status }} · {{ task.due }}
                </p>
              </div>
              <UButton
                :label="'Open: ' + task.title"
                color="neutral"
                variant="ghost"
                icon="i-lucide-arrow-right"
                :ui="{ label: 'sr-only' }"
                @click="openTask(task)"
              />
            </li>
          </ul>
        </UCard>

        <UCard>
          <div class="space-y-3">
            <div
              class="flex size-10 items-center justify-center rounded-xl bg-elevated"
            >
              <UIcon name="i-lucide-calendar-days" class="size-5 text-muted" />
            </div>
            <h2 class="font-heading text-xl font-semibold text-highlighted">
              Next cohort session
            </h2>
            <p class="text-sm font-medium">{{ enrollment.nextSession }}</p>
            <p class="text-sm text-muted">
              Bring a playable scene and one question to ask your group.
            </p>
          </div>
        </UCard>
      </div>
    </main>

    <UModal
      v-model:open="showTask"
      :title="activeTask.title"
      description="Sample program task · changes stay in this preview."
    >
      <template #body>
        <form
          id="practice-program-draft"
          class="space-y-3"
          @submit.prevent="saveDraft"
        >
          <UFormField label="Your draft" name="draft">
            <UTextarea
              v-model="draft"
              :rows="4"
              class="w-full"
              :placeholder="
                activeTask.title === enrollment.task
                  ? 'Write the line the player will read in the clearing.'
                  : 'Write a short note for this task.'
              "
            />
          </UFormField>
          <p class="text-sm text-muted">
            This draft stays in the current preview until you refresh. Nothing
            is sent.
          </p>
        </form>
      </template>
      <template #footer>
        <UButton
          type="submit"
          form="practice-program-draft"
          label="Save draft in preview"
          :disabled="!draft.trim()"
        />
        <UButton
          label="Cancel"
          color="neutral"
          variant="ghost"
          @click="showTask = false"
        />
      </template>
    </UModal>

    <UModal
      v-model:open="showProgram"
      :title="enrollment.program"
      description="Sample program overview · member view"
    >
      <template #body>
        <p class="text-sm text-muted">
          Milestone {{ enrollment.milestoneNumber }}:
          {{ enrollment.milestone }}. In Studio, the program page has its own
          Home, Tasks, Resources, Games and Members tabs.
        </p>
        <p class="mt-3 text-sm text-muted">
          The home surfaces your immediate next step; detailed cohort work stays
          on the program page.
        </p>
      </template>
    </UModal>
  </AppSimplePage>
</template>

<style scoped>
.resume {
  animation: reveal 260ms ease-out both;
}
@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .resume {
    animation: none;
  }
}
</style>
