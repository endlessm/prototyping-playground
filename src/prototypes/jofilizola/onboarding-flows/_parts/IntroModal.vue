<script setup lang="ts">
import { computed, ref } from 'vue'
import AvatarPicker from './AvatarPicker.vue'
import ConsentModal from './ConsentModal.vue'
import { useOnboarding } from './useOnboarding'

// "Say hi to your cohort": the first visibility moment for program learners (M3), so the avatar pick lives here.
// A structured prompt keeps it easy and safe for young learners; it stays inside the cohort, and it's skippable.
const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ posted: [text: string]; skipped: [] }>()
const { s, gated } = useOnboarding()

const GAME_IDEAS = ['a cozy farm', 'a spooky castle', 'a space race', 'a talking cat', 'something with sheep']
const idea = ref(GAME_IDEAS[4]!)
const extra = ref('')
const consentOpen = ref(false)
const text = computed(() => `Hi! I’m ${s.name}. I want to make a game about ${idea.value}.${extra.value ? ` ${extra.value}` : ''}`)

function post() {
  emit('posted', text.value)
  open.value = false
}
function skip() {
  emit('skipped')
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="Say hi to your cohort" :description="s.account === 'restricted' ? 'Only your class sees this.' : 'Only your cohort sees this.'" :ui="{ footer: 'justify-end' }">
    <template #body>
      <div class="flex flex-col gap-6">
        <AvatarPicker v-model="s.avatar" :name="s.name" :gated="gated" @consent="consentOpen = true" />
        <div class="flex flex-col gap-2" role="group" aria-labelledby="idea-label">
          <span id="idea-label" class="text-sm font-medium text-highlighted">I want to make a game about…</span>
          <div class="flex flex-wrap gap-2">
            <UButton v-for="g in GAME_IDEAS" :key="g" size="sm" color="neutral" :variant="idea === g ? 'solid' : 'outline'" :label="g" :aria-pressed="idea === g" @click="idea = g" />
          </div>
        </div>
        <UFormField label="Anything else? (optional)"><UInput v-model="extra" placeholder="My favourite game is…" class="w-full" /></UFormField>
        <UCard variant="soft"><p class="text-sm text-default">{{ text }}</p></UCard>
      </div>
    </template>
    <template #footer>
      <UButton color="neutral" variant="ghost" label="Skip for now" @click="skip" />
      <UButton label="Post to my cohort" @click="post" />
    </template>
  </UModal>
  <ConsentModal v-model:open="consentOpen" reason="Use your own picture" unlocks="Your own picture would be seen outside the cohort one day." @granted="s.consent = true" />
</template>
