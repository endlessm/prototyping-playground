<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { FormError } from '@nuxt/ui'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import AppFrame from './AppFrame.vue'
import SkillToken from './SkillToken.vue'
import { PROGRAM, TASK, domainStyle, rewardXp, type XpPolicy } from './data'

// The task form, fixed where the doc's Task creation pain points are: Effort Level and Disciplines are gone (XP
// rewards replace them), Draft hides the task, the per-learner repeat toggle is the main control, and the
// platform-wide quota is renamed and moved under Advanced with "No limit" instead of 0. The XP timing and grading
// choices are new and Proposed: the XP one needs an explicit product decision.
const props = withDefaults(defineProps<{ draft?: boolean }>(), { draft: false })

const form = reactive({
  title: TASK.title,
  description: TASK.description,
  criteria: TASK.criteria.join('\n'),
  published: !props.draft,
  repeatable: false,
  xpEachTime: false,
  xpPolicy: 'program' as 'program' | XpPolicy,
  graded: true,
  limited: false,
  limit: 30,
})

const XP_OPTIONS = [
  { value: 'program', label: 'Use the program’s setting', description: 'Core: Threadbare grants XP on approval. Cohorts without a facilitator grant it on submission.' },
  { value: 'on_submission', label: 'When the learner submits', description: 'Counts right away. Nobody checks the work before XP is granted.' },
  { value: 'on_approval', label: 'When a facilitator approves', description: 'XP is pending until review, so slow reviews delay it.' },
]
const kpiNote = computed(() => form.xpPolicy === 'on_approval' || form.xpPolicy === 'program')

// One form with one state object, checked on submit; a field's error stays on the field. Saving keeps the page, so a
// title-only toast reports it.
const toast = useToast()
const validate = (state: typeof form): FormError[] => (state.title.trim() ? [] : [{ name: 'title', message: 'Give the task a title.' }])
function save() {
  toast.add({ title: props.draft ? 'Task created' : 'Changes saved', color: 'success' })
}
</script>

<template>
  <AppFrame role="admin" page="tasks">
    <AppSimplePage>
      <UForm :state="form" :validate="validate" class="flex flex-col gap-6" @submit="save">
        <!-- The admin page header's shape: context, the title, and the page's one primary action on the right, over a border. -->
        <header class="flex flex-wrap items-end justify-between gap-4 border-b border-default pb-6">
          <div class="flex flex-col gap-1">
            <p class="text-sm text-muted">{{ PROGRAM }} · {{ TASK.milestone }}</p>
            <h1 class="text-2xl text-highlighted lg:text-4xl">{{ draft ? 'New task' : 'Edit task' }}</h1>
          </div>
          <UButton type="submit" :label="draft ? 'Create task' : 'Save changes'" />
        </header>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div class="flex min-w-0 flex-col gap-6">
            <UCard as="section" :ui="{ body: 'flex flex-col gap-4' }">
              <h2 class="text-lg text-highlighted">The task</h2>
              <UFormField :label="$t('title')" name="title" required><UInput v-model="form.title" class="w-full" /></UFormField>
              <UFormField :label="$t('description')" name="description"><UTextarea v-model="form.description" :rows="3" autoresize class="w-full" /></UFormField>
              <UFormField label="Criteria" name="criteria" help="One per line. Learners check them before they submit, and reviewers see them.">
                <UTextarea v-model="form.criteria" :rows="4" autoresize class="w-full" />
              </UFormField>
              <div class="flex flex-col gap-2">
                <p class="text-sm font-medium text-default">XP rewards</p>
                <UCard v-for="r in TASK.rewards" :key="r.subdomain" variant="soft" :style="domainStyle(r.domain)" :ui="{ body: 'flex flex-col gap-2' }">
                  <div class="flex items-center gap-2.5">
                    <SkillToken :subdomain="r.subdomain" size="xs" />
                    <span class="text-sm font-semibold text-highlighted">{{ r.domain }} · {{ r.name }}</span>
                    <span class="ms-auto text-sm text-muted">{{ rewardXp(r) }} XP</span>
                  </div>
                  <div v-for="sk in r.skills" :key="sk.skill" class="flex items-center justify-between ps-8">
                    <span class="text-sm text-toned">{{ sk.skill }}</span><span class="text-sm text-muted">{{ sk.level }} · {{ sk.xp }} XP</span>
                  </div>
                </UCard>
                <p class="flex items-start gap-1.5 text-xs text-muted"><UIcon name="i-lucide-info" class="mt-0.5 size-3.5 flex-none" />Effort level and Disciplines are gone: the XP rewards say both.</p>
              </div>
            </UCard>

            <UCard as="section" :ui="{ body: 'flex flex-col gap-4' }">
              <h2 class="text-lg text-highlighted">Submissions</h2>
              <USwitch v-model="form.repeatable" label="Learners can complete it more than once" description="For tasks like “Playtest a quest and give feedback”. Off: one submission per learner." />
              <UCheckbox v-if="form.repeatable" v-model="form.xpEachTime" class="ps-11" label="Grant XP for every completion" description="Off: XP only for the first one." />
              <UCollapsible class="flex flex-col gap-3">
                <UButton variant="link" color="neutral" trailing-icon="i-lucide-chevron-down" class="-ms-2.5 self-start" label="Advanced" />
                <template #content>
                  <UCard variant="soft" :ui="{ body: 'flex flex-col gap-3 sm:p-4' }">
                    <USwitch v-model="form.limited" label="Limit total submissions across all learners" description="A quota for the whole platform, not per learner. For limited spots, like a fixed number of playtest slots." />
                    <UFormField v-if="form.limited" label="Total submissions accepted" name="limit" class="ps-11">
                      <UInputNumber v-model="form.limit" :min="1" class="w-36" />
                    </UFormField>
                  </UCard>
                </template>
              </UCollapsible>
            </UCard>

            <UCard as="section" :ui="{ body: 'flex flex-col gap-4' }">
              <div class="flex items-center gap-2">
                <h2 class="text-lg text-highlighted">Review and XP</h2>
                <UBadge color="secondary" variant="soft" size="sm" label="Proposed" />
              </div>
              <URadioGroup v-model="form.xpPolicy" legend="Grant XP" :items="XP_OPTIONS" variant="card" />
              <UAlert
                v-if="kpiNote"
                color="warning"
                variant="subtle"
                icon="i-lucide-triangle-alert"
                title="XP on approval ties learners’ XP, and the Access goals counted from it (learners at 150+ and 500+ XP), to how fast facilitators review."
              />
              <USwitch v-model="form.graded" label="Facilitators grade submissions" description="Only a submission for completion can be graded. Grades can be changed later and every change is recorded." />
            </UCard>
          </div>

          <aside class="flex flex-col gap-4">
            <UCard :ui="{ body: 'flex flex-col gap-3' }">
              <h2 class="text-sm font-semibold text-highlighted">Visibility</h2>
              <USwitch v-model="form.published" :label="form.published ? $t('published') : $t('draft')" />
              <p class="text-xs text-muted">{{ form.published ? 'Learners in the program can see and start it.' : 'Hidden from learners. Only program admins see it.' }}</p>
            </UCard>
          </aside>
        </div>
      </UForm>
    </AppSimplePage>
  </AppFrame>
</template>
