<script setup lang="ts">
import { computed, ref } from 'vue'
import { ORG, type Audience } from './programs'
import { seatsColor } from './status'

// Proposed: every way a learner can join Core: Threadbare, in the order that fits them, in the card shape of the
// Programs context's "Proposed enrollment": several open groups are a select menu, the chosen one's details, then
// the button; a full group has a disabled button and "Join waitlist" beside it; self-paced carries a "Self-paced"
// badge; a code goes in its own field.
// - A learner in an organization sees their organization's groups first.
// - Anyone can apply to a scheduled live group led by Endless Access.
// - An independent learner can start the self-paced version on their own.
// - Everyone can join with a code.
// Signed out, each action asks them to sign up first. Learner-facing copy says "group", not "cohort" (Programs
// context, "Saying cohort"). Ben, the learner under 18 here, has a parent's consent, so no join is gated.
const props = defineProps<{ audience: Exclude<Audience, 'educator'> }>()

interface Group {
  id: string
  name: string
  starts: string
  schedule: string
  led: string
  spots: string
  full?: boolean
}

const orgGroup: Group = {
  id: 'maple',
  name: 'Ms. Cho’s class',
  starts: 'Starts Mon 3 Feb 2027',
  schedule: 'Mondays and Wednesdays, 3:30 pm PT · 60 min',
  led: 'Led by Evelyn Cho',
  spots: '6 spots left',
}
const liveGroups: Group[] = [
  { id: 'owls', name: 'Night Owls', starts: 'Starts Tue 12 Jan 2027', schedule: 'Tuesdays, 6:00 pm ET · 90 min, online', led: 'Led by Endless Access', spots: '12 spots left' },
  { id: 'tejedores', name: 'Tejedores de Historias', starts: 'Empieza el miércoles 13 de enero de 2027', schedule: 'Miércoles, 5:00 pm hora de México · 90 min, en línea y en español', led: 'Con Endless Access', spots: '8 lugares disponibles' },
  { id: 'makers', name: 'Saturday Makers', starts: 'Starts Sat 6 Feb 2027', schedule: 'Saturdays, 10:00 am ET · 90 min, online', led: 'Led by Endless Access', spots: 'Full', full: true },
]
const groupItems = liveGroups.map((g) => ({ label: g.full ? `${g.name} (full)` : g.name, value: g.id }))
const groupId = ref(liveGroups[0]!.id)
const group = computed(() => liveGroups.find((g) => g.id === groupId.value)!)

type Done = { kind: 'applied' | 'joined' | 'self-paced' | 'code'; name: string }
const done = ref<Done | null>(null)
const signUpOpen = ref(false)
const confirm = ref<{ kind: 'apply' | 'join'; group: Group } | null>(null)
const confirmOpen = computed({
  get: () => !!confirm.value,
  set: (v) => {
    if (!v) confirm.value = null
  },
})
const reason = ref('')
const code = ref('')
const codeError = ref('')

function act(fn: () => void) {
  if (props.audience === 'guest') signUpOpen.value = true
  else fn()
}
function finish() {
  if (!confirm.value) return
  const { kind, group } = confirm.value
  done.value = { kind: kind === 'apply' ? 'applied' : 'joined', name: group.name }
  confirm.value = null
}
function joinWithCode() {
  act(() => {
    if (!code.value.trim()) {
      codeError.value = 'Enter the code your educator gave you.'
      return
    }
    codeError.value = ''
    done.value = { kind: 'code', name: 'Ms. Cho’s class' }
  })
}

const sectionTitle = 'flex items-center gap-2 text-sm font-semibold text-highlighted'
</script>

