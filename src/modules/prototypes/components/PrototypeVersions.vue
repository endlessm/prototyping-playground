<script setup lang="ts">
import type {
  ManifestArtifact,
  ManifestPrototype,
} from '../../../../app/composables/useManifest'
import {
  nextVersionNumber,
  versionName,
  VERSION_STATUSES,
  type VersionStatus,
  type ViewVersion,
} from '../../../../tooling/manifest/versions'
import type { OpenArtifact } from '../composables/usePrototype'
import { useMayChange } from '../composables/usePrototypeActions'
import { useVersionSteps, versionAddress } from '../composables/useVersionSteps'
import { useVersionWrites } from '../composables/useVersionWrites'
import PrototypeVersionActions from './PrototypeVersionActions.vue'
import PrototypeVersionCard from './PrototypeVersionCard.vue'
import PrototypeVersionCompareButton from './PrototypeVersionCompareButton.vue'
import PrototypeVersionDirection from './PrototypeVersionDirection.vue'
import PrototypeVersionNext from './PrototypeVersionNext.vue'

// A versioned view's versions under its stage, newest first after the Next
// card (the version not made yet, with its direction), with a count and a
// toggle per status that shows only that status. Rejected versions fold to
// a tab. The left and right arrow keys open the newer and older version
// shown. The open card's actions and the Next card's writing are for
// whoever may change the prototype; everyone else reads.
const props = defineProps<{
  prototype: ManifestPrototype
  artifacts: ManifestArtifact[]
  artifact: OpenArtifact
}>()
const { t } = useI18n()
const { view, current } = useVersionSteps(() => props.artifact)
const editable = useMayChange(() => props.prototype)
const { setDirection } = useVersionWrites(() => props.prototype.id)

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
    ? versions.value.filter(({ status }) => status === filter.value)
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

const list = useTemplateRef<HTMLElement>('list')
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
  list.value
    ?.querySelector<HTMLElement>(`[data-version="${target.name}"] a`)
    ?.focus()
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
      />
      <PrototypeVersionCard
        v-for="version in shown"
        :key="version.id"
        :prototype="prototype"
        :version="version"
        :artifact="artifactOf(version)"
        :open="version.id === current"
        :folded="folded(version)"
        @fold="fold(version, $event)"
      >
        <template #actions>
          <PrototypeVersionActions :prototype="prototype" :version="version" />
          <PrototypeVersionDirection
            v-if="editable"
            :label="t('versions.editDirection', { name: version.name })"
            :title="t('versions.directionFrom', { name: version.name })"
            :text="version.direction"
            :save="(text) => setDirection(version.id, text)"
          />
          <PrototypeVersionCompareButton :artifact="artifact" />
        </template>
      </PrototypeVersionCard>
    </ol>
  </section>
</template>
