<script setup lang="ts">
import type {
  ManifestArtifact,
  ManifestPrototype,
} from '../../../../app/composables/useManifest'
import type {
  VersionStatus,
  ViewVersion,
} from '../../../../tooling/manifest/versions'
import { provideArtifactSurface } from '../../../../app/composables/useArtifactSurface'
import { useVersionCompare } from '../composables/useVersionCompare'
import ViewPage from '../types/view/ViewPage.vue'

// The stage's second frame while comparing: the other version, live, with
// its name and status over it and a way out of Compare that stays when the
// strip is hidden. The open version's name and status sit over the page's
// own frame, at the same height, so both frames start level: the stage lays
// them out as two columns, a row of names over a row of frames.
const props = defineProps<{
  prototype: ManifestPrototype
  artifacts: ManifestArtifact[]
}>()
const { t } = useI18n()
const compare = useVersionCompare()
// Its own surface slot, so the page's tools, such as comments, keep working
// on the open version's frame and never on this one.
provideArtifactSurface()

const version = computed(() => compare?.other.value)
const artifact = computed(() =>
  props.artifacts.find(({ id }) => id === version.value?.id),
)
const MARKS: Record<VersionStatus, { icon: string; class: string }> = {
  running: { icon: 'i-lucide-circle', class: 'text-muted' },
  picked: { icon: 'i-lucide-circle-check', class: 'text-primary' },
  rejected: { icon: 'i-lucide-circle-slash', class: 'text-muted' },
}
const caption = (entry: ViewVersion | undefined) =>
  entry && {
    name: entry.name,
    mark: MARKS[entry.status],
    status: t(`versions.${entry.status}`),
  }
const captions = computed(() => [
  caption(compare?.open.value),
  caption(version.value),
])
</script>

<template>
  <div v-if="version && artifact" class="contents">
    <div
      class="col-start-1 row-start-1 flex h-8 items-center gap-1.5 border-b border-default px-3 text-xs"
    >
      <template v-if="captions[0]">
        <UTooltip :text="captions[0].status">
          <span
            role="img"
            :aria-label="captions[0].status"
            class="flex shrink-0"
          >
            <UIcon
              :name="captions[0].mark.icon"
              class="size-3.5"
              :class="captions[0].mark.class"
            />
          </span>
        </UTooltip>
        <span class="font-medium text-highlighted">{{ captions[0].name }}</span>
      </template>
    </div>
    <section
      :aria-label="t('versions.compared', { name: version.name })"
      class="col-start-2 row-span-2 row-start-1 flex min-h-0 min-w-0 flex-col border-l border-default"
    >
      <div
        class="flex h-8 shrink-0 items-center gap-1.5 border-b border-default px-3 text-xs"
      >
        <template v-if="captions[1]">
          <UTooltip :text="captions[1].status">
            <span
              role="img"
              :aria-label="captions[1].status"
              class="flex shrink-0"
            >
              <UIcon
                :name="captions[1].mark.icon"
                class="size-3.5"
                :class="captions[1].mark.class"
              />
            </span>
          </UTooltip>
          <span class="font-medium text-highlighted">{{
            captions[1].name
          }}</span>
        </template>
        <span class="flex-1" />
        <UTooltip :text="t('versions.stopComparing')">
          <UButton
            size="xs"
            color="neutral"
            variant="ghost"
            icon="i-lucide-x"
            :aria-label="t('versions.stopComparing')"
            @click="compare?.toggle(false)"
          />
        </UTooltip>
      </div>
      <div class="flex min-h-0 flex-1 flex-col">
        <ViewPage :prototype="prototype" :artifact="artifact" />
      </div>
    </section>
  </div>
</template>
