<script setup lang="ts">
import { computed } from 'vue'
import GatedButton from './GatedButton.vue'
import { recognitionArt, workIcon, type Work } from './data'
import { useProfile } from './useProfile'

// One portfolio item. Pull requests keep the Figma Portfolio card (Merged chip, title with the PR number, "Recognition
// earned"); everything else adds the curation status labels from the badges document. Statuses are one typed lookup
// to a soft badge's colour, with a neutral fallback (App conventions, "Status lookups").
const props = defineProps<{ work: Work; compact?: boolean }>()
const p = useProfile()

type BadgeColor = 'success' | 'info' | 'warning' | 'error' | 'neutral' | 'secondary'
const STATUS: Record<string, { label: string; color: BadgeColor; icon: string }> = {
  merged: { label: 'Merged', color: 'success', icon: 'i-lucide-git-merge' },
  open: { label: 'Open', color: 'info', icon: 'i-lucide-circle-dot' },
  private: { label: 'Only your cohort sees this', color: 'neutral', icon: 'i-lucide-lock' },
  submitted: { label: 'Submitted', color: 'neutral', icon: 'i-lucide-send' },
  'in-review': { label: 'In review', color: 'info', icon: 'i-lucide-eye' },
  curated: { label: 'Curated', color: 'success', icon: 'i-lucide-gem' },
  'needs-changes': { label: 'Needs changes', color: 'warning', icon: 'i-lucide-pencil' },
  'not-selected': { label: 'Not selected', color: 'neutral', icon: 'i-lucide-circle-slash' },
  'canon-candidate': { label: 'Canon candidate', color: 'secondary', icon: 'i-lucide-star-half' },
  canon: { label: 'Canon', color: 'secondary', icon: 'i-lucide-star' },
}
const status = computed(() => (props.work.status ? STATUS[props.work.status] : undefined))
// "2× Engineering" in the data becomes the Engineering tile with an x2 count, as the Figma portfolio shows it.
const recognitions = computed(() =>
  (props.work.recognition ?? []).map((r) => {
    const m = r.match(/^(\d+)× (.+)$/)
    return m ? { type: m[2]!, count: Number(m[1]) } : { type: r, count: 1 }
  }),
)
</script>

<template>
  <UCard as="article" variant="bordered" :ui="{ root: 'overflow-hidden', body: 'p-0 sm:p-0' }">
    <div class="flex flex-col" :class="compact ? '' : 'sm:flex-row'">
      <img v-if="work.image" :src="work.image" alt="" class="object-cover" :class="compact ? 'h-32 w-full' : 'h-40 w-full sm:h-auto sm:w-56 sm:flex-none'" />
      <div class="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="flex items-center gap-1 text-xs font-semibold uppercase text-muted"><UIcon :name="workIcon[work.kind]" class="size-4" />{{ work.kind }}</span>
          <UBadge v-if="status" :color="status.color" :variant="work.status === 'canon' ? 'solid' : 'soft'" :icon="status.icon" :label="status.label" size="sm" />
        </div>
        <h3 class="text-lg font-semibold text-highlighted">
          {{ work.title }}<span v-if="work.number" class="text-secondary"> #{{ work.number }}</span>
        </h3>
        <p class="text-sm text-toned" :class="{ 'line-clamp-2': compact }">{{ work.summary }}</p>
        <div v-if="work.recognition?.length && !compact" class="flex flex-col gap-2">
          <span class="text-xs font-semibold uppercase text-muted">Recognition earned</span>
          <div class="flex flex-wrap gap-3">
            <div v-for="r in recognitions" :key="r.type" class="relative">
              <img :src="recognitionArt[r.type]" :alt="r.type" class="h-[118px] w-[100px] object-contain" />
              <UBadge v-if="r.count > 1" color="neutral" variant="solid" size="sm" :label="$t('user_skills.recognition_count', { count: r.count })" class="absolute -end-2 -top-2" />
            </div>
          </div>
        </div>
        <USeparator class="mt-auto" />
        <div class="flex flex-wrap items-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-joystick" class="size-4" /><span class="text-xs font-medium text-default">{{ work.game }}</span><span class="text-xs text-muted">{{ work.date }}</span>
          <div v-if="!compact && p.isSelf.value && p.canSubmit(work)" class="ms-auto">
            <GatedButton
              label="Submit to library"
              icon="i-lucide-upload"
              size="xs"
              :gated="p.gated.value"
              @click="p.guard('submit to the community library', () => (p.submitting.value = work))"
            />
          </div>
        </div>
      </div>
    </div>
  </UCard>
</template>
