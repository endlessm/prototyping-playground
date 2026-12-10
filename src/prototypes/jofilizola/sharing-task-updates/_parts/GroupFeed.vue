<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink, usePrototypeNavigate } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import tilemap from './art/tilemap.jpg'
import { EVENT, MSG, SAMPLE, T, dayLabel } from './copy'
import { useSharing, type Update } from './useSharing'

// The group's feed, as the learner who posted sees it. Their task updates on the feed carry the proposed heading
// ("Task update: {task}", not "Assignment Update: {task}") and a menu with Remove from the feed. Removing a post
// takes it off the feed only: it stays in the task, which says so in its place until the page is left.
const props = defineProps<{ removed?: boolean }>()
const { locale } = useI18n()
const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))
const s = useSharing()
const { $auth } = useNuxtApp()
// Posts name their author by username (doc: Words for people).
const me = computed(() => $auth.user?.username ?? '')

const text = (u: Update) => u.text ?? (u.msg ? MSG[u.msg][lang.value] : '')
const mine = computed(() => [...s.updates].reverse().filter((u) => u.posted))
const justRemoved = ref(props.removed ?? false)
function remove(u: Update) {
  u.posted = false
  justRemoved.value = true
}
const navigate = usePrototypeNavigate()
const menu = (u: Update) => [
  [{ label: T.goToTask[lang.value], icon: 'i-lucide-square-check-big', onSelect: () => navigate('Your updates') }],
  [{ label: T.removeFromFeed[lang.value], icon: 'i-lucide-eye-off', onSelect: () => remove(u) }],
]

const OTHERS = computed(() => [
  {
    who: SAMPLE.facilitator,
    role: lang.value === 'es' ? 'Persona facilitadora' : 'Facilitator',
    day: 8,
    title: lang.value === 'es' ? 'Sesión del jueves: capas y colisiones' : 'Thursday’s session: layers and collisions',
    body:
      lang.value === 'es'
        ? 'El jueves vemos cómo ordenar capas en un tilemap. Traigan sus dudas o déjenlas en los comentarios.'
        : 'On Thursday we’ll look at how to order layers in a tilemap. Bring your questions, or leave them in the comments.',
    likes: 6,
    comments: 3,
  },
])
</script>

<template>
  <AppSimplePage>
    <div class="mx-auto flex min-h-[70vh] max-w-2xl flex-col gap-6">
      <header class="flex flex-col gap-1">
        <h1 class="text-2xl text-highlighted md:text-3xl">{{ T.feedTitle[lang] }}</h1>
        <p class="text-sm text-muted">{{ SAMPLE.program }}</p>
      </header>

      <UAlert
        v-if="justRemoved"
        color="neutral"
        variant="subtle"
        icon="i-lucide-eye-off"
        :title="T.removedTitle[lang]"
        :description="T.removedBody[lang]"
        :close="{ 'aria-label': lang === 'es' ? 'Cerrar' : 'Close' }"
        @update:open="justRemoved = false"
      >
        <template #actions>
          <PrototypeLink to="Your updates" class="text-sm font-medium text-secondary">{{ T.goToTask[lang] }}</PrototypeLink>
        </template>
      </UAlert>

      <UCard v-for="u in mine" :key="u.id" :ui="{ footer: 'py-3 sm:py-3' }">
        <template #header>
          <div class="flex items-center gap-3">
            <UserAvatar :alt="me" size="md" />
            <div class="flex min-w-0 flex-1 flex-col">
              <span class="text-sm font-semibold text-highlighted">{{ me }} <span class="font-normal text-muted">· {{ dayLabel(u.day, lang) }}</span></span>
              <span class="text-xs text-muted">{{ EVENT[u.kind][lang] }}</span>
            </div>
            <UDropdownMenu :items="menu(u)" :content="{ align: 'end' }">
              <UButton icon="i-lucide-ellipsis" color="neutral" variant="ghost" size="sm" :aria-label="T.postMenu[lang]" />
            </UDropdownMenu>
          </div>
        </template>
        <div class="flex flex-col gap-3">
          <h2 class="text-lg text-highlighted">{{ T.taskUpdate[lang] }}</h2>
          <p class="text-sm text-default">{{ text(u) }}</p>
          <img v-if="u.file" :src="tilemap" alt="" class="w-full rounded-md [image-rendering:pixelated]" />
        </div>
        <template #footer>
          <div class="flex items-center gap-2">
            <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-thumbs-up" :label="$t('like')" />
            <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-message-circle" :label="$t('comment')" />
            <span v-if="u.reactions" class="ms-auto text-xs text-muted">{{ u.reactions }} {{ lang === 'es' ? 'reacciones' : 'reactions' }}</span>
          </div>
        </template>
      </UCard>

      <UCard v-for="p in OTHERS" :key="p.title" :ui="{ footer: 'py-3 sm:py-3' }">
        <template #header>
          <div class="flex items-center gap-3">
            <UserAvatar :alt="p.who" size="md" />
            <div class="flex flex-col">
              <span class="text-sm font-semibold text-highlighted">{{ p.who }} <span class="font-normal text-muted">· {{ dayLabel(p.day, lang) }}</span></span>
              <span class="text-xs text-muted">{{ p.role }}</span>
            </div>
          </div>
        </template>
        <div class="flex flex-col gap-1">
          <h2 class="text-lg text-highlighted">{{ p.title }}</h2>
          <p class="text-sm text-default">{{ p.body }}</p>
        </div>
        <template #footer>
          <div class="flex items-center gap-2">
            <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-thumbs-up" :label="$t('like')" />
            <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-message-circle" :label="$t('comment')" />
            <span class="ms-auto text-xs text-muted">{{ p.likes }} {{ lang === 'es' ? 'reacciones' : 'reactions' }} · {{ p.comments }} {{ lang === 'es' ? 'comentarios' : 'comments' }}</span>
          </div>
        </template>
      </UCard>
    </div>
  </AppSimplePage>
</template>
