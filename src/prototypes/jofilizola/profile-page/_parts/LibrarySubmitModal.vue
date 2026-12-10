<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { workIcon } from './data'
import { useProfile } from './useProfile'

// "Submit to the community library", one project at a time. The checks are the curation criteria from the Threadbare
// Contribution Badges draft (rights, AI use, a description and credits); the licence is CC-BY-SA 4.0 for art, audio
// and writing. Submitting starts the project's status at "submitted" and counts toward the Library Submission badge.
const p = useProfile()
const work = computed(() => p.submitting.value)
const open = computed({ get: () => !!p.submitting.value, set: (v) => { if (!v) p.submitting.value = null } })
const checks = reactive({ rights: false, ai: false, credits: false })
watch(p.submitting, () => Object.assign(checks, { rights: false, ai: false, credits: false }))
const ready = computed(() => checks.rights && checks.ai && checks.credits)
function submit() {
  if (work.value) p.submitToLibrary(work.value)
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="Submit to the community library" :ui="{ content: 'sm:max-w-lg' }">
    <template #body>
      <div v-if="work" class="flex flex-col gap-5">
        <div class="flex items-center gap-4 rounded-xl bg-elevated p-3">
          <img v-if="work.image" :src="work.image" alt="" class="h-14 w-24 flex-none rounded-md object-cover" />
          <div class="flex min-w-0 flex-col">
            <span class="flex items-center gap-1 text-xs font-medium uppercase text-toned"><UIcon :name="workIcon[work.kind]" class="size-3.5" />{{ work.kind }}</span>
            <span class="text-sm font-semibold text-highlighted">{{ work.title }}</span>
            <span class="text-xs text-toned">{{ work.game }}</span>
          </div>
        </div>
        <p class="text-sm text-toned">Other makers can find, use and remix it. Curators check it before it can become curated or canon.</p>
        <UForm id="library-submit" :state="checks" class="flex flex-col gap-3" @submit="submit">
          <UCheckbox v-model="checks.rights" label="It’s my own work, or I have the rights to share it." />
          <UCheckbox v-model="checks.ai" label="I said whether I used AI, and how." />
          <UCheckbox v-model="checks.credits" label="It has a short description and credits everyone who helped." />
        </UForm>
        <p class="flex items-start gap-2 rounded-xl bg-elevated p-3 text-xs text-toned">
          <UIcon name="i-lucide-copyright" class="mt-0.5 size-4 flex-none" />Shared under CC-BY-SA 4.0: anyone can use it if they credit you and share alike.
        </p>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full flex-wrap justify-end gap-2">
        <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="open = false" />
        <UButton type="submit" form="library-submit" :label="$t('submit')" icon="i-lucide-upload" :disabled="!ready" />
      </div>
    </template>
  </UModal>
</template>
