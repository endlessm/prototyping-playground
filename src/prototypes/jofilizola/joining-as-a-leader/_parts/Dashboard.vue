<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Hero from '~/components/Dashboard/Hero.vue'
import OnboardingCard from '~/components/Dashboard/OnboardingCard.vue'
import ProgramTile from '~/components/Program/ProgramTile.vue'
import UserProfile from '~/components/Profile/UserProfile.vue'
import AccessCode from '~/components/shared/AccessCode.vue'
import { ACCESS_CODE, DASH, PLACE, isLeader, managedBy, type RoleKey, type Stage } from './copy'
import ManageList from './ManageList.vue'
import PrototypeNotes from './PrototypeNotes.vue'
import ResultModal from './ResultModal.vue'
import TodayModal from './TodayModal.vue'
import WelcomeCard from './WelcomeCard.vue'

// The app's dashboard (pages/index.vue: profile, programs and the access code card), with the proposed leader parts
// in the middle column. Stage picks the case: the proposed card after a code, or today's.
// The community feed under the programs isn't copied into the system, so it's left out.
const props = defineProps<{ role: RoleKey | 'several'; stage: Stage }>()
const { locale } = useI18n()
const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))

const leads = computed(() => (props.stage === 'today' ? [] : managedBy(props.role)))
const leader = computed(() => props.role !== 'several' && isLeader(props.role))
const welcome = computed(() => leader.value && props.stage === 'code')

// Programs the person is in as a learner.
const learning = computed(() => {
  if (props.stage === 'code' && props.role === 'learner') return [{ program: PLACE.program, cohort: PLACE.cohort }]
  if (props.role === 'several') return [{ program: PLACE.otherProgram, cohort: { id: 12, name: 'Educators 2027' } }]
  return []
})
const tile = (p: typeof PLACE.program) => ({
  id: p.id,
  name: p.name,
  short_description: p.description[lang.value],
  image_url: p.image,
  program_kind_id: 'regular',
  program_status_id: 'inprogress',
  tasks_count: 12,
})

// The learner welcome card shows only to someone who leads nothing and is in no program.
const showOnboarding = computed(() => leads.value.length === 0 && learning.value.length === 0)

const modalOpen = ref(true)
function reopen() {
  modalOpen.value = true
}

// Views share one preview document, so each starts at the top.
onMounted(() => window.scrollTo(0, 0))
</script>

<template>
  <AppSimplePage>
    <template #hero>
      <Hero class="mb-14" :logged-in="true" />
    </template>

    <div class="grid grid-cols-12 gap-6 md:mx-8">
      <section class="relative order-1 col-span-12 h-full lg:col-span-3">
        <UserProfile />
      </section>

      <section class="order-3 col-span-12 flex flex-col gap-8 lg:order-2 lg:col-span-6">
        <WelcomeCard v-if="welcome && role !== 'several'" :role="role" />

        <ManageList :items="leads" />

        <section v-if="learning.length" aria-labelledby="current-programs">
          <div class="mb-3 flex justify-between">
            <h2 id="current-programs" class="text-xs font-semibold text-muted uppercase">{{ DASH.programs[lang] }}</h2>
            <NuxtLink to="/programs/" class="text-xs text-muted no-underline">{{ $t('see_all') }}&nbsp;&#8594;</NuxtLink>
          </div>
          <div class="flex flex-col gap-y-6">
            <ProgramTile
              v-for="p in learning"
              :key="p.program.id"
              :test-attr-data="p.program.name"
              :program="tile(p.program)"
              :cohorts="[p.cohort]"
              :is-mine="true"
            />
          </div>
        </section>

        <OnboardingCard v-if="showOnboarding" @open-enrollment-modal="reopen" />
      </section>

      <section class="relative order-2 col-span-12 h-full lg:order-3 lg:col-span-3">
        <AccessCode
          v-if="stage === 'code'"
          :title="ACCESS_CODE.title[lang]"
          :description="ACCESS_CODE.description[lang]"
          :button-text="ACCESS_CODE.button[lang]"
          @open="reopen"
        />
        <AccessCode
          v-else
          :title="$t('access_code')"
          :description="$t('access_code_if_you_are_part_of_a_program')"
          :button-text="$t('i_have_a_code')"
          @open="reopen"
        />
      </section>
    </div>

    <ResultModal v-if="stage === 'code' && role !== 'several'" v-model:open="modalOpen" :role="role" />
    <TodayModal v-if="stage === 'today' && role !== 'several'" v-model:open="modalOpen" :role="role" />
    <PrototypeNotes :role="role" :stage="stage" />
  </AppSimplePage>
</template>
