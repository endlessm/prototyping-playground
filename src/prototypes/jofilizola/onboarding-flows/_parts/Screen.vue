<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useIsPrototypeArtifact, usePrototypeNavigate } from '#studio/prototype'
import Frame from './Frame.vue'
import SignUpModal from './SignUpModal.vue'
import { FLOW_LABEL } from './data'
import { reloadKeepingSession, useOnboarding } from './useOnboarding'

// Prototype wiring around every platform screen; the app's own frame comes from `shell: true` (frame() in
// useOnboarding). The wall (SignUpModal) lives here, so any page can raise it without leaving the page: that is how
// the action survives the round trip. The frame's own Sign up button raises it too, as a direct sign-up.
const navigate = usePrototypeNavigate()
const onHome = useIsPrototypeArtifact('Home')
const { s, reset } = useOnboarding()

const { $auth } = useNuxtApp()
$auth.startSignup = async () => {
  s.wall = { kind: 'direct' }
}

// Views share one preview document, so each new view starts at the top instead of where the last one was scrolled.
onMounted(() => window.scrollTo(0, 0))

const wallOpen = computed({
  get: () => s.wall !== null,
  set: (v) => {
    if (!v) s.wall = null
  },
})

const accountLabel = computed(() =>
  !s.signedIn ? 'Guest' : s.account === 'restricted' ? 'Restricted (NDPA)' : s.account === 'youth' ? (s.consent ? 'Young learner · consent cleared' : 'Young learner · no consent yet') : 'Adult',
)
function restart() {
  reset()
  if (onHome) reloadKeepingSession()
  else navigate('Home')
}
</script>

<template>
  <Frame><slot /></Frame>

  <SignUpModal v-model:open="wallOpen" />

  <!-- Prototype controls: who you are right now, and a way back to the start. Not part of the design. -->
  <UPopover :content="{ side: 'top', align: 'end', sideOffset: 8 }">
    <UButton color="neutral" size="sm" icon="i-lucide-flask-conical" :label="accountLabel" aria-label="Prototype controls" class="fixed end-4 bottom-4 z-40" />
    <template #content>
      <div class="flex w-72 flex-col gap-3 p-4">
        <p class="text-xs font-semibold text-muted uppercase">Prototype</p>
        <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
          <dt class="text-muted">Account</dt>
          <dd class="text-highlighted">{{ accountLabel }}</dd>
          <dt class="text-muted">Flow</dt>
          <dd class="text-highlighted">{{ s.flow ? FLOW_LABEL[s.flow] : s.intent ? `Guest, intent: ${s.intent}` : 'None yet' }}</dd>
        </dl>
        <USeparator />
        <UButton size="sm" color="neutral" variant="outline" label="Start over as a guest" icon="i-lucide-rotate-ccw" class="self-start" @click="restart" />
      </div>
    </template>
  </UPopover>
</template>
