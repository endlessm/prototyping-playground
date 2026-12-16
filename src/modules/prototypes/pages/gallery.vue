<script setup lang="ts">
import CollectionArchivedHeading from '../../../../app/components/CollectionArchivedHeading.vue'
import CollectionItems from '../../../../app/components/CollectionItems.vue'
import CollectionViewToggle from '../../../../app/components/CollectionViewToggle.vue'
import ContributorAvatar from '../../../../app/components/ContributorAvatar.vue'
import type { ManifestPrototype } from '../../../../app/composables/useManifest'
import PrototypeCard from '../components/PrototypeCard.vue'
import PrototypeNewButton from '../components/PrototypeNewButton.vue'
import PrototypeRow from '../components/PrototypeRow.vue'
import PrototypesFilter from '../components/PrototypesFilter.vue'
import PrototypesSearch from '../components/PrototypesSearch.vue'
import {
  groupByAuthor,
  makerOf,
  matchesSearch,
  matchesSystem,
  newestFirst,
  PROTOTYPE_ICON,
} from '../utils/gallery'

const { t } = useI18n()
const route = useRoute()
const studio = useStudioConfig()
const manifest = await useManifest()
const { me } = useMe()
const local = import.meta.dev
useHead({ title: () => `${t('prototypes.gallery.title')} - ${studio.name}` })

const all = computed(() =>
  manifest.value.prototypes.filter(
    ({ status, labOnly }) => !labOnly && (local || status !== 'archived'),
  ),
)
const text = computed(() =>
  typeof route.query.q === 'string' ? route.query.q : '',
)
const system = computed(() =>
  typeof route.query.system === 'string' && route.query.system
    ? route.query.system
    : undefined,
)
// Existing contributor links still refer to the folder. The gallery chips
// use the resolved owner instead, including when a folder and its owner differ.
const contributor = computed(() =>
  typeof route.query.contributor === 'string' ? route.query.contributor : '',
)
const authorKeys = computed(() => {
  const choices = route.query.author
  return (Array.isArray(choices) ? choices : [choices]).filter(
    (value): value is string => typeof value === 'string' && Boolean(value),
  )
})
const sorted = computed(() => [...all.value].sort(newestFirst))
const people = computed(() =>
  groupByAuthor(manifest.value, sorted.value, me.value),
)
const selected = computed(() => {
  if (authorKeys.value.length || !contributor.value) return authorKeys.value
  return groupByAuthor(
    manifest.value,
    sorted.value.filter(
      (prototype) => prototype.contributor === contributor.value,
    ),
    me.value,
  ).map(({ maker }) => maker.key)
})
const shown = computed(() =>
  sorted.value.filter(
    (prototype) =>
      (!contributor.value || prototype.contributor === contributor.value) &&
      (!authorKeys.value.length ||
        authorKeys.value.includes(makerOf(manifest.value, prototype).key)) &&
      matchesSystem(manifest.value, prototype, system.value) &&
      matchesSearch(manifest.value, prototype, text.value),
  ),
)
const buckets = computed(() => [
  {
    key: 'active',
    groups: groupByAuthor(
      manifest.value,
      shown.value.filter(({ status }) => status !== 'archived'),
      me.value,
    ),
  },
  {
    key: 'archived',
    groups: groupByAuthor(
      manifest.value,
      shown.value.filter(({ status }) => status === 'archived'),
      me.value,
    ),
  },
])
const filterAuthors = async (keys: string[]): Promise<void> => {
  await navigateTo({
    query: {
      ...route.query,
      contributor: undefined,
      author: keys.length ? keys : undefined,
    },
  })
}
function toggleAuthor(key: string) {
  return filterAuthors(
    selected.value.includes(key)
      ? selected.value.filter((value) => value !== key)
      : [...selected.value, key],
  )
}
const keyOf = (prototype: ManifestPrototype) => prototype.id
const archivedId = useId()
const headingPrefix = useId()
</script>