<template>
  <UCard variant="outline" :ui="{ body: 'flex flex-col gap-5' }">
    <template #header>
      <h2 class="text-lg font-semibold text-highlighted">Join this program</h2>
      <p class="text-sm text-muted">Learn with a group on set dates, or go at your own pace.</p>
    </template>

    <!-- After joining or applying, the outcome replaces the choices. -->
    <div v-if="done" class="flex flex-col items-start gap-3">
      <UIcon :name="done.kind === 'applied' ? 'i-lucide-send' : 'i-lucide-circle-check'" class="size-8 text-success" />
      <template v-if="done.kind === 'applied'">
        <p class="text-base font-semibold text-highlighted">Application sent</p>
        <p class="text-sm text-muted">We’ll email you by Tue 5 Jan to confirm your place in {{ done.name }}. You can start the first milestone’s reading now.</p>
        <UButton color="neutral" variant="outline" label="Withdraw application" size="sm" @click="done = null" />
      </template>
      <template v-else>
        <p class="text-base font-semibold text-highlighted">
          {{ done.kind === 'self-paced' ? 'You’re in. Go at your own pace.' : `You’re in ${done.name}` }}
        </p>
        <p class="text-sm text-muted">
          {{ done.kind === 'self-paced' ? 'Start with Milestone 1: Ideation. Your progress saves as you go.' : 'Your group’s first session is on the calendar. Say hi in the group feed.' }}
        </p>
        <UButton label="Start learning" trailing-icon="i-lucide-arrow-right" />
      </template>
    </div>

    <template v-else>
      <!-- Organization's groups -->
      <section v-if="audience === 'org'" class="flex flex-col gap-2">
        <h3 :class="sectionTitle"><UIcon name="i-lucide-school" class="size-4 text-primary" />From {{ ORG }}</h3>
        <UCard variant="soft" :ui="{ body: 'flex flex-col gap-3' }">
          <div>
            <p class="text-sm font-semibold text-highlighted">{{ orgGroup.name }}</p>
            <p class="text-xs text-toned">{{ orgGroup.starts }}</p>
            <p class="text-xs text-muted">{{ orgGroup.schedule }}</p>
            <p class="text-xs text-muted">{{ orgGroup.led }} · {{ orgGroup.spots }}</p>
          </div>
          <UButton label="Join this group" block @click="confirm = { kind: 'join', group: orgGroup }" />
        </UCard>
      </section>

      <!-- Scheduled live groups: pick one, read its details, then apply -->
      <section class="flex flex-col gap-2">
        <h3 :class="sectionTitle">
          <UIcon name="i-lucide-calendar-days" class="size-4 text-primary" />{{ audience === 'org' ? 'Other live groups' : 'Live groups' }}
        </h3>
        <p class="text-xs text-muted">Meet weekly online with a facilitator and other learners. Apply for a place.</p>
        <USelect v-model="groupId" :items="groupItems" class="w-full" aria-label="Live group" />
        <UCard variant="soft" :ui="{ body: 'flex flex-col gap-3' }">
          <div>
            <p class="text-sm font-semibold text-highlighted">{{ group.name }}</p>
            <p class="text-xs text-toned">{{ group.starts }}</p>
            <p class="text-xs text-muted">{{ group.schedule }}</p>
            <p class="text-xs text-muted">{{ group.led }}</p>
            <UBadge :color="seatsColor(group.full)" variant="soft" size="sm" class="mt-1.5" :label="group.spots" />
          </div>
          <div class="flex flex-wrap gap-2">
            <UButton
              :color="audience === 'org' ? 'neutral' : 'primary'"
              :variant="audience === 'org' ? 'outline' : 'solid'"
              :disabled="group.full"
              :label="$t('apply')"
              class="flex-1 justify-center"
              @click="act(() => (confirm = { kind: 'apply', group }))"
            />
            <UButton v-if="group.full" color="neutral" variant="outline" label="Join waitlist" class="flex-1 justify-center" @click="act(() => {})" />
          </div>
        </UCard>
      </section>

      <!-- Self-paced, for independent learners (and guests, who may become one) -->
      <section v-if="audience !== 'org'" class="flex flex-col gap-2">
        <h3 :class="sectionTitle">
          <UIcon name="i-lucide-compass" class="size-4 text-primary" />On your own
          <UBadge color="neutral" variant="soft" size="sm" label="Self-paced" />
        </h3>
        <UCard variant="soft" :ui="{ body: 'flex flex-col gap-3' }">
          <p class="text-xs text-muted">Start any time and go at your own pace. You’ll get the same lessons and tasks, and share your work with the community.</p>
          <UButton color="neutral" variant="outline" label="Start self-paced" icon="i-lucide-play" block @click="act(() => (done = { kind: 'self-paced', name: '' }))" />
        </UCard>
      </section>

      <USeparator />

      <!-- Code -->
      <section class="flex flex-col gap-2">
        <h3 :class="sectionTitle"><UIcon name="i-lucide-ticket" class="size-4 text-primary" />Have a code?</h3>
        <UFormField :error="codeError || false">
          <div class="flex gap-2">
            <UInput v-model="code" placeholder="e.g. QUEST-7K2P" class="flex-1" :aria-label="$t('enrollment_code')" @keydown.enter="joinWithCode" />
            <UButton color="neutral" variant="outline" :label="$t('join')" @click="joinWithCode" />
          </div>
        </UFormField>
      </section>
    </template>
  </UCard>

  <!-- Confirm apply or join: the title asks about the action, the button repeats its verb -->
  <UModal
    v-model:open="confirmOpen"
    :title="confirm?.kind === 'apply' ? `Apply to ${confirm?.group.name}?` : `Join ${confirm?.group.name}?`"
    :description="confirm ? `${confirm.group.starts} · ${confirm.group.schedule}` : ''"
  >
    <template v-if="confirm?.kind === 'apply'" #body>
      <UFormField label="What would you like to make? (optional)" help="Facilitators read this to welcome you.">
        <UTextarea v-model="reason" :rows="3" class="w-full" placeholder="A spooky quest about a lighthouse…" />
      </UFormField>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="confirm = null" />
        <UButton :label="confirm?.kind === 'apply' ? $t('apply') : 'Join group'" @click="finish" />
      </div>
    </template>
  </UModal>

  <!-- Signed out -->
  <UModal v-model:open="signUpOpen" title="Create a free account to join" description="You’ll come back here to pick your group once you’re signed up.">
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="outline" :label="$t('login')" @click="signUpOpen = false" />
        <UButton :label="$t('sign_up')" @click="signUpOpen = false" />
      </div>
    </template>
  </UModal>
</template>
