<script setup lang="ts">
import types from '#studio/file-types'
import tools from '#studio/artifact-tools'
import type { Component } from 'vue'
import AppFileBoundary from '../../../../app/components/AppFileBoundary.vue'
import ArtifactUnavailable from '../components/ArtifactUnavailable.vue'
import PrototypeVersionCompare from '../components/PrototypeVersionCompare.vue'
import PrototypeVersions from '../components/PrototypeVersions.vue'
import PrototypeVersionsSwitch from '../components/PrototypeVersionsSwitch.vue'
import PrototypeViewer from '../components/PrototypeViewer.vue'
import PrototypeViewportMenu from '../components/PrototypeViewportMenu.vue'
import { findArtifact, usePrototype } from '../composables/usePrototype'
import { provideVersionCompare } from '../composables/useVersionCompare'
import { useVersionsShown } from '../composables/useVersionSteps'
import { provideViewportSize } from '../composables/useViewportSize'
import { provideArtifactSurface } from '../../../../app/composables/useArtifactSurface'

// The page stays while the person moves between artifacts of a prototype.
definePageMeta({ key: (route) => `prototype:${route.params.prototypeId}` })

// The source editor exists only in the studio running locally, so the
// deployed site never loads it.
const ArtifactSource = import.meta.dev
  ? defineAsyncComponent(() => import('../components/ArtifactSource.vue'))
  : undefined

const route = useRoute()
const studio = useStudioConfig()
const { prototype, artifacts } = await usePrototype(
  () => route.params.prototypeId as string,
)
// A view's named state opens at its own address, as its view's page.
const artifact = computed(() =>
  findArtifact(artifacts.value, route.params.artifactId as string),
)
// With named states turned off, an old state address moves to its view's.
watchEffect(() => {
  const view = artifact.value
  const address = route.params.artifactId as string
  if (view?.hiddenStates?.includes(address))
    navigateTo(
      {
        path: `/prototypes/${route.params.prototypeId}/artifacts/${view.id}`,
        query: route.query,
        hash: route.hash,
      },
      { replace: true },
    )
})
// One page component per file type, so moving between artifacts of the
// same type keeps the page (and a view's preview document) in place.
const pages = new Map<string, Component>()
const page = computed(() => {
  const id = artifact.value?.type
  const type = id && types[id]
  if (!type || artifact.value?.unavailable) return undefined
  if (!pages.has(id)) pages.set(id, defineAsyncComponent(type.page))
  return pages.get(id)
})

// Modules' tools over the page, such as comments: only while the studio
// runs locally (the build's list is empty), given the page's surface and the
// top bar's end, where they put their controls.
const toolComponents = tools.map((tool) => ({
  id: tool.id,
  component: defineAsyncComponent(tool.component),
}))
const surface = provideArtifactSurface()
const toolbar = useTemplateRef<HTMLElement>('toolbar')

const rendered = useTemplateRef<HTMLElement>('rendered')
const { source, toggle } = useSourceMode(rendered)
const versionsShown = useVersionsShown()
const { on: comparing } = provideVersionCompare(() => artifact.value)
// Every artifact of the prototype carries the size; only a view that can
// render offers the control.
const viewport = provideViewportSize()
const sized = computed(
  () =>
    !source.value &&
    artifact.value?.type === 'view' &&
    !artifact.value.unavailable &&
    !prototype.value?.systemMissing,
)

useHead({
  title: () =>
    prototype.value && artifact.value
      ? `${prototype.value.title} — ${artifact.value.title} — ${studio.name}`
      : studio.name,
})
</script>

<template>
  <PrototypeViewer
    :prototype="prototype"
    :artifacts="artifacts"
    :not-found="!artifact"
  >
    <div class="flex h-full min-h-0 flex-col">
      <!-- A slim bar over the page: the open artifact's name, and the tools'
         controls at its end, so nothing floats over the page itself. -->
      <div
        class="flex h-10 shrink-0 items-center gap-3 border-b border-default px-4"
      >
        <p class="min-w-0 flex-1 truncate text-sm font-medium text-highlighted">
          {{ artifact?.title }}
        </p>
        <div class="flex shrink-0 items-center gap-0.5">
          <PrototypeViewportMenu v-if="sized" :viewport="viewport" />
          <PrototypeVersionsSwitch
            v-if="prototype && artifact?.versionOf"
            v-model:shown="versionsShown"
          />
        </div>
        <div ref="toolbar" class="flex shrink-0 items-center" />
      </div>
      <!-- The rendered page stays alive, hidden and inert, while its source
         is open, and keeps updating. -->
      <div
        v-show="!source"
        ref="rendered"
        tabindex="-1"
        :inert="source || undefined"
        class="relative min-h-0 flex-1 outline-none"
        :class="{
          'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] [&>:first-child]:col-start-1 [&>:first-child]:row-start-2':
            comparing,
        }"
      >
        <ArtifactUnavailable
          v-if="artifact?.unavailable"
          class="m-4 sm:m-6"
          :unavailable="artifact.unavailable"
          @source="toggle"
        />
        <!-- A crash in one file's page stays inside it. Keyed like the page,
           so moving between artifacts of the same type keeps both in place. -->
        <AppFileBoundary v-else :key="`${prototype?.id}:${artifact?.type}`">
          <component
            :is="page"
            v-if="page && prototype && artifact"
            :prototype="prototype"
            :artifact="artifact"
          />
        </AppFileBoundary>
        <PrototypeVersionCompare
          v-if="comparing && prototype && !artifact?.unavailable"
          :prototype="prototype"
          :artifacts="artifacts"
        />
        <!-- Gone while the source is open, so their shortcuts rest too. -->
        <template
          v-if="!source && prototype && artifact && !artifact.unavailable"
        >
          <component
            :is="tool.component"
            v-for="tool in toolComponents"
            :key="tool.id"
            :prototype="prototype"
            :artifact="artifact"
            :surface="surface"
            :toolbar="toolbar"
          />
        </template>
      </div>
      <ArtifactSource
        v-if="ArtifactSource && source && prototype && artifact"
        :key="artifact.id"
        class="min-h-0 flex-1 overflow-auto p-4 sm:p-6"
        :prototype="prototype"
        :artifact="artifact"
        @done="toggle"
      />
      <PrototypeVersions
        v-if="prototype && artifact?.versionOf && versionsShown"
        :prototype="prototype"
        :artifacts="artifacts"
        :artifact="artifact"
      />
    </div>
  </PrototypeViewer>
</template>
