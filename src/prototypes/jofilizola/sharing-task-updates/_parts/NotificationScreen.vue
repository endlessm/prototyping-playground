<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { usePrototypeNavigate } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import NotificationTile from '~/components/Notifications/NotificationTile.vue'
import logo from '~/assets/images/logo-endless-studios-orange.svg'
import { GREET, NOTIFY, T, type Lang } from './copy'
import { notifications, type NotifKind } from './people'

// What the learner receives, in the app and by email. Sending back gets a notification of its own; one event line is
// both the in-app title and the email subject. The in-app list uses the app's own NotificationTile; the email is
// drawn here. Both open the learner's task.
const props = defineProps<{ kind: NotifKind }>()
const { locale } = useI18n()
const lang = computed<Lang>(() => (locale.value === 'es' ? 'es' : 'en'))
const navigate = usePrototypeNavigate()

const list = ref(notifications(props.kind, lang.value))
const email = computed(() => {
  const n = NOTIFY[props.kind]
  return { subject: n.title[lang.value], greet: GREET[lang.value], body: n.body[lang.value], button: T.viewFeedback[lang.value] }
})

onMounted(() => window.scrollTo(0, 0))
</script>

<template>
  <AppSimplePage>
    <div class="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2">
      <section class="flex flex-col gap-3" aria-labelledby="in-app">
        <h2 id="in-app" class="text-xs font-semibold text-muted uppercase">{{ T.inApp[lang] }}</h2>
        <UCard :ui="{ header: 'py-3', body: 'p-2 sm:p-2' }">
          <template #header>
            <p class="font-heading text-lg font-semibold text-highlighted">{{ T.notifications[lang] }}</p>
          </template>
          <NotificationTile
            v-for="n in list"
            :key="n.id"
            class="mb-1"
            :notification="n.notification"
            :date="n.created_at"
            :is-seen="n.seen"
            @seen="n.seen = true"
            @clicked="n.notification_id === 9612 && navigate('Your updates')"
          />
        </UCard>
      </section>

      <section class="flex flex-col gap-3" aria-labelledby="by-email">
        <h2 id="by-email" class="text-xs font-semibold text-muted uppercase">{{ T.email[lang] }}</h2>
        <UCard :ui="{ header: 'py-3', body: 'bg-muted' }">
          <template #header>
            <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              <dt class="text-muted">{{ T.from[lang] }}</dt>
              <dd class="text-default">Endless Studios</dd>
              <dt class="text-muted">{{ T.subject[lang] }}</dt>
              <dd class="font-semibold text-highlighted">{{ email.subject }}</dd>
            </dl>
          </template>
          <div class="mx-auto flex max-w-md flex-col gap-4 rounded-xl bg-default p-6">
            <img :src="logo" alt="Endless Studios" class="h-7 w-auto self-start" />
            <p class="text-base text-highlighted">{{ email.greet }}</p>
            <p class="text-base text-default">{{ email.body }}</p>
            <UButton :label="email.button" class="self-start" @click="navigate('Your updates')" />
          </div>
        </UCard>
      </section>
    </div>
  </AppSimplePage>
</template>
