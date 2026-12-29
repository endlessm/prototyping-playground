<script setup lang="ts">
import type {
  ManifestArtifact,
  ManifestPrototype,
} from '../../../../app/composables/useManifest'
import type { ViewVersion } from '../../../../tooling/manifest/versions'
import { provideArtifactSurface } from '../../../../app/composables/useArtifactSurface'
import { useVersionCompare } from '../composables/useVersionCompare'
import { provideViewportScale } from '../composables/useViewportSize'
import ViewPage from '../types/view/ViewPage.vue'
import PrototypeVersionMark from './PrototypeVersionMark.vue'

// The stage's second frame while comparing: the other version, live, with
// its name and status over it and a way out of Compare that stays when the
// strip is hidden. The open version's name and status sit over the page's
// own frame, at the same height, so both frames start level: the stage lays
// them out as two columns, a row of names over a row of frames. The rule
// between them is a column of its own, so both halves get the same room and
// a viewport size shrinks both to the same scale.
const props = defineProps<{
  prototype: ManifestPrototype
  artifacts: ManifestArtifact[]
}>()
const { t } = useI18n()
const compare = useVersionCompare()
// Its own surface slot, so the page's tools, such as comments, keep working
// on the open version's frame and never on this one. Its frame takes the
// page's viewport size but leaves the top bar's percentage to the open one.
provideArtifactSurface()
provideViewportScale(null)

const version = computed(() => compare?.other.value)
const artifact = computed(() =>
  props.artifacts.find(({ id }) => id === version.value?.id),
)
const captions = computed<(ViewVersion | undefined)[]>(() => [
  compare?.open.value,
  version.value,
])
</script>

<template>
  <div v-if="version && artifact" class="contents">
    <div
      class="col-start-1 row-start-1 flex h-8 items-center gap-1.5 border-b border-default px-3 text-xs"
    >
      <template v-if="captions[0]">
        <PrototypeVersionMark :status="captions[0].status" />
        <span class="font-medium text-highlighted">{{ captions[0].name }}</span>
      </template>
    </div>
    <USeparator
      orientation="vertical"
      decorative
      class="col-start-2 row-span-2 row-start-1"
    />
    <section
      :aria-label="t('versions.compared', { name: version.name })"
      class="col-start-3 row-span-2 row-start-1 flex min-h-0 min-w-0 flex-col"
    >
      <div
        class="flex h-8 shrink-0 items-center gap-1.5 border-b border-default px-3 text-xs"
      >
        <template v-if="captions[1]">
          <PrototypeVersionMark :status="captions[1].status" />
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
