<script setup lang="ts">
import type {
  ManifestArtifact,
  ManifestPrototype,
} from '../../../../app/composables/useManifest'
import {
  nextVersionNumber,
  openedVersion,
  versionName,
  VERSION_STATUSES,
  type VersionStatus,
  type ViewVersion,
} from '../../../../tooling/manifest/versions'
import type { OpenArtifact } from '../composables/usePrototype'
import { useMayChange } from '../composables/usePrototypeActions'
import { useVersionCompare } from '../composables/useVersionCompare'
import { useVersionSteps, versionAddress } from '../composables/useVersionSteps'
import { useVersionWrites } from '../composables/useVersionWrites'
import PrototypeVersionActions from './PrototypeVersionActions.vue'
import PrototypeVersionCard from './PrototypeVersionCard.vue'
import PrototypeVersionCompareButton from './PrototypeVersionCompareButton.vue'
import PrototypeVersionDirection from './PrototypeVersionDirection.vue'
import PrototypeVersionNext from './PrototypeVersionNext.vue'

// A versioned view's versions under its stage, newest first after the Next
// card (the version not made yet, with its direction), with a count and a
// toggle per status that shows only that status, and the open version
// always. Rejected versions fold to a tab. The left and right arrow keys
// open the newer and older version shown, and the open card scrolls into
// view whenever it changes. While comparing, a card chooses the version in
// the second frame instead of opening it, and that card is outlined. The
// open card's actions and the Next card's writing are for whoever may
// change the prototype; everyone else reads.
const props = defineProps<{
  prototype: ManifestPrototype
  artifacts: ManifestArtifact[]
  artifact: OpenArtifact
}>()
const { t } = useI18n()
const { view, current } = useVersionSteps(() => props.artifact)
const editable = useMayChange(() => props.prototype)
const { setDirection } = useVersionWrites(() => props.prototype.id)
const compare = useVersionCompare()

const versions = computed(() => [...(view.value?.versions ?? [])].reverse())
const counts = computed(() =>
  Object.fromEntries(
    VERSION_STATUSES.map((status) => [
      status,
      versions.value.filter((version) => version.status === status).length,
    ]),
  ),
)
const filter = ref<VersionStatus>()
const shown = computed(() =>
  filter.value
    ? versions.value.filter(
        ({ id, status }) => status === filter.value || id === current.value,
      )
    : versions.value,
)
function toggleFilter(status: VersionStatus) {
  filter.value = filter.value === status ? undefined : status
}

const unfolded = ref(new Set<string>())
const folded = (version: ViewVersion) =>
  version.status === 'rejected' &&
  version.id !== current.value &&
  !unfolded.value.has(version.id)
function fold(version: ViewVersion, fold: boolean) {
  const next = new Set(unfolded.value)
  if (fold) next.delete(version.id)
  else next.add(version.id)
  unfolded.value = next
}

const artifactOf = (version: ViewVersion) =>
  props.artifacts.find(({ id }) => id === version.id)
const next = computed(() =>
  versionName(nextVersionNumber(view.value?.versions ?? [])),
)
// The version New version would copy: the picked one, else the newest.
const source = computed(() => {
  const all = view.value?.versions ?? []
  const id = all.length ? openedVersion(all) : undefined
  return all.find((version) => version.id === id)
})

const list = useTemplateRef<HTMLElement>('list')
const cardOf = (name: string) =>
  list.value?.querySelector<HTMLElement>(`[data-version="${name}"]`)
async function step(event: KeyboardEvent) {
  const offset = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
  if (!offset || event.altKey || event.metaKey || event.ctrlKey) return
  const from = (event.target as HTMLElement)
    .closest('[data-version]')
    ?.getAttribute('data-version')
  const index = shown.value.findIndex(({ name }) => name === from)
  const target = index < 0 ? undefined : shown.value[index + offset]
  if (!target) return
  event.preventDefault()
  await navigateTo(versionAddress(props.prototype.id, target.id))
  await nextTick()
  cardOf(target.name)?.querySelector<HTMLElement>('a')?.focus()
}

// Once the strip overflows, the open card could sit out of sight with its
// actions; `nearest` scrolls only as far as it needs.
const openName = computed(
  () => view.value?.versions.find(({ id }) => id === current.value)?.name,
)
function reveal() {
  if (openName.value)
    cardOf(openName.value)?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    })
}
onMounted(reveal)
watch(openName, reveal, { flush: 'post' })

// Status changes are said aloud, since the card itself barely changes.
const announcement = ref('')
function announce(version: ViewVersion, status: VersionStatus) {
  announcement.value = t('versions.statusChanged', {
    name: version.name,
    status: t(`versions.${status}`),
  })
}
</script>

<template>
  <section
    aria-labelledby="prototype-versions-heading"
    class="flex shrink-0 flex-col gap-2 border-t border-default px-4 py-3"
  >
    <div class="flex items-center gap-3">
      <h2
        id="prototype-versions-heading"
        class="flex items-center gap-1.5 text-sm font-medium text-highlighted"
      >
        {{ t('versions.heading') }}
        <UBadge
          size="sm"
          color="neutral"
          variant="subtle"
          :label="String(versions.length)"
        />
      </h2>
      <p role="status" class="sr-only">{{ announcement }}</p>
      <span class="flex-1" />
      <div
        role="group"
        :aria-label="t('versions.filters')"
        class="flex items-center gap-1"
      >
        <UButton
          v-for="status in VERSION_STATUSES"
          :key="status"
          size="xs"
          color="neutral"
          :variant="filter === status ? 'soft' : 'ghost'"
          :aria-pressed="filter === status"
          :disabled="counts[status] === 0 && filter !== status"
          @click="toggleFilter(status)"
        >
          {{ t(`versions.${status}`) }}
          <span class="text-muted tabular-nums">{{ counts[status] }}</span>
        </UButton>
      </div>
    </div>
    <ol
      ref="list"
      class="-m-1 flex items-stretch gap-3 overflow-x-auto p-1"
      @keydown="step"
    >
      <PrototypeVersionNext
        v-if="view"
        :prototype="prototype"
        :view="view"
        :name="next"
        :source="source"
      />
      <PrototypeVersionCard
        v-for="version in shown"
        :key="version.id"
        :prototype="prototype"
        :version="version"
        :artifact="artifactOf(version)"
        :open="version.id === current"
        :folded="folded(version)"
        :compared="version.id === compare?.other.value?.id"
        :choosing="!!compare?.on.value && version.id !== current"
        @fold="fold(version, $event)"
        @choose="compare?.choose(version.id)"
      >
        <template #actions>
          <PrototypeVersionActions
            :prototype="prototype"
            :version="version"
            @changed="announce(version, $event)"
          />
          <PrototypeVersionDirection
            v-if="editable"
            :label="t('versions.editDirection', { name: version.name })"
            :title="t('versions.directionFrom', { name: version.name })"
            :text="version.direction"
            :save="(text) => setDirection(version.id, text)"
          />
          <PrototypeVersionCompareButton />
        </template>
      </PrototypeVersionCard>
    </ol>
  </section>
</template>