<template>
  <UDashboardPanel id="prototypes">
    <template #body>
      <div class="mx-auto w-full max-w-7xl px-2 pt-8 pb-10 sm:px-5 lg:pt-10">
        <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div class="min-w-0 space-y-1">
            <h1
              class="font-heading text-2xl font-semibold tracking-tight text-highlighted"
            >
              {{ t('prototypes.gallery.title') }}
            </h1>
            <p class="text-sm text-muted">
              {{ t('prototypes.gallery.subtitle') }}
            </p>
          </div>
          <PrototypeNewButton />
        </header>

        <div
          class="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-default pb-4"
        >
          <div class="flex min-w-0 flex-wrap items-center gap-3">
            <PrototypesSearch v-if="all.length" class="max-w-full" />
            <div
              v-if="people.length"
              role="group"
              :aria-label="t('prototypes.gallery.authors')"
              class="flex min-w-0 flex-wrap items-center gap-1.5"
            >
              <UButton
                size="sm"
                color="neutral"
                :label="t('prototypes.gallery.allAuthors')"
                :aria-pressed="!authorKeys.length && !contributor"
                :variant="
                  !authorKeys.length && !contributor ? 'solid' : 'outline'
                "
                @click="filterAuthors([])"
              />
              <UButton
                v-for="person in people"
                :key="person.key"
                size="sm"
                color="neutral"
                class="max-w-full min-w-0"
                :variant="
                  selected.includes(person.maker.key) ? 'solid' : 'outline'
                "
                :aria-pressed="selected.includes(person.maker.key)"
                :title="person.maker.name"
                @click="toggleAuthor(person.maker.key)"
              >
                <ContributorAvatar
                  :name="person.maker.name"
                  :github="person.maker.github"
                  :avatar="person.maker.avatar"
                />
                <span class="truncate">{{
                  person.isMe
                    ? t('prototypes.gallery.you')
                    : person.maker.name || t('prototypes.gallery.unknownAuthor')
                }}</span>
              </UButton>
            </div>
          </div>
          <div class="flex shrink-0 items-center gap-2">
            <PrototypesFilter />
            <CollectionViewToggle v-if="all.length" />
          </div>
        </div>

        <UEmpty
          v-if="!all.length"
          variant="outline"
          :icon="PROTOTYPE_ICON"
          :title="t('prototypes.gallery.emptyTitle')"
          :description="
            local && me.key
              ? t('prototypes.gallery.emptyLocal')
              : t('prototypes.gallery.emptyDeployed')
          "
          class="border-dashed py-16"
        />
        <UEmpty
          v-else-if="!shown.length"
          variant="naked"
          :title="t('prototypes.gallery.noMatches')"
          :description="t('prototypes.gallery.noMatchesHint')"
          :actions="[
            {
              label: t('prototypes.gallery.viewAll'),
              to: '/prototypes',
              variant: 'link',
            },
          ]"
          class="py-16"
        />
        <div v-else class="space-y-9">
          <template v-for="bucket in buckets" :key="bucket.key">
            <section
              v-if="bucket.groups.length"
              :aria-labelledby="
                bucket.key === 'archived' ? archivedId : undefined
              "
              :aria-label="
                bucket.key === 'active'
                  ? t('prototypes.gallery.byAuthor')
                  : undefined
              "
              class="space-y-6"
            >
              <CollectionArchivedHeading
                v-if="bucket.key === 'archived'"
                :id="archivedId"
              />
              <section
                v-for="(group, index) in bucket.groups"
                :key="group.key"
                :aria-labelledby="`${headingPrefix}-${bucket.key}-${index}`"
                class="space-y-3"
              >
                <div class="flex min-w-0 items-center gap-2.5">
                  <ContributorAvatar
                    :name="group.maker.name"
                    :github="group.maker.github"
                    :avatar="group.maker.avatar"
                    size="xs"
                  />
                  <h2
                    :id="`${headingPrefix}-${bucket.key}-${index}`"
                    class="min-w-0 text-sm font-semibold break-words text-highlighted"
                  >
                    {{
                      group.maker.name || t('prototypes.gallery.unknownAuthor')
                    }}
                  </h2>
                  <UBadge
                    v-if="group.isMe"
                    :label="t('prototypes.gallery.you')"
                    color="neutral"
                    variant="outline"
                    size="sm"
                  />
                  <UBadge
                    :label="String(group.items.length)"
                    :aria-label="
                      t('prototypes.gallery.authorCount', group.items.length)
                    "
                    color="neutral"
                    variant="soft"
                    size="sm"
                  />
                </div>
                <CollectionItems
                  :items="group.items"
                  :key-of="keyOf"
                  :label="
                    group.maker.name || t('prototypes.gallery.unknownAuthor')
                  "
                  auto-fill
                >
                  <template #card="{ item }"
                    ><PrototypeCard :prototype="item" grouped
                  /></template>
                  <template #row="{ item }"
                    ><PrototypeRow :prototype="item" created
                  /></template>
                </CollectionItems>
              </section>
            </section>
          </template>
        </div>
      </div>
    </template>
  </UDashboardPanel>
</template>
