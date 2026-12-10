<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useTemplateRef } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Hero from '~/components/Dashboard/Hero.vue'
import OnboardingCard from '~/components/Dashboard/OnboardingCard.vue'
import UpcomingEvents from '~/components/Dashboard/UpcomingEvents.vue'
import UserProfile from '~/components/Profile/UserProfile.vue'
import AccessCode from '~/components/shared/AccessCode.vue'
import AccessCodeCard from './AccessCodeCard.vue'
import InterestsModal from './InterestsModal.vue'
import InterestsProposed from './InterestsProposed.vue'
import Notes from './Notes.vue'
import ProfileCard from './ProfileCard.vue'
import ProfileEditor from './ProfileEditor.vue'
import WelcomeCard from './WelcomeCard.vue'
import { GAMES, LEARN, type Mode, type Step } from './copy'
import type { ViewKey } from './notes'

// A new learner's first visit to the dashboard, as the app's pages/index.vue lays it out: the hero, then the profile
// card, the welcome card and the Access Code and events column. The community feed under the welcome card is left out.
// The interests pop-up opens over it. Today's parts are the app's own; the Proposed pop-up and cards are Nuxt UI
// (the hero and events card stay the app's in both). Every view of the prototype is this screen at one step; the
// steps can be walked from any state (Next, Save, Continue, then the profile card's button).
const props = withDefaults(
  defineProps<{
    mode: Mode
    teen?: boolean
    step?: Step | null
    picked?: { learn: string[]; games: string[] }
    editor?: boolean
    focus?: 'card' | 'profile' | null
    view: ViewKey
    title: 'Today' | 'Proposed'
    lines?: string[]
  }>(),
  { teen: false, step: null, picked: () => ({ learn: [], games: [] }), editor: false, focus: null, lines: () => [] },
)

const step = ref<Step | null>(props.step)
const learn = ref<string[]>([...props.picked.learn])
const games = ref<string[]>([...props.picked.games])
const saved = ref(props.step === null)
const editorOpen = ref(props.editor)
const interests = computed(() =>
  saved.value ? [...LEARN.filter((i) => learn.value.includes(i.id)), ...GAMES.filter((i) => games.value.includes(i.id))] : [],
)

const cardEl = useTemplateRef<HTMLElement>('card')
const profileEl = useTemplateRef<HTMLElement>('profile')
function place() {
  const el = props.focus === 'card' ? cardEl.value : props.focus === 'profile' ? profileEl.value : null
  if (el) el.scrollIntoView({ block: 'center' })
  else window.scrollTo(0, 0)
}
onMounted(() => nextTick(place))

function restart() {
  step.value = props.step
  learn.value = [...props.picked.learn]
  games.value = [...props.picked.games]
  saved.value = props.step === null
  editorOpen.value = props.editor
  nextTick(place)
}
</script>

<template>
  <AppSimplePage>
    <template #hero>
      <Hero class="mb-14" :logged-in="true" />
    </template>

    <div class="grid grid-cols-12 gap-6 md:mx-8">
      <section ref="profile" class="col-span-12 lg:col-span-3 relative h-full order-1 lg:order-1">
        <UserProfile v-if="mode === 'today'" />
        <ProfileCard v-else :interests="interests" @edit="editorOpen = true" />
      </section>
      <section class="col-span-12 lg:col-span-6 max-xl:pr-0 order-3 lg:order-2">
        <div ref="card" class="max-sm:mr-0">
          <OnboardingCard v-if="mode === 'today'" class="mb-12" />
          <WelcomeCard v-else class="mb-12" />
        </div>
      </section>
      <section class="col-span-12 lg:col-span-3 h-full relative order-2 lg:order-3">
        <section class="sticky top-24">
          <section class="flex flex-col gap-y-6">
            <AccessCode v-if="mode === 'today'" :title="$t('access_code')" :description="$t('access_code_if_you_are_part_of_a_program')" :button-text="$t('i_have_a_code')" />
            <AccessCodeCard v-else />
            <UpcomingEvents />
          </section>
        </section>
      </section>
    </div>
  </AppSimplePage>

  <InterestsModal v-if="mode === 'today'" v-model:step="step" v-model:learn="learn" v-model:games="games" @saved="saved = true" />
  <InterestsProposed v-else v-model:step="step" v-model:learn="learn" v-model:games="games" :teen="teen" @saved="saved = true" />
  <ProfileEditor v-if="mode === 'proposed'" v-model:open="editorOpen" :teen="teen" />
  <Notes :view="view" :title="title" :lines="lines" @restart="restart" />
</template>
