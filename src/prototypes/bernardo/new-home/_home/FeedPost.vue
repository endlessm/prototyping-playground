<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import { computed, ref } from 'vue'
import RichText from '~/components/Generic/RichText.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import UserCard from '~/components/Generic/UserCard.vue'
import { useCardVariant } from './cards'

// One feed post. Same content and actions as the app's PostCard, drawn with the design system.
type User = { id: number; username: string; metadata: { image_url: string | null } }
type Comment = { id: number; description: string; user: User; created_at: string }
type Post = {
  id: number
  object_feed_type_id: string
  created_at: string
  is_pinned: boolean
  description: string
  image_url: string | null
  user: User
  related_object: { resource_name: string; id: number; name: string }
  comments: Comment[]
  likes: unknown[]
  tags: string | null
}

const { post } = defineProps<{ post: Post }>()

const { $auth, $dayjs } = useNuxtApp()
const { t } = useI18n()
const toast = useToast()

const TYPE_KEYS: Record<string, string> = {
  announcement: 'announcement',
  progress: 'progress_update',
  question: 'question',
}
const TYPE_COLORS: Record<string, 'warning' | 'success' | 'info'> = {
  announcement: 'warning',
  progress: 'success',
  question: 'info',
}

const source = computed(() =>
  post.related_object.resource_name === 'program'
    ? { name: post.related_object.name, to: `/programs/${post.related_object.id}/` }
    : { name: t('main_feed'), to: '/' },
)
const tags = computed(() => post.tags?.split(',') ?? [])
const timeSince = (date: string) => $dayjs(date).from($dayjs())

const menuItems = computed<DropdownMenuItem[][]>(() => [
  [{ label: t('copy_link'), icon: 'i-lucide-link', onSelect: copyLink }],
  [{ label: t('report'), icon: 'i-lucide-flag' }],
])

async function copyLink() {
  await navigator.clipboard.writeText(new URL(`/posts/${post.id}/`, location.href).toString())
  toast.add({ title: t('link_copied'), color: 'success' })
}

const liked = ref(false)
const likes = computed(() => post.likes.length + (liked.value ? 1 : 0))

const comments = ref<Comment[]>([...post.comments])
const commenting = ref(false)
const draft = ref('')

function addComment() {
  const text = draft.value.trim()
  if (!text) return
  const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  comments.value.push({
    id: Date.now(),
    description: `<p>${escaped}</p>`,
    user: $auth.user as unknown as User,
    created_at: new Date().toISOString(),
  })
  draft.value = ''
}

const cards = useCardVariant()
</script>

<template>
  <UCard
    as="article"
    :variant="cards"
    :ui="{
      body: 'flex flex-col gap-4 p-4 pb-0 sm:p-6 sm:pb-0',
      footer: 'flex flex-col gap-4 p-4 sm:p-6',
    }"
  >
    <header class="flex items-start gap-3">
      <UserCard class="min-w-0 flex-1" :user="post.user">
        <p class="truncate text-muted">
          <ULink :to="source.to" class="text-secondary">{{ source.name }}</ULink>
          · {{ timeSince(post.created_at) }}
        </p>
      </UserCard>
      <div class="flex shrink-0 items-center gap-2">
        <UIcon v-if="post.is_pinned" name="i-lucide-pin" class="size-4 text-muted" />
        <UBadge
          :color="TYPE_COLORS[post.object_feed_type_id] ?? 'neutral'"
          variant="soft"
          class="max-sm:hidden"
          :label="$t(TYPE_KEYS[post.object_feed_type_id] ?? 'misc')"
        />
        <UDropdownMenu :items="menuItems" :content="{ align: 'end' }">
          <UButton
            icon="i-lucide-ellipsis"
            color="neutral"
            variant="ghost"
            size="sm"
            :aria-label="$t('options')"
          />
        </UDropdownMenu>
      </div>
    </header>
    <UBadge
      :color="TYPE_COLORS[post.object_feed_type_id] ?? 'neutral'"
      variant="soft"
      class="self-start sm:hidden"
      :label="$t(TYPE_KEYS[post.object_feed_type_id] ?? 'misc')"
    />

    <RichText :html="post.description" />
    <img
      v-if="post.image_url"
      :src="post.image_url"
      alt=""
      class="aspect-video w-full rounded-lg object-cover"
    />
    <div v-if="tags.length" class="flex flex-wrap gap-2">
      <UBadge v-for="tag in tags" :key="tag" color="neutral" variant="soft" :label="tag" />
    </div>

    <template #footer>
      <div class="-ms-2.5 flex items-center gap-1">
        <UButton
          icon="i-lucide-thumbs-up"
          :color="liked ? 'primary' : 'neutral'"
          :variant="liked ? 'soft' : 'ghost'"
          :aria-pressed="liked"
          @click="liked = !liked"
        >
          {{ $t('like') }} <span class="tabular-nums">{{ likes }}</span>
        </UButton>
        <UButton
          icon="i-lucide-message-circle"
          color="neutral"
          variant="ghost"
          :aria-expanded="commenting"
          @click="commenting = !commenting"
        >
          {{ $t('comment') }} <span class="tabular-nums">{{ comments.length }}</span>
        </UButton>
      </div>

      <div v-for="comment in comments" :key="comment.id" class="flex gap-3">
        <UserAvatar :src="comment.user.metadata?.image_url" size="md" />
        <UCard variant="soft" class="min-w-0 flex-1" :ui="{ body: 'p-3 sm:p-3' }">
          <p class="mb-1 flex items-baseline gap-2 text-xs text-muted">
            <ULink
              :to="`/profile/${comment.user.username}/`"
              class="text-sm font-medium text-highlighted"
              >{{ comment.user.username }}</ULink
            >
            {{ timeSince(comment.created_at) }}
          </p>
          <RichText class="text-sm" :html="comment.description" />
        </UCard>
      </div>

      <form v-if="commenting" class="flex items-start gap-3" @submit.prevent="addComment">
        <UserAvatar :src="$auth.user?.metadata?.image_url" size="md" />
        <UTextarea
          v-model="draft"
          class="flex-1"
          :rows="1"
          autoresize
          autofocus
          :placeholder="$t('what_are_your_thoughts')"
          :aria-label="$t('comment')"
        />
        <UButton type="submit" :label="$t('comment')" :disabled="!draft.trim()" />
      </form>
    </template>
  </UCard>
</template>
